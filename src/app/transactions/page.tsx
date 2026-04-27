
"use client"

import { useState, useMemo } from "react"
import { 
  Search, 
  Filter, 
  Download, 
  MoreVertical,
  ArrowUpDown,
  Smartphone,
  MessageSquare
} from "lucide-react"
import { mockTransactions as initialTransactions, Transaction } from "@/app/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { CategorizationSuggestor } from "@/components/ai/categorization-suggestor"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const { toast } = useToast()
  
  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           tx.category.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = filterType === "all" || tx.type === filterType
      return matchesSearch && matchesType
    })
  }, [searchQuery, filterType, transactions])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your transaction history is being prepared for download.",
    })
  }

  const handleFeaturePlaceholder = (feature: string) => {
    toast({
      title: "Coming Soon",
      description: `The ${feature} feature is currently under development.`,
    })
  }

  const handleApplyCategory = (newCategory: string) => {
    // For demo purposes, we'll apply this to the first "Payment" type transaction if found, 
    // or just show a success message as we are working with mock state.
    toast({
      title: "Category Applied",
      description: `New category "${newCategory}" has been suggested for your recent sync.`,
    })
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Transactions</h1>
          <p className="text-muted-foreground">Monitor and manage your mobile money activities.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden md:flex" onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Smartphone className="mr-2 h-4 w-4" /> Sync Messages
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Message Interception Sync</DialogTitle>
                <DialogDescription>
                  Sync live transaction notifications from your SMS inbox.
                </DialogDescription>
              </DialogHeader>
              <div className="py-6 space-y-6">
                <div className="p-4 bg-muted rounded-lg flex items-start gap-3">
                  <MessageSquare className="h-5 w-5 text-primary mt-1" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">New SMS Detected</p>
                    <p className="text-xs text-muted-foreground italic">
                      "Payment of $45.00 to SuperMart successful. Trans ID: TR12345XYZ..."
                    </p>
                  </div>
                </div>
                <CategorizationSuggestor 
                  smsDetails="Payment of $45.00 to SuperMart successful. Trans ID: TR12345XYZ. New balance is $1,200." 
                  onCategorySelected={handleApplyCategory}
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search descriptions or categories..." 
            className="pl-9 h-11 border-none shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="h-11 shadow-sm px-4" onClick={() => handleFeaturePlaceholder("Filter")}>
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
          <Button variant="secondary" className="h-11 shadow-sm px-4" onClick={() => handleFeaturePlaceholder("Sort")}>
            <ArrowUpDown className="mr-2 h-4 w-4" /> Sort
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden border">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow>
              <TableHead className="w-[150px]">Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((tx) => (
                <TableRow key={tx.id} className="hover:bg-accent/5">
                  <TableCell className="font-medium text-muted-foreground whitespace-nowrap">
                    {new Date(tx.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-semibold">{tx.description}</span>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">ID: {tx.id}TX_SYNC</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-medium px-2 py-0 border-primary/20 text-primary">
                      {tx.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs capitalize px-2 py-1 rounded-md bg-muted font-medium">
                      {tx.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={cn(
                      "font-bold",
                      tx.type === 'cash-in' || tx.type === 'deposit' ? "text-green-600" : "text-foreground"
                    )}>
                      {tx.type === 'cash-in' || tx.type === 'deposit' ? "+" : "-"}
                      {formatCurrency(tx.amount)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleFeaturePlaceholder("View Details")}>View Details</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleFeaturePlaceholder("Change Category")}>Change Category</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleFeaturePlaceholder("Flag Transaction")}>Flag Transaction</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  No transactions found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
