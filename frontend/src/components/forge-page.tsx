"use client"

import * as React from "react"
import { GlobalLayout } from "@/components/global-layout"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Target, ShieldCheck, ChevronRight, ChevronLeft, Sparkles, CheckCircle2, Loader2, AlertCircle } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { cn } from "../../lib/utils"
import { useGrantPermissions } from "@/hooks/useGrantPermissions"
import { useSessionAccount } from "@/providers/SessionAccountProvider"
import { useAccount } from "wagmi"
import { CONTRACTS } from "@/config/contracts"
import { parseUnits } from "viem"

const strategies = [
  {
    id: "dca",
    title: "DCA TWAP",
    description: "Buy tokens at intervals to beat volatility",
    icon: Clock,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/20",
    contractAddress: CONTRACTS.DCA.address,
    functions: ['createDCAOrder', 'executeDCAInterval', 'cancelDCAOrder', 'pauseDCAOrder', 'resumeDCAOrder'],
  },
  {
    id: "limit",
    title: "Limit/Stop Hub",
    description: "Trade on price triggers with zero manual execution",
    icon: Target,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
    contractAddress: CONTRACTS.STOP_LOSS.address,
    functions: ['createStopOrder', 'executeStopOrder', 'cancelStopOrder', 'pauseStopOrder', 'resumeStopOrder'],
  },
  {
    id: "aave",
    title: "Aave Guard",
    description: "Automated debt repayment to prevent liquidations",
    icon: ShieldCheck,
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/20",
    contractAddress: CONTRACTS.AAVE_PROTECTION.address,
    functions: ['createProtectionConfig', 'checkAndProtectPositions', 'cancelProtectionConfig', 'pauseProtectionConfig', 'resumeProtectionConfig'],
  },
]

