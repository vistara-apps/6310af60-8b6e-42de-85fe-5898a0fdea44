"use client"

import * as React from "react"
import { AppShell } from "@/components/app-shell"
import { InputArea } from "@/components/input-area"
import { ContentCard } from "@/components/content-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Zap, Clock, TrendingUp } from "lucide-react"

// Mock user ID for demo purposes - in a real app, this would come from authentication
const MOCK_USER_ID = "demo-user-123"

interface ContentRequest {
  id: string
  content: string
  inputContent: string
  status: "pending" | "processing" | "completed" | "failed"
  type: "generate" | "repurpose"
  createdAt: Date
}

export default function DashboardPage() {
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [contentRequests, setContentRequests] = React.useState<ContentRequest[]>([])
  const [activeTab, setActiveTab] = React.useState("generate")

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true)
    
    // Create a temporary request to show processing state
    const tempRequest: ContentRequest = {
      id: `temp-${Date.now()}`,
      content: "",
      inputContent: prompt,
      status: "processing",
      type: "generate",
      createdAt: new Date(),
    }
    
    setContentRequests(prev => [tempRequest, ...prev])

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          userId: MOCK_USER_ID,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Update the temporary request with the actual result
        setContentRequests(prev => 
          prev.map(req => 
            req.id === tempRequest.id 
              ? {
                  ...req,
                  id: data.requestId,
                  content: data.content,
                  status: "completed"
                }
              : req
          )
        )
      } else {
        // Update with error state
        setContentRequests(prev => 
          prev.map(req => 
            req.id === tempRequest.id 
              ? { ...req, status: "failed" }
              : req
          )
        )
        console.error('Generation failed:', data.error)
      }
    } catch (error) {
      // Update with error state
      setContentRequests(prev => 
        prev.map(req => 
          req.id === tempRequest.id 
            ? { ...req, status: "failed" }
            : req
        )
      )
      console.error('Generation error:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDeleteContent = (id: string) => {
    setContentRequests(prev => prev.filter(req => req.id !== id))
  }

  const generatedContent = contentRequests.filter(req => req.type === "generate")
  const repurposedContent = contentRequests.filter(req => req.type === "repurpose")

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Welcome to ContentSpark
          </h1>
          <p className="text-xl text-text-secondary">
            Generate and repurpose content with the power of AI
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Generated Content</CardTitle>
              <Sparkles className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{generatedContent.length}</div>
              <p className="text-xs text-muted-foreground">
                Total pieces created
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Repurposed Content</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{repurposedContent.length}</div>
              <p className="text-xs text-muted-foreground">
                Content repurposed
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{contentRequests.length}</div>
              <p className="text-xs text-muted-foreground">
                Total requests
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="generate">Generate Content</TabsTrigger>
            <TabsTrigger value="repurpose">Repurpose Content</TabsTrigger>
          </TabsList>
          
          <TabsContent value="generate" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>AI Content Generator</span>
                </CardTitle>
                <CardDescription>
                  Describe what kind of content you want to create, and our AI will generate 
                  initial drafts for you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <InputArea
                  placeholder="Describe the content you want to generate... (e.g., 'Write a social media post about the benefits of morning exercise')"
                  onSubmit={handleGenerate}
                  isLoading={isGenerating}
                  submitLabel="Generate Content"
                />
              </CardContent>
            </Card>

            {/* Generated Content Results */}
            <div className="space-y-4">
              {generatedContent.length > 0 && (
                <h3 className="text-heading text-text-primary">Recent Generated Content</h3>
              )}
              
              {generatedContent.map((request) => (
                <ContentCard
                  key={request.id}
                  variant="generated"
                  content={request.content}
                  inputContent={request.inputContent}
                  status={request.status}
                  createdAt={request.createdAt}
                  onDelete={() => handleDeleteContent(request.id)}
                />
              ))}
              
              {generatedContent.length === 0 && !isGenerating && (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Clock className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      No content generated yet
                    </h3>
                    <p className="text-text-secondary text-center">
                      Use the generator above to create your first piece of content.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="repurpose" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-accent" />
                  <span>Content Repurposer</span>
                </CardTitle>
                <CardDescription>
                  Paste your long-form content here and we'll help you create short-form versions 
                  for different platforms.
                </CardDescription>
              </CardContent>
              <CardContent>
                <div className="text-center py-12">
                  <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Content Repurposer Coming Soon
                  </h3>
                  <p className="text-text-secondary">
                    This feature is currently in development. Check back soon!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  )
}
