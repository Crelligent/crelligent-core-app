import { NextResponse } from 'next/server';

// This is a simulated LLM parser for the Developer Sandbox.
// In production, this would call OpenAI (e.g., gpt-4o-mini) to parse the natural language.
function simulateLLMParsing(message: string) {
  const lowerMsg = message.toLowerCase();
  
  // Basic Regex to simulate extraction
  const quantityMatch = lowerMsg.match(/(\d+)\s*(bags?|cartons?|pieces?|pcs?|kg)/i);
  const amountMatch = lowerMsg.match(/(?:for\s*)?(?:₦|n)?(\d+[k,m]?)/i);
  
  const isSale = lowerMsg.includes('sold') || lowerMsg.includes('gave') || lowerMsg.includes('paid');
  const isPurchase = lowerMsg.includes('bought') || lowerMsg.includes('restocked');

  if (isSale) {
    return {
      intent: 'log_sale',
      item: 'general_goods', // In real life, LLM extracts 'cement', 'garri', etc.
      quantity: quantityMatch ? parseInt(quantityMatch[1]) : 1,
      unit: quantityMatch ? quantityMatch[2] : 'units',
      revenue: amountMatch ? amountMatch[1] : 'unknown',
      reply: `Recorded. You sold ${quantityMatch ? quantityMatch[0] : 'some items'} for ₦${amountMatch ? amountMatch[1] : 'an unknown amount'}. I have updated your daily ledger.`
    };
  } else if (isPurchase) {
    return {
      intent: 'log_restock',
      item: 'general_goods',
      quantity: quantityMatch ? parseInt(quantityMatch[1]) : 1,
      unit: quantityMatch ? quantityMatch[2] : 'units',
      cost: amountMatch ? amountMatch[1] : 'unknown',
      reply: `Got it. Restocked ${quantityMatch ? quantityMatch[0] : 'some items'}. Your inventory has been updated.`
    };
  }

  return {
    intent: 'unknown',
    reply: `I didn't quite catch that. Could you tell me what you sold or bought today? (e.g. "I sold 5 bags of rice for 40k")`
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, userId } = body;

    // 1. Send text to LLM (Simulated here)
    const parsedData = simulateLLMParsing(message);

    // 2. Here is where we would save `parsedData` to Supabase (Ledger table)
    console.log(`[ESRE Bot] Saving to ledger for user ${userId}:`, parsedData);

    // 3. Return the natural language reply back to the WhatsApp User
    return NextResponse.json({
      success: true,
      reply: parsedData.reply,
      extractedData: parsedData // Sending this back just for the Sandbox UI to display
    });

  } catch (error) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Failed to process message' }, { status: 500 });
  }
}
