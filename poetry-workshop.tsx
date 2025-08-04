"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Music, Sparkles, Volume2 } from "lucide-react"

export default function PoetryWorkshop() {
  const [selectedForm, setSelectedForm] = useState("free-verse")
  const [poem, setPoem] = useState("")

  const poetryForms = {
    sonnet: {
      name: "Sonnet",
      description: "14 lines, typically in iambic pentameter",
      structure: "ABAB CDCD EFEF GG (Shakespearean) or ABBAABBA CDECDE (Petrarchan)",
    },
    haiku: {
      name: "Haiku",
      description: "3 lines with 5-7-5 syllable pattern",
      structure: "Focus on nature, seasons, or moments of beauty",
    },
    villanelle: {
      name: "Villanelle",
      description: "19 lines with specific rhyme scheme and refrains",
      structure: "ABA ABA ABA ABA ABA ABAA",
    },
    "free-verse": {
      name: "Free Verse",
      description: "No fixed structure or rhyme scheme",
      structure: "Express yourself freely with rhythm and imagery",
    },
  }

  const rhymingSuggestions = ["night", "light", "bright", "sight", "flight", "height"]
  const meterAnalysis = "Mostly iambic with some variations. Consider strengthening the rhythm in line 3."

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Poetry Editor */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Poetry Workshop
              </CardTitle>
              <Select value={selectedForm} onValueChange={setSelectedForm}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Choose poetry form" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(poetryForms).map(([key, form]) => (
                    <SelectItem key={key} value={key}>
                      {form.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <CardDescription>{poetryForms[selectedForm as keyof typeof poetryForms]?.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Write your poem here..."
              value={poem}
              onChange={(e) => setPoem(e.target.value)}
              className="min-h-[400px] text-base leading-relaxed font-serif"
            />
          </CardContent>
        </Card>

        {/* Poetry Analysis */}
        <Tabs defaultValue="structure" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="structure">Structure</TabsTrigger>
            <TabsTrigger value="rhythm">Rhythm & Meter</TabsTrigger>
            <TabsTrigger value="imagery">Imagery</TabsTrigger>
          </TabsList>

          <TabsContent value="structure">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Structure Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Form:</strong> {poetryForms[selectedForm as keyof typeof poetryForms]?.name}
                  </p>
                  <p className="text-sm">
                    <strong>Lines:</strong> {poem.split("\n").filter((line) => line.trim()).length}
                  </p>
                  <p className="text-sm">
                    <strong>Stanzas:</strong> {poem.split("\n\n").length}
                  </p>
                  <p className="text-sm">
                    <strong>Pattern:</strong> {poetryForms[selectedForm as keyof typeof poetryForms]?.structure}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rhythm">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Music className="h-4 w-4" />
                  Rhythm & Meter Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">{meterAnalysis}</p>
                <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                  <Volume2 className="h-3 w-3" />
                  Read Aloud
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="imagery">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Imagery & Language</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium mb-1">Detected Imagery:</p>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary">Visual</Badge>
                      <Badge variant="secondary">Auditory</Badge>
                      <Badge variant="secondary">Nature</Badge>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium mb-1">Tone:</p>
                    <Badge variant="outline">Contemplative</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Poetry Tools Sidebar */}
      <div className="space-y-4">
        {/* Rhyming Dictionary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Rhyming Dictionary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Rhymes with "night":</p>
              <div className="flex flex-wrap gap-1">
                {rhymingSuggestions.map((word, index) => (
                  <Badge key={index} variant="outline" className="cursor-pointer hover:bg-gray-100">
                    {word}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Poetry Prompts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Poetry Prompts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              Write about a forgotten memory
            </Button>
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              Describe rain from a child's perspective
            </Button>
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              The last light of evening
            </Button>
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              A conversation with time
            </Button>
          </CardContent>
        </Card>

        {/* Famous Poetry Examples */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Study Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-xs">
                Shakespeare's Sonnets
              </Button>
              <Button variant="ghost" className="w-full justify-start text-xs">
                Emily Dickinson
              </Button>
              <Button variant="ghost" className="w-full justify-start text-xs">
                Robert Frost
              </Button>
              <Button variant="ghost" className="w-full justify-start text-xs">
                Maya Angelou
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Poetry Forms Guide */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Forms Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs">
              <div className="p-2 bg-blue-50 rounded">
                <strong>Sonnet:</strong> 14 lines, usually about love or beauty
              </div>
              <div className="p-2 bg-green-50 rounded">
                <strong>Haiku:</strong> Capture a moment in nature
              </div>
              <div className="p-2 bg-purple-50 rounded">
                <strong>Villanelle:</strong> Repetitive, hypnotic form
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
