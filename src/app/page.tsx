import { WhatsAppSimulator } from "@/components/WhatsAppSimulator";
import { Activity, Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Navbar placeholder */}
      <header className="border-b border-white/5 bg-[#0a0a0a] p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded flex items-center justify-center border border-amber-500/20">
              <Activity className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h1 className="font-semibold text-lg tracking-wide">Crelligent Core</h1>
              <p className="text-xs text-amber-500 uppercase tracking-widest font-mono">Developer Sandbox</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Col: Description */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold uppercase tracking-widest text-blue-400">
            <Terminal className="w-4 h-4" />
            Live Testing Environment
          </div>
          <h2 className="heading-lg">ESRE Vitals Bot Simulator</h2>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            This is a local sandbox for the Crelligent Core WhatsApp copilot. 
            Type natural language messages on the right (e.g., <em>"I just sold 2 bags of cement for ₦10,000"</em>) 
            to test how the LLM parses informal text into structured financial ledger data.
          </p>

          <div className="glass-card p-6 rounded-xl space-y-4 border-l-2 border-l-amber-500">
            <h3 className="text-amber-500 font-medium tracking-wide uppercase text-sm">Behind the Scenes</h3>
            <p className="text-sm text-gray-400">
              When a message is sent, it hits the <code>/api/bot/webhook</code> route, which passes the text to an LLM. 
              The LLM extracts the intent, item, quantity, and price, then updates the virtual ledger.
            </p>
          </div>
        </div>

        {/* Right Col: The Simulator */}
        <div className="flex justify-center relative">
          <div className="absolute inset-0 bg-amber-500/5 blur-3xl rounded-full" />
          <WhatsAppSimulator />
        </div>
      </main>
    </div>
  );
}
