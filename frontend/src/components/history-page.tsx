"use client"
import { GlobalLayout } from "@/components/global-layout"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { History, ExternalLink, CheckCircle2, AlertTriangle, Filter, Download } from "lucide-react"

const historyData = [
  {
    id: "tx-1",
    status: "success",
    type: "DCA Strategy",
    trigger: "Interval: Weekly",
    execution: "12m ago",
    gasSaved: "1.2 Gwei",
    hash: "0x82...a2e",
  },
  {
    id: "tx-2",
    status: "success",
    type: "Aave Guard",
    trigger: "HF < 1.1",
    execution: "2h ago",
    gasSaved: "4.5 Gwei",
    hash: "0x1b...f3c",
  },
  {
    id: "tx-3",
    status: "warning",
    type: "Stop-Loss Hub",
    trigger: "Price < $2,400",
    execution: "5h ago",
    gasSaved: "2.1 Gwei",
    hash: "0x4d...e9a",
  },
  {
    id: "tx-4",
    status: "success",
    type: "DCA Strategy",
    trigger: "Interval: Weekly",
    execution: "1d ago",
    gasSaved: "0.8 Gwei",
    hash: "0xfe...b45",
  },
  {
    id: "tx-5",
    status: "success",
    type: "Limit Hub",
    trigger: "Price > $3,200",
    execution: "3d ago",
    gasSaved: "15.4 Gwei",
    hash: "0x91...2c8",
  },
]

export function HistoryPage() {
  return (
    <GlobalLayout>
      <div className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-heading text-4xl font-bold tracking-tight flex items-center gap-3">
              <History className="size-8 text-primary" />
              Activity Archive
            </h1>
            <p className="text-white/60 text-lg">Real-time intent logs indexed by Envio from the Delegation Manager.</p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="glass border-white/10 text-xs font-bold gap-2 bg-transparent">
              <Filter className="size-3" />
              Filter
            </Button>
            <Button variant="outline" className="glass border-white/10 text-xs font-bold gap-2 bg-transparent">
              <Download className="size-3" />
              Export
            </Button>
          </div>
        </div>

        <div className="glass rounded-2xl border border-white/5 overflow-hidden">
          <Table>
            <TableHeader className="bg-white/[0.02]">
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="w-[100px] font-mono text-[10px] uppercase tracking-widest py-4">Status</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest">Intent Type</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest">Trigger Condition</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest">Execution Time</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest">Gas Saved</TableHead>
                <TableHead className="font-mono text-[10px] uppercase tracking-widest text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyData.map((item) => (
                <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <TableCell className="py-4">
                    {item.status === "success" ? (
                      <CheckCircle2 className="size-5 text-success" />
                    ) : (
                      <AlertTriangle className="size-5 text-warning" />
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-bold text-white/90">{item.type}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-white/5 border-white/10 font-mono text-[10px] text-white/60">
                      {item.trigger}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-white/40">{item.execution}</TableCell>
                  <TableCell>
                    <span className="text-xs font-mono font-bold text-success">+{item.gasSaved}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 text-white/20 hover:text-primary transition-colors"
                    >
                      <ExternalLink className="size-4" />
                      <span className="sr-only">View hash {item.hash}</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </GlobalLayout>
  )
}
