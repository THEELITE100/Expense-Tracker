export default function SummaryPanel({ expenses, total }) {
    const breakdown = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});
  
    return (
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden border border-slate-700/50 transition-all duration-500">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500 rounded-full mix-blend-screen filter blur-[50px] opacity-40"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-500 rounded-full mix-blend-screen filter blur-[50px] opacity-40"></div>
  
        <div className="relative z-10">
          <h2 className="text-lg font-medium text-slate-300 mb-2">💰 Grand Total</h2>
          <p className="text-5xl font-black tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 drop-shadow-sm">
            ${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
          </p>
  
          <div className="pt-6 border-t border-slate-700/50">
            <h3 className="text-xs font-bold text-pink-400 uppercase tracking-widest mb-4">
              📊 Spending Breakdown
            </h3>
            {Object.keys(breakdown).length === 0 ? (
              <p className="text-sm text-slate-500 italic">Start spending to see analytics.</p>
            ) : (
              <ul className="space-y-3">
                {Object.entries(breakdown).map(([category, amount]) => (
                  <li key={category} className="flex justify-between items-center bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                    <span className="text-slate-200 font-medium">{category}</span>
                    <span className="font-bold text-white">${amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }