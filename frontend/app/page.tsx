import { GlobalLayout } from "@/components/global-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Activity, ListChecks, ArrowUpRight, TrendingUp, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const metrics = [
  {
    title: "Total Value Protected",
    value: "$124,592.10",
    description: "Aave Guard Index",
    icon: Shield,
    color: "text-primary",
    trend: "+12.5%",
  },
  {
    title: "Active Permissions",
    value: "8",
    description: "ERC-7715 Grants",
    icon: ListChecks,
    color: "text-accent",
    trend: "2 Pending",
  },
  {
    title: "Efficiency Score",
    value: "98.2%",
    description: "Gas Optimized Actions",
    icon: Activity,
    color: "text-success",
    trend: "Optimum",
  },
]

const recentActions = [
  {
    type: "DCA Execution",
    detail: "Bought 0.5 ETH at $2,450",
    time: "12m ago",
    status: "success",
  },
  {
    type: "Aave Guard",
    detail: "Rebalanced HF to 1.8",
    time: "2h ago",
    status: "success",
  },
  {
    type: "Stop-Loss Trigger",
    detail: "Sold 100 LINK at $18.2",
    time: "5h ago",
    status: "warning",
  },
]

export default function Home() {
  return (
    <GlobalLayout>
      <div className="flex flex-col gap-10">
        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-secondary/30 p-8 md:p-12 lg:p-16">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 size-96 rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 size-96 rounded-full bg-accent/10 blur-[100px]" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/5 text-primary px-3 py-1 font-mono uppercase tracking-[0.2em]"
            >
              Agentic Engine V1.0
            </Badge>
            <h1 className="font-heading text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white text-balance">
              The Future of Finance is <span className="text-primary">Intentional.</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl leading-relaxed text-pretty max-w-2xl">
              Delegate your strategy, Aura handles the rest. Secure your financial future with autonomous agents powered
              by MetaMask Advanced Permissions.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary text-black font-bold h-12 px-8 shadow-[0_0_20px_rgba(0,245,255,0.3)] hover:scale-105 transition-transform"
              >
                Forge Strategy
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/10 glass text-white font-bold h-12 px-8 bg-transparent"
              >
                Documentation
              </Button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((metric) => (
            <Card key={metric.title} className="glass border-white/5 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <metric.icon className="size-20" />
              </div>
              <CardHeader className="pb-2">
                <CardDescription className="text-white/40 font-mono uppercase tracking-widest text-[10px] font-bold">
                  {metric.description}
                </CardDescription>
                <CardTitle className="text-sm font-medium text-white/60 flex items-center gap-2">
                  <metric.icon className={cn("size-4", metric.color)} />
                  {metric.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-mono font-bold text-white tracking-tighter tabular-nums">
                    {metric.value}
                  </span>
                  <Badge variant="outline" className="text-[10px] border-white/5 text-success bg-success/5 px-1 h-5">
                    {metric.trend}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold flex items-center gap-2">
              <TrendingUp className="size-5 text-primary" />
              Recent Automations
            </h2>
            <Button variant="link" className="text-primary p-0 h-auto font-mono text-xs uppercase tracking-widest">
              View History <ArrowUpRight className="size-3" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentActions.map((action, i) => (
              <Card key={i} className="glass border-white/5 bg-secondary/10">
                <CardContent className="p-4 flex items-center gap-4">
                  <div
                    className={cn(
                      "size-10 rounded-xl flex items-center justify-center border",
                      action.status === "success"
                        ? "bg-success/10 border-success/20 text-success"
                        : "bg-warning/10 border-warning/20 text-warning",
                    )}
                  >
                    <Clock className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white truncate">{action.type}</p>
                    <p className="text-xs text-white/40 truncate">{action.detail}</p>
                  </div>
                  <span className="text-[10px] font-mono text-white/20 whitespace-nowrap">{action.time}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </GlobalLayout>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
