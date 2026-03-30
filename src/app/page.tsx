"use client";
import { useState } from "react";

export default function CreditScorePage() {
  const [currentScore, setCurrentScore] = useState("");
  const [creditUtilization, setCreditUtilization] = useState("");
  const [paymentHistory, setPaymentHistory] = useState("Always On Time");
  const [openAccounts, setOpenAccounts] = useState("");
  const [creditAge, setCreditAge] = useState("");
  const [derogatory, setDerogatory] = useState("0");
  const [totalDebt, setTotalDebt] = useState("");
  const [targetScore, setTargetScore] = useState("750");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentScore, creditUtilization, paymentHistory, openAccounts, creditAge, derogatory, totalDebt, targetScore, notes }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating credit analysis."); }
    finally { setLoading(false); }
  };

  const scoreRange = (s: number) => {
    if (s >= 800) return "Exceptional";
    if (s >= 740) return "Very Good";
    if (s >= 670) return "Good";
    if (s >= 580) return "Fair";
    return "Poor";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(180deg, 70%, 45%)" }}>AI Credit Score Analyzer</h1>
          <p className="text-gray-400">Understand your credit profile and build a path to a better score</p>
        </div>
        {currentScore && <div className="mb-6 text-center"><span className="text-6xl font-bold" style={{ color: "hsl(180deg, 70%, 45%)" }}>{currentScore}</span><p className="text-gray-400 mt-1">{scoreRange(Number(currentScore) || 0)}</p></div>}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Credit Profile</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Current Credit Score</label>
                  <input type="number" value={currentScore} onChange={(e) => setCurrentScore(e.target.value)} placeholder="680" min="300" max="850" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Target Score</label>
                  <input type="number" value={targetScore} onChange={(e) => setTargetScore(e.target.value)} placeholder="750" min="300" max="850" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Credit Utilization (%)</label>
                  <input type="number" value={creditUtilization} onChange={(e) => setCreditUtilization(e.target.value)} placeholder="30" min="0" max="100" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Open Accounts</label>
                  <input type="number" value={openAccounts} onChange={(e) => setOpenAccounts(e.target.value)} placeholder="5" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Credit Age (years)</label>
                  <input type="number" value={creditAge} onChange={(e) => setCreditAge(e.target.value)} placeholder="7" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Payment History</label>
                  <select value={paymentHistory} onChange={(e) => setPaymentHistory(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Always On Time</option><option>1-2 Late Payments</option>
                    <option>3-5 Late Payments</option><option>6+ Late Payments</option>
                    <option>Collections / Bankruptcy</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Derogatory Marks</label>
                  <input type="number" value={derogatory} onChange={(e) => setDerogatory(e.target.value)} placeholder="0" min="0" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Total Debt ($)</label>
                  <input type="number" value={totalDebt} onChange={(e) => setTotalDebt(e.target.value)} placeholder="15000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide">Additional Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Recent bankruptcies, disputes, new credit inquiries, authorized users..." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm resize-none mt-1" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(180deg, 70%, 45%)" }}>
              {loading ? "Analyzing..." : "Generate Credit Improvement Plan"}
            </button>
          </div>
          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Credit Analysis</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your credit score analysis will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
