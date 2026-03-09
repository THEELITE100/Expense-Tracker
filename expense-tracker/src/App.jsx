import { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryPanel from './components/SummaryPanel';
import CurrencyConverter from './components/CurrencyConverter';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const addExpense = (expense) => {
    // New expenses are added to the FRONT of the array (index 0)
    setExpenses([{ ...expense, id: crypto.randomUUID() }, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
    setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
  };

  const toggleSelection = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  // --- NEW SMART CONVERSION LOGIC ---
  let activeConversionTotal = 0;
  let conversionLabel = "No expenses to convert";

  if (selectedIds.length > 0) {
    // 1. If checkboxes are ticked, ONLY calculate the ticked ones
    activeConversionTotal = expenses
      .filter(exp => selectedIds.includes(exp.id))
      .reduce((sum, exp) => sum + exp.amount, 0);
    conversionLabel = `Converting ${selectedIds.length} selected item(s)`;
  } else if (expenses.length > 0) {
    // 2. If NO checkboxes are ticked, but expenses exist, convert the MOST RECENT expense
    // Since we add new items to the front, expenses[0] is always the most recent!
    activeConversionTotal = expenses[0].amount;
    conversionLabel = expenses.length === 1 
      ? "Converting your expense" 
      : "Converting most recent expense";
  }

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0f172a';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#fdf4ff';
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans p-4 md:p-8 transition-colors duration-500 ${darkMode ? 'dark text-slate-100' : 'text-slate-800'}`}>
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-fuchsia-50 to-cyan-50 dark:from-slate-950 dark:via-purple-950/30 dark:to-slate-900 transition-colors duration-500"></div>

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-300 drop-shadow-sm">
              💸 Expense Tracker
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Professional & Real-time Spending Insights</p>
          </div>
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-white/40 dark:border-slate-700 shadow-lg hover:scale-105 transition-all duration-300 font-bold"
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-8">
            <ExpenseForm onAddExpense={addExpense} />
            <ExpenseList 
              expenses={expenses} 
              onDelete={deleteExpense} 
              selectedIds={selectedIds}
              onToggleSelect={toggleSelection}
            />
          </div>

          <div className="md:col-span-5 space-y-8">
            <SummaryPanel expenses={expenses} total={totalExpenses} />
            {/* Passing our new label down to the converter */}
            <CurrencyConverter 
              total={activeConversionTotal} 
              baseCurrency="USD" 
              label={conversionLabel} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;