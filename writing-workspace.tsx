"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { BookOpen, Save, Share, Sparkles, Target, Timer } from "lucide-react"

export default function WritingWorkspace() {
  const [content, setContent] = useState("")
  const [wordCount, setWordCount] = useState(0)
  const [isTimerActive, setIsTimerActive] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)

  const handleContentChange = (value: string) => {
    setContent(value)
    setWordCount(
      value
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0).length,
    )
  }

  const aiSuggestions = [
    "Consider adding more sensory details to this scene",
    "This dialogue could be more distinctive to the character",
    "Try varying your sentence structure for better flow",
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Main Writing Area */}
      <div className="lg:col-span-3 space-y-4">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Writing Workspace
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Save className="h-4 w-4 mr-1" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-1" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Start writing your story, poem, or any creative piece..."
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              className="min-h-[500px] text-base leading-relaxed resize-none border-0 focus-visible:ring-0 p-6"
            />
          </CardContent>
        </Card>

        {/* Writing Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{wordCount}</div>
              <p className="text-xs text-muted-foreground">Words</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{Math.ceil(wordCount / 4)}</div>
              <p className="text-xs text-muted-foreground">Characters</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{Math.ceil(wordCount / 250)}</div>
              <p className="text-xs text-muted-foreground">Pages</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Sidebar Tools */}
      <div className="space-y-4">
        {/* Writing Timer */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Timer className="h-4 w-4" />
              Focus Timer
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-center">
              <div className="text-2xl font-mono">
                {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, "0")}
              </div>
            </div>
            <Button
              onClick={() => setIsTimerActive(!isTimerActive)}
              className="w-full"
              variant={isTimerActive ? "destructive" : "default"}
            >
              {isTimerActive ? "Stop" : "Start"} Session
            </Button>
          </CardContent>
        </Card>

        {/* Daily Goal */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Target className="h-4 w-4" />
              Daily Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>1,247 / 2,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: "62%" }}></div>
              </div>
              <p className="text-xs text-muted-foreground">753 words to go!</p>
            </div>
          </CardContent>
        </Card>

        {/* AI Writing Assistant */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start text-xs bg-transparent">
              Get writing suggestions
            </Button>
            <Button variant="outline" className="w-full justify-start text-xs bg-transparent">
              Improve this paragraph
            </Button>
            <Button variant="outline" className="w-full justify-start text-xs bg-transparent">
              Generate character names
            </Button>
            <Separator />
            <div className="space-y-2">
              <p className="text-xs font-medium">Suggestions:</p>
              {aiSuggestions.map((suggestion, index) => (
                <div key={index} className="p-2 bg-blue-50 rounded text-xs">
                  {suggestion}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Writing Mood */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Writing Mood</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              <Badge variant="outline" className="justify-center cursor-pointer hover:bg-gray-100">
                Creative
              </Badge>
              <Badge variant="outline" className="justify-center cursor-pointer hover:bg-gray-100">
                Focused
              </Badge>
              <Badge variant="outline" className="justify-center cursor-pointer hover:bg-gray-100">
                Experimental
              </Badge>
              <Badge variant="outline" className="justify-center cursor-pointer hover:bg-gray-100">
                Reflective
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
