import { useState, useEffect } from 'react';

const TARGET_CURRENCIES = ['EUR 💶', 'INR ₹', 'JPY ¥', 'CAD 🍁', 'AUD 🦘'];

// Replaced selectionCount with the dynamic label prop
export default function CurrencyConverter({ total, baseCurrency = 'USD', label }) {
  const [targetCurrency, setTargetCurrency] = useState('EUR 💶');
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (total === 0) {
      setConvertedAmount(0);
      return;
    }

    const fetchConversion = async () => {
      setIsLoading(true);
      try {
        const cleanCurrencyCode = targetCurrency.slice(0, 3);
        const response = await fetch(
          `https://api.frankfurter.app/latest?amount=${total}&from=${baseCurrency}&to=${cleanCurrencyCode}`
        );
        const data = await response.json();
        setConvertedAmount(data.rates[cleanCurrencyCode]);
      } catch (err) {
        setConvertedAmount(null);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(() => fetchConversion(), 600);
    return () => clearTimeout(timeoutId);
  }, [total, baseCurrency, targetCurrency]);

  return (
    <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-white/50 dark:border-slate-700/50 transition-all duration-500">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold dark:text-white">🌍 Live Exchange</h2>
          {/* Displays the dynamic label passed from App.jsx */}
          <p className="text-sm mt-1 font-medium text-purple-600 dark:text-purple-400 transition-colors">
            {label}
          </p>
        </div>
        <select 
          value={targetCurrency}
          onChange={(e) => setTargetCurrency(e.target.value)}
          className="p-2 border-2 border-purple-100 dark:border-slate-600 rounded-xl font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 hover:border-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-100 dark:focus:ring-purple-900/50 transition-all cursor-pointer shadow-sm"
        >
          {TARGET_CURRENCIES.map(curr => (
            <option key={curr} value={curr}>{curr}</option>
          ))}
        </select>
      </div>

      <div className="h-24 flex flex-col justify-center bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-inner transition-all duration-500">
        {isLoading ? (
          <p className="text-purple-500 font-bold animate-pulse text-center">⏳ Fetching live rates...</p>
        ) : (
          <p className="text-4xl font-black text-center text-slate-800 dark:text-slate-100">
            {convertedAmount !== null ? convertedAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : '0.00'} 
            <span className="text-xl text-slate-400 dark:text-slate-500 ml-2 font-medium">{targetCurrency.slice(0, 3)}</span>
          </p>
        )}
      </div>
    </div>
  );
}