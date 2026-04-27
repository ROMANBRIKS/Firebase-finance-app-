"use client"

import { useState } from "react"
import { Sparkles, Loader2, CheckCircle2, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { aiCategorizationAssistant } from "@/ai/flows/ai-categorization-assistant"
import { useToast } from "@/hooks/use-toast"
import { mockTransactions } from "@/app/lib/mock-data"

export function CategorizationSuggestor({ smsDetails, onCategorySelected }: { 
  smsDetails: string, 
  onCategorySelected?: (category: string) => void 
}) {
  const [loading, setLoading] = useState(false)
  const [suggestion, setSuggestion] = useState<{ category: string, explanation: string } | null>(null)
  const { toast } = useToast()

  const getSuggestion = async () => {
    setLoading(true)
    try {
      const historical = mockTransactions.slice(0, 5).map(t => ({
        description: t.description,
        category: t.category
      }))
      
      const result = await aiCategorizationAssistant({
        smsDetails,
        historicalTransactions: historical
      })
      
      setSuggestion({
        category: result.suggestedCategory,
        explanation: result.explanation
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Failed to get categorization suggestion."
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-accent/20 bg-accent/5 overflow-hidden">
      <CardContent className="p-4">
        {!suggestion ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-accent">
              <Sparkles className="h-4 w-4" />
              <span>Smart Categorization</span>
            </div>
            <p className="text-xs text-muted-foreground italic">
              " {smsDetails} "
            </p>
            <Button 
              size="sm" 
              onClick={getSuggestion} 
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
              {loading ? "Analyzing..." : "Ask AI to Categorize"}
            </Button>
          </div>
        ) : (
          <div className="space-y-3 animate-in slide-in-from-top-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                <CheckCircle2 className="h-4 w-4" />
                <span>AI Suggested Category</span>
              </div>
              <Badge variant="outline" className="border-accent text-accent">
                {suggestion.category}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {suggestion.explanation}
            </p>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 h-8 text-[11px]"
                onClick={() => setSuggestion(null)}
              >
                Refine
              </Button>
              <Button 
                size="sm" 
                className="flex-1 h-8 bg-accent text-[11px]"
                onClick={() => onCategorySelected?.(suggestion.category)}
              >
                Apply Suggestion <ChevronRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
