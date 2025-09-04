import { NextRequest, NextResponse } from 'next/server'
import { OpenAI } from 'openai'
import { db } from '@/lib/db'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

export async function POST(req: NextRequest) {
  try {
    const { prompt, userId } = await req.json()

    if (!prompt || !userId) {
      return NextResponse.json(
        { error: 'Prompt and userId are required' },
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
        type: 'generate',
        inputContent: prompt,
        status: 'processing',
      },
    })

    try {
      // Generate content using OpenAI
      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are ContentSpark, an AI assistant that helps content creators generate high-quality content. 
            
            Your task is to create engaging, original content based on the user's prompt. The content should be:
            - Well-structured and easy to read
            - Engaging and valuable to the target audience
            - Appropriate for the specified platform or format
            - Original and creative
            
            Always maintain a professional yet approachable tone unless otherwise specified.`,
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      })

      const generatedContent = completion.choices[0]?.message?.content || ''

      // Update content request with generated content
      await db.contentRequest.update({
        where: { id: contentRequest.id },
        data: {
          generatedContent,
          status: 'completed',
        },
      })

      return NextResponse.json({
        success: true,
        content: generatedContent,
        requestId: contentRequest.id,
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
        { error: 'Failed to generate content. Please try again.' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Content generation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
