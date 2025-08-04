"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lightbulb, Shuffle, Heart, Zap, Globe, Clock, Star } from "lucide-react"

export default function WritingPrompts() {
  const [currentPrompt, setCurrentPrompt] = useState(0)

  const storyPrompts = [
    {
      title: "The Last Library",
      prompt:
        "In a world where all books have been digitized and physical libraries demolished, you discover the last remaining library hidden beneath your city. What secrets does it hold?",
      genre: "Science Fiction",
      difficulty: "Medium",
    },
    {
      title: "Letters from Tomorrow",
      prompt:
        "You start receiving letters from your future self, but each letter warns you about a different timeline. Which future will you choose to create?",
      genre: "Time Travel",
      difficulty: "Hard",
    },
    {
      title: "The Memory Merchant",
      prompt:
        "In your small town, there's a shop that buys and sells memories. When you desperately need money, what memory would you be willing to part with?",
      genre: "Fantasy",
      difficulty: "Medium",
    },
  ]

  const poetryPrompts = [
    {
      title: "Colors of Emotion",
      prompt:
        "Write a poem where each stanza represents a different emotion through colors, but never name the emotion directly.",
      style: "Free Verse",
      difficulty: "Easy",
    },
    {
      title: "Conversation with Rain",
      prompt:
        "Imagine rain could speak. Write a dialogue poem between yourself and a rainstorm about the places it has been.",
      style: "Dialogue",
      difficulty: "Medium",
    },
    {
      title: "The Space Between",
      prompt: "Write about the moments between heartbeats, the pause between words, the silence between notes.",
      style: "Contemplative",
      difficulty: "Hard",
    },
  ]

  const characterPrompts = [
    {
      title: "The Reluctant Hero",
      prompt:
        "A librarian who discovers they're the chosen one but really just wants to finish cataloging the new arrivals.",
      archetype: "Hero",
      complexity: "Medium",
    },
    {
      title: "The Time-Traveling Barista",
      prompt:
        "Every coffee they serve transports the customer to a different time period, but they can never control when or where.",
      archetype: "Guide",
      complexity: "High",
    },
  ]

  const dailyChallenges = [
    "Write a story in exactly 55 words",
    "Create a character using only dialogue",
    "Write a poem that tells a complete story",
    "Describe a place using only sounds",
    "Write from the perspective of an inanimate object",
  ]

  const getRandomPrompt = (prompts: any[]) => {
    return Math.floor(Math.random() * prompts.length)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Prompts Area */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              Writing Prompts Generator
            </CardTitle>
            <CardDescription>
              Spark your creativity with AI-generated prompts tailored to your interests
            </CardDescription>
          </CardHeader>
        </Card>

        <Tabs defaultValue="story" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="story">Stories</TabsTrigger>
            <TabsTrigger value="poetry">Poetry</TabsTrigger>
            <TabsTrigger value="character">Characters</TabsTrigger>
            <TabsTrigger value="daily">Daily</TabsTrigger>
          </TabsList>

          <TabsContent value="story">
            <div className="space-y-4">
              {storyPrompts.map((prompt, index) => (
                <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{prompt.title}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{prompt.genre}</Badge>
                        <Badge
                          variant={
                            prompt.difficulty === "Easy"
                              ? "default"
                              : prompt.difficulty === "Medium"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {prompt.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{prompt.prompt}</p>
                    <div className="flex gap-2">
                      <Button size="sm">Start Writing</Button>
                      <Button size="sm" variant="outline">
                        Save for Later
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-center">
                <Button
                  onClick={() => setCurrentPrompt(getRandomPrompt(storyPrompts))}
                  className="flex items-center gap-2"
                >
                  <Shuffle className="h-4 w-4" />
                  Generate New Prompt
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="poetry">
            <div className="space-y-4">
              {poetryPrompts.map((prompt, index) => (
                <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{prompt.title}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{prompt.style}</Badge>
                        <Badge
                          variant={
                            prompt.difficulty === "Easy"
                              ? "default"
                              : prompt.difficulty === "Medium"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {prompt.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{prompt.prompt}</p>
                    <div className="flex gap-2">
                      <Button size="sm">Start Writing</Button>
                      <Button size="sm" variant="outline">
                        Save for Later
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="character">
            <div className="space-y-4">
              {characterPrompts.map((prompt, index) => (
                <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{prompt.title}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{prompt.archetype}</Badge>
                        <Badge
                          variant={
                            prompt.complexity === "Low"
                              ? "default"
                              : prompt.complexity === "Medium"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {prompt.complexity}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{prompt.prompt}</p>
                    <div className="flex gap-2">
                      <Button size="sm">Develop Character</Button>
                      <Button size="sm" variant="outline">
                        Generate Backstory
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="daily">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Daily Writing Challenges
                </CardTitle>
                <CardDescription>Quick exercises to keep your creativity flowing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {dailyChallenges.map((challenge, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg"
                    >
                      <span className="text-sm font-medium">{challenge}</span>
                      <Button size="sm" variant="outline">
                        Try It
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Prompts Sidebar */}
      <div className="space-y-4">
        {/* Prompt Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Customize Prompts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs font-medium mb-2">Genres:</p>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  Fantasy
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  Sci-Fi
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  Romance
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  Mystery
                </Badge>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium mb-2">Mood:</p>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <Heart className="h-3 w-3 mr-1" />
                  Romantic
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <Zap className="h-3 w-3 mr-1" />
                  Action
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-100">
                  <Globe className="h-3 w-3 mr-1" />
                  Adventure
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Saved Prompts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Star className="h-4 w-4" />
              Saved Prompts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="p-2 bg-yellow-50 rounded text-xs">
                <strong>The Memory Thief:</strong> A character who steals memories...
              </div>
              <div className="p-2 bg-green-50 rounded text-xs">
                <strong>Rainy Day Sonnet:</strong> Write about the sound of rain...
              </div>
              <div className="p-2 bg-blue-50 rounded text-xs">
                <strong>Future Letters:</strong> Messages from tomorrow...
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Writing Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Prompt Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Prompts Used:</span>
                <span className="font-medium">23</span>
              </div>
              <div className="flex justify-between">
                <span>Stories Started:</span>
                <span className="font-medium">15</span>
              </div>
              <div className="flex justify-between">
                <span>Completed:</span>
                <span className="font-medium">8</span>
              </div>
              <div className="flex justify-between">
                <span>Favorite Genre:</span>
                <span className="font-medium">Fantasy</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inspiration Corner */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Daily Inspiration</CardTitle>
          </CardHeader>
          <CardContent>
            <blockquote className="text-xs italic text-muted-foreground border-l-2 border-purple-200 pl-3">
              "The first draft of anything is shit."
              <footer className="text-xs mt-1">— Ernest Hemingway</footer>
            </blockquote>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
