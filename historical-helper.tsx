"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Globe, Search, Users, BookOpen, Clock } from "lucide-react"

export default function HistoricalHelper() {
  const [selectedEra, setSelectedEra] = useState("victorian")
  const [searchQuery, setSearchQuery] = useState("")

  const historicalEras = {
    medieval: { name: "Medieval (500-1500)", period: "Middle Ages" },
    renaissance: { name: "Renaissance (1400-1600)", period: "Cultural Rebirth" },
    victorian: { name: "Victorian (1837-1901)", period: "Industrial Age" },
    wwi: { name: "World War I (1914-1918)", period: "The Great War" },
    "1920s": { name: "Roaring Twenties", period: "Jazz Age" },
    wwii: { name: "World War II (1939-1945)", period: "Global Conflict" },
  }

  const historicalFacts = [
    "Victorian women wore corsets that could reduce waist size by 4-6 inches",
    "Gas lighting was common in Victorian homes before electricity",
    "The average Victorian family had 5-6 children",
    "Tea time became a social institution during this period",
  ]

  const periodLanguage = [
    { word: "Splendid", meaning: "Excellent, wonderful" },
    { word: "Frightfully", meaning: "Very, extremely" },
    { word: "Dreadfully", meaning: "Terribly, very" },
    { word: "Capital", meaning: "Excellent, first-rate" },
  ]

  const characterNames = {
    male: ["Edmund", "Reginald", "Percival", "Algernon", "Bartholomew"],
    female: ["Cordelia", "Evangeline", "Prudence", "Millicent", "Genevieve"],
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Research Area */}
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Historical Research Assistant
              </CardTitle>
              <Select value={selectedEra} onValueChange={setSelectedEra}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Choose time period" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(historicalEras).map(([key, era]) => (
                    <SelectItem key={key} value={key}>
                      {era.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <CardDescription>
              Research tools for {historicalEras[selectedEra as keyof typeof historicalEras]?.period}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input
                placeholder="Search historical facts, events, customs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button>
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Historical Information Tabs */}
        <Tabs defaultValue="facts" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="facts">Facts</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="culture">Culture</TabsTrigger>
            <TabsTrigger value="language">Language</TabsTrigger>
          </TabsList>

          <TabsContent value="facts">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Historical Facts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {historicalFacts.map((fact, index) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm">{fact}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Key Events Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-20 text-sm font-medium">1837</div>
                    <div className="text-sm">Queen Victoria ascends to the throne</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-20 text-sm font-medium">1851</div>
                    <div className="text-sm">The Great Exhibition opens in London</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-20 text-sm font-medium">1876</div>
                    <div className="text-sm">Alexander Graham Bell patents the telephone</div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-20 text-sm font-medium">1901</div>
                    <div className="text-sm">Queen Victoria dies, ending the Victorian era</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="culture">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Social Customs & Culture</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Social Etiquette</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Formal calling cards were essential for social visits</li>
                      <li>• Ladies never went out unaccompanied</li>
                      <li>• Strict mourning periods were observed</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Daily Life</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Breakfast at 8 AM, dinner at 6 PM</li>
                      <li>• Servants managed most household tasks</li>
                      <li>• Reading aloud was popular entertainment</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="language">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Period-Appropriate Language</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {periodLanguage.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium text-sm">{item.word}</span>
                      <span className="text-sm text-muted-foreground">{item.meaning}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Historical Tools Sidebar */}
      <div className="space-y-4">
        {/* Character Name Generator */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Users className="h-4 w-4" />
              Character Names
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium mb-2">Male Names:</p>
                <div className="flex flex-wrap gap-1">
                  {characterNames.male.map((name, index) => (
                    <Badge key={index} variant="outline" className="cursor-pointer hover:bg-gray-100">
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium mb-2">Female Names:</p>
                <div className="flex flex-wrap gap-1">
                  {characterNames.female.map((name, index) => (
                    <Badge key={index} variant="outline" className="cursor-pointer hover:bg-gray-100">
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Historical Accuracy Checker */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Accuracy Checker
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              Verify historical dates
            </Button>
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              Check technology availability
            </Button>
            <Button variant="outline" className="w-full text-xs justify-start bg-transparent">
              Validate social customs
            </Button>
          </CardContent>
        </Card>

        {/* Quick References */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Quick References</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-xs">
                Currency & Money
              </Button>
              <Button variant="ghost" className="w-full justify-start text-xs">
                Transportation
              </Button>
              <Button variant="ghost" className="w-full justify-start text-xs">
                Fashion & Clothing
              </Button>
              <Button variant="ghost" className="w-full justify-start text-xs">
                Food & Dining
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Research Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Recommended Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs">
              <div className="p-2 bg-green-50 rounded">
                <strong>Primary Sources:</strong> Letters, diaries, newspapers
              </div>
              <div className="p-2 bg-blue-50 rounded">
                <strong>Museums:</strong> Victoria & Albert, British Museum
              </div>
              <div className="p-2 bg-purple-50 rounded">
                <strong>Books:</strong> Academic histories, period novels
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
