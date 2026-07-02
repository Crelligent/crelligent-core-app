import { VitalsForm } from "@/components/vitals/VitalsForm";
import { Activity, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Business Vitals Check | Crelligent Core",
};

export default function VitalsCheckPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative font-sans">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-screen pointer-events-none fixed" />
      
      <header className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur p-6 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-amber-500/10 rounded flex items-center justify-center border border-amber-500/20">
              <Activity className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h1 className="font-semibold text-lg tracking-wide">Crelligent Core</h1>
              <p className="text-xs text-amber-500 uppercase tracking-widest font-mono">Field Agent Portal</p>
            </div>
          </Link>
          <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Secure Diagnostic Session
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto p-6 py-12 z-10 relative">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Business Vitals Check</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            Conducting a systemic diagnostic for informal enterprises. This tool maps stock velocity, cashflow buffers, and operational health to generate a Vitals Score.
          </p>
        </div>

        <VitalsForm />
      </main>
    </div>
  );
}
