export default function ExpenseList({ expenses, onDelete, selectedIds, onToggleSelect }) {
    if (expenses.length === 0) {
      return (
        <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-white/50 dark:border-slate-700/50 text-center transition-all duration-500">
          <div className="text-6xl mb-4 animate-bounce">📭</div>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">It's quiet here. Add an expense above!</p>
        </div>
      );
    }
  
    return (
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/50 dark:border-slate-700/50 transition-all duration-500">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold dark:text-white">📋 Recent Expenses</h2>
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/40 px-3 py-1 rounded-full">
            Select items to convert currency
          </span>
        </div>
        
        <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
          {expenses.map((exp) => (
            <div 
              key={exp.id} 
              className={`group flex items-center justify-between p-4 rounded-2xl border shadow-sm transition-all duration-200 hover:-translate-y-1 ${
                selectedIds.includes(exp.id) 
                  ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700' 
                  : 'bg-white/80 dark:bg-slate-800 border-white/40 dark:border-slate-700 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-4">
                <input 
                  type="checkbox" 
                  checked={selectedIds.includes(exp.id)}
                  onChange={() => onToggleSelect(exp.id)}
                  className="w-5 h-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500 dark:border-slate-600 dark:bg-slate-700 cursor-pointer transition-colors"
                  title="Select for conversion"
                />
                <div>
                  <p className="font-bold text-lg dark:text-slate-100">{exp.name}</p>
                  <span className="text-xs font-bold text-purple-700 dark:text-purple-300 bg-purple-100/80 dark:bg-purple-900/50 px-3 py-1 rounded-full mt-2 inline-block">
                    {exp.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-extrabold text-xl dark:text-slate-100">${exp.amount.toFixed(2)}</span>
                <button 
                  onClick={() => onDelete(exp.id)}
                  className="text-red-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 p-2 rounded-xl transition-all duration-200 active:scale-90"
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }