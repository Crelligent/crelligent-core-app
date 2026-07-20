import { anthropic } from '@ai-sdk/anthropic';
import { generateObject } from 'ai';
import { z } from 'zod';
import { NextResponse } from 'next/server';

const esreSchema = z.object({
  businessName: z.string().describe("The name of the business or vendor"),
  tradeType: z.enum(['retail', 'artisan', 'food', 'transport', 'wholesale', '']).describe("Primary trade sector"),
  restockFrequency: z.enum(['daily', 'weekly', 'monthly', 'erratic', '']).describe("How often they restock"),
  deadStockPercentage: z.enum(['low', 'medium', 'high', '']).describe("Amount of dead stock (<10% is low, 10-30% medium, >30% high)"),
  dailyRevenue: z.string().describe("Average daily revenue (number as string, no currency symbol)"),
  cashReserves: z.enum(['none', 'low', 'medium', 'high', '']).describe("Cash buffer (none=0-2 days, low=1 wk, medium=1 mo, high=>1 mo)"),
  vitalsScore: z.number().describe("Synthesized Vitals Score 0-100 based on health"),
  scoreLabel: z.enum(['Poor', 'Fair', 'Good', 'Excellent']).describe("The label for the score"),
  strengths: z.array(z.string()).describe("List of 1-3 business strengths"),
  systemicRisks: z.array(z.string()).describe("List of 1-3 systemic risks or critical bottlenecks"),
  prescription: z.string().describe("Actionable ESRE methodology prescription (e.g. negotiate trade credit)")
});

export async function POST(req: Request) {
  try {
    const { transcript } = await req.json();

    if (!transcript) {
      return NextResponse.json({ error: 'No transcript provided' }, { status: 400 });
    }

    const { object } = await generateObject({
      model: anthropic('claude-3-5-sonnet-20240620'),
      schema: esreSchema,
      system: `You are an expert ESRE (Enterprise Survival and Resilience Engineering) AI.
      Your task is to analyze unstructured field notes or interview transcripts from informal economy traders.
      You must extract the structural variables (business name, trade type, restock frequency, dead stock, daily revenue, liquid cash).
      If a specific value is missing, infer the closest category based on context, or leave empty if completely unknown.
      Then, synthesize a 'Vitals Score' (0-100), identify strengths, systemic risks, and provide an actionable ESRE prescription.
      Remember:
      - Dead stock: <10% (low), 10-30% (medium), >30% (high)
      - Cash buffer: 0-2 days (none), 1 week (low), 1 month (medium), >1 month (high)
      - Provide a numerical daily revenue (e.g., '25000').`,
      prompt: `Extract the ESRE structural data from the following field notes:\n\n${transcript}`
    });

    return NextResponse.json(object);
  } catch (error) {
    console.error('Error in AI Diagnostics:', error);
    return NextResponse.json({ error: 'Failed to run ESRE diagnostics' }, { status: 500 });
  }
}
