"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Feather, History, Lightbulb, PenTool, Target, TrendingUp } from "lucide-react"
import WritingWorkspace from "./components/writing-workspace"
import PoetryWorkshop from "./components/poetry-workshop"
import HistoricalHelper from "./components/historical-helper"
import WritingPrompts from "./components/writing-prompts"
import ProgressDashboard from "./components/progress-dashboard"

export default function CreativeWritingStudio() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [todayWordCount, setTodayWordCount] = useState(1247)
  const [streak, setStreak] = useState(7)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Feather className="h-6 w-6 text-purple-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Creative Writing Studio</h1>
          </div>
          <div className="flex gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              {todayWordCount} words today
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {streak} day streak
            </Badge>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="writing" className="flex items-center gap-2">
              <PenTool className="h-4 w-4" />
              Write
            </TabsTrigger>
            <TabsTrigger value="poetry" className="flex items-center gap-2">
              <Feather className="h-4 w-4" />
              Poetry
            </TabsTrigger>
            <TabsTrigger value="historical" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              Historical
            </TabsTrigger>
            <TabsTrigger value="prompts" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Prompts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <ProgressDashboard />
          </TabsContent>

          <TabsContent value="writing">
            <WritingWorkspace />
          </TabsContent>

          <TabsContent value="poetry">
            <PoetryWorkshop />
          </TabsContent>

          <TabsContent value="historical">
            <HistoricalHelper />
          </TabsContent>

          <TabsContent value="prompts">
            <WritingPrompts />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
