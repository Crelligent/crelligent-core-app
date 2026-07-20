'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, Activity, TrendingUp, AlertTriangle, Sparkles, Bot } from 'lucide-react';

const steps = [
  { id: 'basics', title: 'Business Basics' },
  { id: 'stock', title: 'Inventory Health' },
  { id: 'cashflow', title: 'Cashflow & Liquidity' },
  { id: 'results', title: 'Diagnostic Results' }
];

export function VitalsForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    businessName: '',
    tradeType: '',
    restockFrequency: '',
    deadStockPercentage: '',
    dailyRevenue: '',
    profitMargin: '',
    cashReserves: '',
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiMode, setAiMode] = useState(false);
  const [fieldNotes, setFieldNotes] = useState('');
  const [aiResult, setAiResult] = useState<any>(null);

  const runAiDiagnostics = async () => {
    if (!fieldNotes.trim()) return;
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/diagnostics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: fieldNotes })
      });
      const data = await res.json();
      
      setFormData({
        businessName: data.businessName || '',
        tradeType: data.tradeType || '',
        restockFrequency: data.restockFrequency || '',
        deadStockPercentage: data.deadStockPercentage || '',
        dailyRevenue: data.dailyRevenue || '',
        profitMargin: '', // Not inferred
        cashReserves: data.cashReserves || '',
      });
      
      setAiResult({
        vitalsScore: data.vitalsScore || 50,
        scoreLabel: data.scoreLabel || 'Fair',
        strengths: data.strengths || [],
        systemicRisks: data.systemicRisks || [],
        prescription: data.prescription || ''
      });
      
      setIsAnalyzing(false);
      setCurrentStep(3); // Jump to results
    } catch (e) {
      console.error(e);
      setIsAnalyzing(false);
    }
  };

  const handleNext = () => {
    if (currentStep === 2) {
      // Simulate analysis delay before showing results
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setCurrentStep(3);
      }, 2000);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => setCurrentStep(prev => prev - 1);

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      {/* Header / Stepper */}
      <div className="flex border-b border-white/10">
        {steps.map((step, idx) => (
          <div 
            key={step.id} 
            className={`flex-1 p-4 text-sm font-medium border-r border-white/10 last:border-r-0 flex items-center justify-center gap-2 transition-colors ${
              currentStep === idx 
                ? 'bg-amber-500/10 text-amber-500 border-b-2 border-b-amber-500' 
                : currentStep > idx 
                  ? 'text-gray-300' 
                  : 'text-gray-600'
            }`}
          >
            {currentStep > idx ? <CheckCircle2 className="w-4 h-4 text-amber-500" /> : <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">{idx + 1}</span>}
            <span className="hidden sm:inline">{step.title}</span>
          </div>
        ))}
      </div>

      <div className="p-8 md:p-12 min-h-[400px]">
        {/* Toggle AI Mode */}
        {currentStep === 0 && (
          <div className="flex justify-end mb-6">
            <button 
              onClick={() => setAiMode(!aiMode)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg hover:bg-indigo-500/20 transition-colors text-sm font-medium"
            >
              <Sparkles className="w-4 h-4" />
              {aiMode ? 'Switch to Manual Entry' : 'Use AI Copilot'}
            </button>
          </div>
        )}

        {/* AI Copilot Mode */}
        {currentStep === 0 && aiMode && (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div>
              <h2 className="text-2xl font-light text-white mb-2 flex items-center gap-3">
                <Bot className="w-6 h-6 text-indigo-400" /> ESRE AI Copilot
              </h2>
              <p className="text-gray-400 text-sm">Paste unstructured field notes, interviews, or voice transcripts. The AI will automatically extract the structural data and synthesize the Vitals Score.</p>
            </div>
            
            <textarea
              className="w-full h-48 bg-black/50 border border-indigo-500/30 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400 transition-colors resize-none leading-relaxed"
              placeholder="e.g., I interviewed Mama Nkechi Provision Store today. She sells general retail items. She restocks weekly, makes about 25,000 Naira daily, but has roughly 15% dead stock. She has almost no cash reserves and lives hand-to-mouth."
              value={fieldNotes}
              onChange={e => setFieldNotes(e.target.value)}
            />

            <button 
              onClick={runAiDiagnostics}
              disabled={isAnalyzing || !fieldNotes.trim()}
              className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-medium transition-all shadow-lg ${isAnalyzing || !fieldNotes.trim() ? 'bg-indigo-500/50 text-white/50 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/25 hover:shadow-indigo-500/40'}`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Synthesizing Vitals...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Run AI Diagnostics
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 1: Basics */}
        {currentStep === 0 && !aiMode && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div>
              <h2 className="text-2xl font-light text-white mb-2">Business Basics</h2>
              <p className="text-gray-400 text-sm">Let's map out the foundational identity of this operation.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Business / Vendor Name</label>
                <input 
                  type="text" 
                  value={formData.businessName}
                  onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g. Mama Nkechi Provisions"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Primary Trade / Sector</label>
                <select 
                  value={formData.tradeType}
                  onChange={(e) => setFormData({...formData, tradeType: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                >
                  <option value="">Select a sector...</option>
                  <option value="retail">General Retail / Provisions</option>
                  <option value="artisan">Artisan (Mechanic, Tailor, Plumber)</option>
                  <option value="food">Food & Agriculture</option>
                  <option value="transport">Transportation</option>
                  <option value="wholesale">Wholesale Supply</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Inventory */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div>
              <h2 className="text-2xl font-light text-white mb-2">Inventory Health</h2>
              <p className="text-gray-400 text-sm">Understanding stock velocity and capital lock-up.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">How often is primary stock replenished?</label>
                <select 
                  value={formData.restockFrequency}
                  onChange={(e) => setFormData({...formData, restockFrequency: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                >
                  <option value="">Select frequency...</option>
                  <option value="daily">Daily (High Velocity)</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="erratic">Erratic / When cash is available</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Estimated Dead Stock (Unsold for &gt;30 days)</label>
                <select 
                  value={formData.deadStockPercentage}
                  onChange={(e) => setFormData({...formData, deadStockPercentage: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                >
                  <option value="">Select percentage...</option>
                  <option value="low">Low (&lt; 10%) - Healthy</option>
                  <option value="medium">Medium (10% - 30%)</option>
                  <option value="high">High (&gt; 30%) - Critical Capital Lock-up</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Cashflow */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div>
              <h2 className="text-2xl font-light text-white mb-2">Cashflow & Liquidity</h2>
              <p className="text-gray-400 text-sm">Evaluating capital buffers and daily financial resilience.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Average Daily Revenue (₦)</label>
                <input 
                  type="text" 
                  value={formData.dailyRevenue}
                  onChange={(e) => setFormData({...formData, dailyRevenue: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g. 25000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Liquid Cash Reserve Buffer</label>
                <select 
                  value={formData.cashReserves}
                  onChange={(e) => setFormData({...formData, cashReserves: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                >
                  <option value="">How long can business survive zero sales?</option>
                  <option value="none">0 - 2 days (Hand to mouth)</option>
                  <option value="low">1 week</option>
                  <option value="medium">1 month</option>
                  <option value="high">&gt; 1 month (Highly liquid)</option>
                </select>
              </div>
            </div>

            {isAnalyzing && (
              <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-center justify-center gap-3">
                <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-amber-500 text-sm font-medium">Synthesizing Business Vitals...</span>
              </div>
            )}
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                <span className="text-3xl font-light text-emerald-500">{aiResult ? aiResult.vitalsScore : 68}</span>
              </div>
              <h2 className="text-2xl font-light text-white mb-2">Vitals Score: {aiResult ? aiResult.scoreLabel : 'Fair'}</h2>
              <p className="text-gray-400 text-sm max-w-md mx-auto">
                {formData.businessName || 'This business'} shows {aiResult?.scoreLabel === 'Poor' ? 'severe vulnerabilities' : aiResult?.scoreLabel === 'Fair' ? 'moderate operational health but has critical bottlenecks' : 'strong resilience'}.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-medium text-white">Strengths</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-400">
                  {aiResult?.strengths ? aiResult.strengths.map((s: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      {s}
                    </li>
                  )) : (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">•</span>
                        High inventory turnover frequency suggests strong market demand.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">•</span>
                        Consistent daily revenue stream.
                      </li>
                    </>
                  )}
                </ul>
              </div>

              <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <h3 className="font-medium text-white">Systemic Risks</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-400">
                  {aiResult?.systemicRisks ? aiResult.systemicRisks.map((r: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      {r}
                    </li>
                  )) : (
                    <>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">•</span>
                        Extremely low cash reserve buffer. One shock (e.g. illness) causes collapse.
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">•</span>
                        Capital locked in dead stock preventing efficient restock cycles.
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <div className="p-5 bg-[#050505] border border-white/10 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-amber-500" />
                <h3 className="font-medium text-white">Prescription (ESRE Methodology)</h3>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                {aiResult?.prescription || "Deploy the ESRE Vitals Bot to map exact slow-moving SKUs. Negotiate vendor credit (Trade Credit) rather than seeking a cash loan, using the Vitals Score as collateral trust."}
              </p>
              <button 
                onClick={() => {
                  setCurrentStep(0);
                  setAiResult(null);
                  setFieldNotes('');
                  setFormData({ businessName: '', tradeType: '', restockFrequency: '', deadStockPercentage: '', dailyRevenue: '', profitMargin: '', cashReserves: '' });
                }}
                className="text-amber-500 text-sm hover:text-amber-400 font-medium"
              >
                Start New Diagnostic →
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Footer Navigation */}
      {currentStep < 3 && !aiMode && (
        <div className="p-6 bg-black/40 border-t border-white/10 flex items-center justify-between">
          <button 
            onClick={handleBack}
            disabled={currentStep === 0 || isAnalyzing}
            className={`px-6 py-2.5 rounded text-sm font-medium transition-colors ${
              currentStep === 0 || isAnalyzing ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-white bg-white/5 hover:bg-white/10'
            }`}
          >
            Back
          </button>
          
          <button 
            onClick={handleNext}
            disabled={isAnalyzing}
            className="btn-primary"
          >
            {currentStep === 2 ? 'Run Diagnostic' : 'Continue'}
            {currentStep !== 2 && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
