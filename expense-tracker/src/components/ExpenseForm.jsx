import { useState } from 'react';

const CATEGORIES = ['🍔 Food', '✈️ Travel', '📢 Marketing', '💡 Utilities', '📦 Other'];

export default function ExpenseForm({ onAddExpense }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !amount || parseFloat(amount) <= 0) return;

    onAddExpense({
      name: name.trim(),
      amount: parseFloat(amount),
      category
    });

    setName('');
    setAmount('');
    setCategory(CATEGORIES[0]);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/50 dark:border-slate-700/50 transition-all duration-500">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">✍️ Add New Expense</h2>
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">What did you pay for?</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-900/50 outline-none transition-all dark:text-white"
            placeholder="e.g., Team Lunch 🍕"
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Amount ($)</label>
            <input 
              type="number" 
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-900/50 outline-none transition-all dark:text-white"
              placeholder="0.00"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-900/50 outline-none transition-all cursor-pointer dark:text-white"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        
        <button 
          type="submit" 
          className="w-full mt-2 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-purple-500/30 transform transition-all duration-200 hover:-translate-y-1 active:scale-95 border border-white/20"
        >
          ➕ Add to Tracker
        </button>
      </div>
    </form>
  );
}