export function ForgePage() {
  const [selectedStrategy, setSelectedStrategy] = React.useState<string | null>(null)
  const [step, setStep] = React.useState(1)
  const [isForging, setIsForging] = React.useState(false)
  const [isComplete, setIsComplete] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null)

  // Form state
  const [amount, setAmount] = React.useState("")
  const [targetAsset, setTargetAsset] = React.useState("eth")
  const [frequency, setFrequency] = React.useState("weekly")

  const { grantPermissions, isLoading: isGrantingPermission, error: grantError } = useGrantPermissions()
  const { sessionAccount } = useSessionAccount()
  const { isConnected } = useAccount()

  const handleOpenForge = (id: string) => {
    setSelectedStrategy(id)
    setStep(1)
    setIsComplete(false)
    setErrorMessage(null)
  }

  const handleNext = () => setStep((s) => s + 1)
  const handleBack = () => setStep((s) => s - 1)

  const handleForge = async () => {
    if (!isConnected) {
      setErrorMessage("Please connect your wallet first")
      return
    }

    if (!sessionAccount) {
      setErrorMessage("Session account not created. Please reconnect your wallet.")
      return
    }

    const strategy = strategies.find((s) => s.id === selectedStrategy)
    if (!strategy) return

    setIsForging(true)
    setErrorMessage(null)

    try {
      // Grant permissions for the selected strategy
      // Permissions expire in 30 days and allow spending up to 1000 USDC per period
      // NOTE: MetaMask ERC-7715 only supports token-based permissions, not arbitrary contract calls
      await grantPermissions({
        tokenAddress: '0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8', // USDC on Sepolia testnet
        expiry: Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60), // 30 days
        periodAmount: parseUnits('1000', 6), // 1000 USDC per period
        periodDuration: 30 * 24 * 60 * 60, // 30 days in seconds
        isAdjustmentAllowed: true,
      })

      console.log('✅ Permission granted successfully for:', strategy.title)
      setIsComplete(true)
    } catch (err) {
      console.error('❌ Error granting permission:', err)
      setErrorMessage(err instanceof Error ? err.message : 'Failed to grant permissions')
    } finally {
      setIsForging(false)
    }
  }

  const strategyData = strategies.find((s) => s.id === selectedStrategy)

  return (
    <GlobalLayout>
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="font-heading text-4xl font-bold tracking-tight">Strategy Forge</h1>
          <p className="text-white/60 text-lg">Select a template to craft your autonomous financial intent.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {strategies.map((strat) => (
            <Card
              key={strat.id}
              className="glass border-white/5 hover:border-white/10 transition-all cursor-pointer group flex flex-col h-full"
              onClick={() => handleOpenForge(strat.id)}
            >
              <CardHeader>
                <div
                  className={cn(
                    "size-12 rounded-xl flex items-center justify-center border mb-4 transition-transform group-hover:scale-110",
                    strat.bgColor,
                    strat.borderColor,
                    strat.color,
                  )}
                >
                  <strat.icon className="size-6" />
                </div>
                <CardTitle className="text-xl font-bold">{strat.title}</CardTitle>
                <CardDescription className="text-white/40 leading-relaxed">{strat.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-0 pb-6">
                <Button
                  variant="ghost"
                  className="w-full justify-between hover:bg-white/5 text-primary p-0 h-auto font-mono text-xs uppercase tracking-widest"
                >
                  Configure Strategy <ChevronRight className="size-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={!!selectedStrategy} onOpenChange={() => !isForging && setSelectedStrategy(null)}>
          <DialogContent className="glass border-white/10 max-w-xl p-0 overflow-hidden">
            <DialogHeader className="p-6 border-b border-white/5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-primary/30 text-primary font-mono text-[10px] uppercase">
                    Intent Builder
                  </Badge>
                  <span className="text-white/20 text-xs">/</span>
                  <span className="text-white/60 text-xs font-medium">{strategyData?.title}</span>
                </div>
                <span className="text-white/40 font-mono text-[10px]">Step {step} of 3</span>
              </div>
              <DialogTitle className="text-2xl font-heading font-bold">Forge Intent</DialogTitle>
              <Progress value={(step / 3) * 100} className="h-1 mt-4" />
            </DialogHeader>

            <div className="p-8">
              {!isComplete ? (
                <div className="space-y-8">
                  {step === 1 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="space-y-4">
                        <Label className="text-white/60 text-xs uppercase tracking-widest font-bold">
                          Logic Configuration
                        </Label>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="amount" className="text-xs">
                              Amount (USDC)
                            </Label>
                            <Input
                              id="amount"
                              placeholder="100.00"
                              className="glass bg-transparent border-white/10"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="token" className="text-xs">
                              Target Asset
                            </Label>
                            <Select value={targetAsset} onValueChange={setTargetAsset}>
                              <SelectTrigger className="glass bg-transparent border-white/10">
                                <SelectValue placeholder="Select asset" />
                              </SelectTrigger>
                              <SelectContent className="glass border-white/10">
                                <SelectItem value="eth">ETH</SelectItem>
                                <SelectItem value="btc">WBTC</SelectItem>
                                <SelectItem value="link">LINK</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="frequency" className="text-xs">
                          Execution Frequency
                        </Label>
                        <Select value={frequency} onValueChange={setFrequency}>
                          <SelectTrigger className="glass bg-transparent border-white/10">
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent className="glass border-white/10">
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="space-y-4">
                        <Label className="text-white/60 text-xs uppercase tracking-widest font-bold">
                          Market Simulation
                        </Label>
                        <div className="glass aspect-[16/9] rounded-xl border-white/5 flex flex-col items-center justify-center p-6 text-center space-y-4 relative overflow-hidden">
                          {/* Placeholder for simulation graph */}
                          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
                          <Sparkles className="size-8 text-primary animate-pulse" />
                          <div className="space-y-1 relative z-10">
                            <p className="text-sm font-bold">Projected Entry Points</p>
                            <p className="text-xs text-white/40">
                              Visualizing trigger points based on current volatility
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="space-y-4">
                        <Label className="text-white/60 text-xs uppercase tracking-widest font-bold">
                          Intent Translation
                        </Label>
                        <div className="glass bg-primary/5 p-6 rounded-xl border border-primary/20">
                          <p className="text-lg font-medium leading-relaxed italic text-white/90">
                            "I authorize <span className="text-primary font-bold">Aura Agent</span> to spend{" "}
                            <span className="text-primary">{amount || '100'} USDC</span> to buy{" "}
                            <span className="text-primary">{targetAsset.toUpperCase()}</span> every{" "}
                            <span className="text-primary">{frequency}</span> via{" "}
                            <span className="text-primary">{strategyData?.title}</span>."
                          </p>
                        </div>
                      </div>
                      <div className="p-4 rounded-lg bg-warning/5 border border-warning/20 flex gap-3 items-start">
                        <ShieldCheck className="size-5 text-warning shrink-0 mt-0.5" />
                        <p className="text-[10px] text-warning/80 leading-normal font-medium">
                          By forging this intent, you are granting a specific permission through MetaMask Advanced
                          Permissions (ERC-7715). You can revoke this at any time in the Vault.
                        </p>
                      </div>
                      {errorMessage && (
                        <div className="p-4 rounded-lg bg-error/5 border border-error/20 flex gap-3 items-start">
                          <AlertCircle className="size-5 text-error shrink-0 mt-0.5" />
                          <p className="text-xs text-error leading-normal">
                            {errorMessage}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
                  <div className="size-20 rounded-full bg-success/20 border border-success/30 flex items-center justify-center shadow-[0_0_30px_rgba(56,206,60,0.2)]">
                    <CheckCircle2 className="size-10 text-success" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-heading">Intent Secured</h3>
                    <p className="text-white/40 text-sm max-w-[280px]">
                      Your strategy is now live! Check the Vault to view your active permissions.
                    </p>
                  </div>
                  <Button
                    className="bg-primary text-black font-bold h-11 px-8"
                    onClick={() => {
                      setSelectedStrategy(null)
                      // Optionally navigate to vault
                      window.location.href = '/vault'
                    }}
                  >
                    Go to Vault
                  </Button>
                </div>
              )}
            </div>

            {!isComplete && (
              <DialogFooter className="p-6 border-t border-white/5 flex flex-row items-center justify-between sm:justify-between bg-black/20">
                <Button
                  variant="ghost"
                  onClick={step === 1 ? () => setSelectedStrategy(null) : handleBack}
                  disabled={isForging}
                  className="text-white/40 hover:text-white"
                >
                  <ChevronLeft className="size-4 mr-2" />
                  {step === 1 ? "Cancel" : "Back"}
                </Button>

                {step < 3 ? (
                  <Button onClick={handleNext} className="bg-primary text-black font-bold h-10 px-6 group">
                    Continue
                    <ChevronRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleForge}
                    disabled={isForging || !isConnected || !sessionAccount}
                    className="bg-primary text-black font-bold h-10 px-8 shadow-[0_0_15px_rgba(0,245,255,0.3)] min-w-[140px]"
                  >
                    {isForging ? (
                      <>
                        <Loader2 className="size-4 mr-2 animate-spin" />
                        Forging...
                      </>
                    ) : !isConnected ? (
                      "Connect Wallet"
                    ) : !sessionAccount ? (
                      "Creating Session..."
                    ) : (
                      "Secure Intent"
                    )}
                  </Button>
                )}
              </DialogFooter>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </GlobalLayout>
  )
}


// return (
//   <GlobalLayout>
//     <div className="space-y-10">
//       <div className="space-y-2">
//         <h1 className="font-heading text-4xl font-bold tracking-tight">Strategy Forge</h1>
//         <p className="text-white/60 text-lg">Select a template to craft your autonomous financial intent.</p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {strategies.map((strat) => (
//           <Card
//             key={strat.id}
//             className="glass border-white/5 hover:border-white/10 transition-all cursor-pointer group flex flex-col h-full"
//             onClick={() => handleOpenForge(strat.id)}
//           >
//             <CardHeader>
//               <div
//                 className={cn(
//                   "size-12 rounded-xl flex items-center justify-center border mb-4 transition-transform group-hover:scale-110",
//                   strat.bgColor,
//                   strat.borderColor,
//                   strat.color,
//                 )}
//               >
//                 <strat.icon className="size-6" />
//               </div>
//               <CardTitle className="text-xl font-bold">{strat.title}</CardTitle>
//               <CardDescription className="text-white/40 leading-relaxed">{strat.description}</CardDescription>
//             </CardHeader>
//             <CardContent className="mt-auto pt-0 pb-6">
//               <Button
//                 variant="ghost"
//                 className="w-full justify-between hover:bg-white/5 text-primary p-0 h-auto font-mono text-xs uppercase tracking-widest"
//               >
//                 Configure Strategy <ChevronRight className="size-4" />
//               </Button>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       <Dialog open={!!selectedStrategy} onOpenChange={() => !isForging && setSelectedStrategy(null)}>
//         <DialogContent className="glass border-white/10 max-w-xl p-0 overflow-hidden">
//           <DialogHeader className="p-6 border-b border-white/5">
//             <div className="flex items-center justify-between mb-4">
//               <div className="flex items-center gap-2">
//                 <Badge variant="outline" className="border-primary/30 text-primary font-mono text-[10px] uppercase">
//                   Intent Builder
//                 </Badge>
//                 <span className="text-white/20 text-xs">/</span>
//                 <span className="text-white/60 text-xs font-medium">{strategyData?.title}</span>
//               </div>
//               <span className="text-white/40 font-mono text-[10px]">Step {step} of 3</span>
//             </div>
//             <DialogTitle className="text-2xl font-heading font-bold">Forge Intent</DialogTitle>
//             <Progress value={(step / 3) * 100} className="h-1 mt-4" />
//           </DialogHeader>

//           <div className="p-8">
//             {!isComplete ? (
//               <div className="space-y-8">
//                 {step === 1 && (
//                   <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                     <div className="space-y-4">
//                       <Label className="text-white/60 text-xs uppercase tracking-widest font-bold">
//                         Logic Configuration
//                       </Label>
//                       <div className="grid grid-cols-2 gap-4">
//                         <div className="space-y-2">
//                           <Label htmlFor="amount" className="text-xs">
//                             Amount (USDC)
//                           </Label>
//                           <Input id="amount" placeholder="100.00" className="glass bg-transparent border-white/10" />
//                         </div>
//                         <div className="space-y-2">
//                           <Label htmlFor="token" className="text-xs">
//                             Target Asset
//                           </Label>
//                           <Select defaultValue="eth">
//                             <SelectTrigger className="glass bg-transparent border-white/10">
//                               <SelectValue placeholder="Select asset" />
//                             </SelectTrigger>
//                             <SelectContent className="glass border-white/10">
//                               <SelectItem value="eth">ETH</SelectItem>
//                               <SelectItem value="btc">WBTC</SelectItem>
//                               <SelectItem value="link">LINK</SelectItem>
//                             </SelectContent>
//                           </Select>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="space-y-2">
//                       <Label htmlFor="frequency" className="text-xs">
//                         Execution Frequency
//                       </Label>
//                       <Select defaultValue="weekly">
//                         <SelectTrigger className="glass bg-transparent border-white/10">
//                           <SelectValue placeholder="Select frequency" />
//                         </SelectTrigger>
//                         <SelectContent className="glass border-white/10">
//                           <SelectItem value="daily">Daily</SelectItem>
//                           <SelectItem value="weekly">Weekly</SelectItem>
//                           <SelectItem value="monthly">Monthly</SelectItem>
//                         </SelectContent>
//                       </Select>
//                     </div>
//                   </div>
//                 )}

//                 {step === 2 && (
//                   <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                     <div className="space-y-4">
//                       <Label className="text-white/60 text-xs uppercase tracking-widest font-bold">
//                         Market Simulation
//                       </Label>
//                       <div className="glass aspect-[16/9] rounded-xl border-white/5 flex flex-col items-center justify-center p-6 text-center space-y-4 relative overflow-hidden">
//                         {/* Placeholder for simulation graph */}
//                         <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
//                         <Sparkles className="size-8 text-primary animate-pulse" />
//                         <div className="space-y-1 relative z-10">
//                           <p className="text-sm font-bold">Projected Entry Points</p>
//                           <p className="text-xs text-white/40">
//                             Visualizing trigger points based on current volatility
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {step === 3 && (
//                   <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                     <div className="space-y-4">
//                       <Label className="text-white/60 text-xs uppercase tracking-widest font-bold">
//                         Intent Translation
//                       </Label>
//                       <div className="glass bg-primary/5 p-6 rounded-xl border border-primary/20">
//                         <p className="text-lg font-medium leading-relaxed italic text-white/90">
//                           "I authorize <span className="text-primary font-bold">Aura Agent</span> to spend{" "}
//                           <span className="text-primary">100 USDC</span> to buy{" "}
//                           <span className="text-primary">ETH</span> every <span className="text-primary">Monday</span>{" "}
//                           if gas is below <span className="text-primary">20 gwei</span>."
//                         </p>
//                       </div>
//                     </div>
//                     <div className="p-4 rounded-lg bg-warning/5 border border-warning/20 flex gap-3 items-start">
//                       <ShieldCheck className="size-5 text-warning shrink-0 mt-0.5" />
//                       <p className="text-[10px] text-warning/80 leading-normal font-medium">
//                         By forging this intent, you are granting a specific permission through MetaMask Advanced
//                         Permissions (ERC-7715). You can revoke this at any time in the Vault.
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <div className="py-12 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
//                 <div className="size-20 rounded-full bg-success/20 border border-success/30 flex items-center justify-center shadow-[0_0_30px_rgba(56,206,60,0.2)]">
//                   <CheckCircle2 className="size-10 text-success" />
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-2xl font-bold font-heading">Intent Secured</h3>
//                   <p className="text-white/40 text-sm max-w-[280px]">
//                     Your strategy is now live and will be executed by the Aura Agent.
//                   </p>
//                 </div>
//                 <Button
//                   className="bg-primary text-black font-bold h-11 px-8"
//                   onClick={() => setSelectedStrategy(null)}
//                 >
//                   Go to Vault
//                 </Button>
//               </div>
//             )}
//           </div>

//           {!isComplete && (
//             <DialogFooter className="p-6 border-t border-white/5 flex flex-row items-center justify-between sm:justify-between bg-black/20">
//               <Button
//                 variant="ghost"
//                 onClick={step === 1 ? () => setSelectedStrategy(null) : handleBack}
//                 disabled={isForging}
//                 className="text-white/40 hover:text-white"
//               >
//                 <ChevronLeft className="size-4 mr-2" />
//                 {step === 1 ? "Cancel" : "Back"}
//               </Button>

//               {step < 3 ? (
//                 <Button onClick={handleNext} className="bg-primary text-black font-bold h-10 px-6 group">
//                   Continue
//                   <ChevronRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
//                 </Button>
//               ) : (
//                 <Button
//                   onClick={handleForge}
//                   disabled={isForging}
//                   className="bg-primary text-black font-bold h-10 px-8 shadow-[0_0_15px_rgba(0,245,255,0.3)] min-w-[140px]"
//                 >
//                   {isForging ? (
//                     <>
//                       <Loader2 className="size-4 mr-2 animate-spin" />
//                       Forging...
//                     </>
//                   ) : (
//                     "Secure Intent"
//                   )}
//                 </Button>
//               )}
//             </DialogFooter>
//           )}
//         </DialogContent>
//       </Dialog>
//     </div>
//   </GlobalLayout>
// )
