"use client"

import { cn } from "@/lib/utils"
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock,
  ExternalLink
} from "lucide-react"
import { StatCard } from "@/components/dashboard/stat-card"
import { mockMetrics, mockTransactions } from "@/app/lib/mock-data"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip as RechartsTooltip,
  Cell,
  PieChart,
  Pie
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function DashboardPage() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(value)
  }

  const recentTransactions = mockTransactions.slice(0, 4)

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, John. Here is your financial overview.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Current Balance"
          value={formatCurrency(mockMetrics.currentBalance)}
          icon={Wallet}
          trend={{ value: "4.5%", positive: true }}
          description="from last month"
        />
        <StatCard
          title="Total Cash-In"
          value={formatCurrency(mockMetrics.totalCashIn)}
          icon={ArrowDownLeft}
          trend={{ value: "12%", positive: true }}
          className="bg-primary/5"
        />
        <StatCard
          title="Total Cash-Out"
          value={formatCurrency(mockMetrics.totalCashOut)}
          icon={ArrowUpRight}
          trend={{ value: "8%", positive: false }}
        />
        <StatCard
          title="Net Profit"
          value={formatCurrency(mockMetrics.netProfit)}
          icon={TrendingUp}
          trend={{ value: "24%", positive: true }}
          className="bg-accent/5"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="md:col-span-4 border-none shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Cash Flow Trends</CardTitle>
                <CardDescription>Daily income and expenses for the current week</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockMetrics.trends}>
                <XAxis 
                  dataKey="name" 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`} 
                />
                <RechartsTooltip 
                  cursor={{ fill: 'transparent' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-3 border rounded-lg shadow-sm">
                          <p className="font-bold text-sm mb-1">{payload[0].payload.name}</p>
                          <div className="space-y-1">
                            <p className="text-xs text-primary">Income: {formatCurrency(payload[0].value as number)}</p>
                            <p className="text-xs text-red-500">Expense: {formatCurrency(payload[1].value as number)}</p>
                          </div>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Bar dataKey="income" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 border-none shadow-md">
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>Visual breakdown of your expenses</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={mockMetrics.categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockMetrics.categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={[`#503885`, `#6382F2`, `#8E7CC3`, `#4E54C8`, `#A29BFE`][index % 5]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full mt-4">
              {mockMetrics.categoryDistribution.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: [`#503885`, `#6382F2`, `#8E7CC3`, `#4E54C8`, `#A29BFE`][i % 5] }} />
                  <span className="text-xs text-muted-foreground truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Your latest financial activities across all accounts</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/transactions">
              View All <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-2 rounded-full",
                    tx.type === 'cash-in' || tx.type === 'deposit' ? "bg-green-100" : "bg-red-100"
                  )}>
                    {tx.type === 'cash-in' || tx.type === 'deposit' ? (
                      <ArrowDownLeft className="h-5 w-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{tx.description}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {new Date(tx.date).toLocaleDateString()}
                      </span>
                      <Badge variant="secondary" className="text-[10px] py-0 px-1.5 h-4">
                        {tx.category}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-sm font-bold",
                    tx.type === 'cash-in' || tx.type === 'deposit' ? "text-green-600" : "text-foreground"
                  )}>
                    {tx.type === 'cash-in' || tx.type === 'deposit' ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </p>
                  <p className="text-[10px] text-muted-foreground capitalize">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
