import { NextRequest, NextResponse } from 'next/server'
import { OpenAI } from 'openai'
import { db } from '@/lib/db'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

export async function POST(req: NextRequest) {
  try {
    const { content, outputFormat, userId } = await req.json()

    if (!content || !outputFormat || !userId) {
      return NextResponse.json(
        { error: 'Content, outputFormat, and userId are required' },
        { status: 400 }
      )
    }

    // Check user's subscription and usage limits
    const user = await db.user.findUnique({
      where: { id: userId },
      include: {
        contentRequests: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
            },
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Check usage limits based on subscription plan
    const monthlyRequests = user.contentRequests.length
    const limits = {
      free: 3,
      basic: 10,
      pro: Infinity,
    }

    const userLimit = limits[user.subscriptionPlan as keyof typeof limits] || 0

    if (monthlyRequests >= userLimit) {
      return NextResponse.json(
        { error: 'Usage limit exceeded. Please upgrade your plan.' },
        { status: 429 }
      )
    }

    // Create content request record
    const contentRequest = await db.contentRequest.create({
      data: {
        userId,
        type: 'repurpose',
        inputContent: content,
        status: 'processing',
      },
    })

    try {
      // Create system prompt based on output format
      const formatPrompts = {
        'social-post': 'Create 3-5 engaging social media posts (Twitter/X style, under 280 characters each) from the provided content. Make them catchy and shareable.',
        'short-clips': 'Extract 3-5 key segments from the content that would work well as short video clips or highlights. Include timestamps if available and brief descriptions.',
        'summary': 'Create a concise summary of the main points from the content. Keep it under 200 words but capture all essential information.',
        'quotes': 'Extract 5-10 powerful, quotable segments from the content. These should be impactful statements that stand alone.',
        'thread': 'Convert the content into a Twitter/X thread format with 5-10 connected tweets that tell the complete story.',
      }

      const systemPrompt = formatPrompts[outputFormat as keyof typeof formatPrompts] || 
        'Repurpose the provided content into a more digestible format suitable for social media or quick consumption.'

      // Repurpose content using OpenAI
      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are ContentSpark, an AI assistant that helps content creators repurpose long-form content into short-form content.
            
            ${systemPrompt}
            
            Guidelines:
            - Maintain the original message and tone
            - Make the content engaging and platform-appropriate
            - Preserve key insights and value
            - Format appropriately for the requested output type
            - Be creative while staying true to the source material`,
          },
          {
            role: 'user',
            content: `Please repurpose the following content:\n\n${content}`,
          },
        ],
        max_tokens: 1200,
        temperature: 0.7,
      })

      const repurposedContent = completion.choices[0]?.message?.content || ''

      // Update content request with repurposed content
      await db.contentRequest.update({
        where: { id: contentRequest.id },
        data: {
          generatedContent: repurposedContent,
          status: 'completed',
        },
      })

      return NextResponse.json({
        success: true,
        content: repurposedContent,
        requestId: contentRequest.id,
        outputFormat,
      })
    } catch (openaiError) {
      // Update content request status to failed
      await db.contentRequest.update({
        where: { id: contentRequest.id },
        data: {
          status: 'failed',
        },
      })

      console.error('OpenAI API error:', openaiError)
      return NextResponse.json(
        { error: 'Failed to repurpose content. Please try again.' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Content repurposing error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
