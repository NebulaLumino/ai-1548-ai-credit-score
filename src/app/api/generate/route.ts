import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { currentScore, creditUtilization, paymentHistory, openAccounts, creditAge, derogatory, totalDebt, targetScore, notes } = await req.json();

    const score = Number(currentScore) || 0;
    const utilization = Number(creditUtilization) || 0;
    const pointsToTarget = score > 0 ? Math.max(0, (Number(targetScore) || 750) - score) : null;

    const prompt = `You are an expert credit analyst and financial wellness coach. Generate a comprehensive credit score improvement plan.

**Current Credit Profile:**
${currentScore ? `Current Score: ${currentScore} (${score >= 800 ? "Exceptional" : score >= 740 ? "Very Good" : score >= 670 ? "Good" : score >= 580 ? "Fair" : "Poor"})` : "Current Score: Not specified"}
${targetScore ? `Target Score: ${targetScore}` : "Target Score: 750"}
${pointsToTarget !== null ? `Points to Target: ${pointsToTarget}` : ""}
${creditUtilization ? `Credit Utilization: ${creditUtilization}%` : "Credit Utilization: Not specified"}
Payment History: ${paymentHistory || "Not specified"}
${openAccounts ? `Open Accounts: ${openAccounts}` : "Open Accounts: Not specified"}
${creditAge ? `Credit Age: ${creditAge} years` : "Credit Age: Not specified"}
${derogatory ? `Derogatory Marks: ${derogatory}` : "Derogatory Marks: 0"}
${totalDebt ? `Total Debt: $${Number(totalDebt).toLocaleString()}` : "Total Debt: Not specified"}
${notes ? `Notes: ${notes}` : ""}

Generate a comprehensive credit improvement report in markdown:

## Credit Score Analysis & Improvement Plan

### 1. Score Breakdown (FICO Components)
- Payment History (35%): Impact analysis
- Amounts Owed (30%): Utilization analysis
- Length of Credit History (15%): Age analysis
- New Credit (10%): Inquiry analysis
- Credit Mix (10%): Diversity assessment

### 2. Current Score Assessment
- Strengths in your credit profile
- Weaknesses and risk factors
- Priority issues to address

### 3. Personalized Action Plan
- Top 5 actions to improve score immediately
- Month-by-month improvement roadmap
- Estimated score increase per action

### 4. Credit Utilization Strategy
- Target: Get below 30% (ideally below 10%)
- Strategy for reducing utilization without paying off debt
- AZEO (All Zero Except One) technique

### 5. Payment History Optimization
- Never-miss strategy
- Setting up autopay
- Dispute old late payments

### 6. Account Management
- When to open new credit
- Authorized user strategy
- Closing old accounts risk analysis

### 7. Derogatory Items
- ${derogatory || 0} derogatory mark(s) - dispute or wait strategy
- Pay-for-delete negotiation
- Statute of limitations by state

### 8. Timeline to Target Score
- Realistic timeline to reach ${targetScore || 750}
- Milestone checkpoints
- What to avoid during improvement period

Format as clean markdown with bullet points and tables. Be encouraging and practical.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2500 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
