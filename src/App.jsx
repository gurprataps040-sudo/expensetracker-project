import { useState, useEffect } from 'react';
import { Settings, Moon, Sun } from 'lucide-react';
import Alert from './components/Alert';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SettingsModal from './components/SettingsModal';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('freelance-expenses');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('freelance-settings');
    return saved ? JSON.parse(saved) : {
      monthlyBudget: 3000,
      dailyThreshold: 150,
      taxRate: 20
    };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('freelance-theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('freelance-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('freelance-expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('freelance-settings', JSON.stringify(settings));
  }, [settings]);

  // Calculations
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const today = new Date().toLocaleDateString();

  const currentMonthExpenses = expenses.filter(e => {
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalSpentThisMonth = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = settings.monthlyBudget - totalSpentThisMonth;
  // Simple tax deduction estimate: assuming all expenses are deductible
  const taxEstimate = totalSpentThisMonth * (settings.taxRate / 100);

  const todayExpenses = expenses.filter(e => new Date(e.date).toLocaleDateString() === today);
  const todaySpent = todayExpenses.reduce((sum, e) => sum + e.amount, 0);
  
  const isOverDailyThreshold = todaySpent > settings.dailyThreshold;

  const handleAddExpense = (newExpense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <>
      <header className="app-header">
        <div>
          <h1 className="app-title">Lumina Tracker</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Freelance Expense Dashboard</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className="btn-icon" 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          <button 
            className="btn-icon" 
            onClick={() => setIsSettingsOpen(true)}
            title="Settings"
          >
            <Settings size={22} />
          </button>
        </div>
      </header>

      {isOverDailyThreshold && (
        <Alert message={`Warning: You have spent $${todaySpent.toFixed(2)} today, which exceeds your daily threshold of $${settings.dailyThreshold.toFixed(2)}!`} />
      )}

      <Dashboard 
        totalSpent={totalSpentThisMonth}
        remainingBudget={remainingBudget}
        taxEstimate={taxEstimate}
        monthlyBudget={settings.monthlyBudget}
      />

      <main className="main-content">
        <ExpenseForm onAddExpense={handleAddExpense} />
        <ExpenseList 
          expenses={expenses} 
          onDeleteExpense={handleDeleteExpense} 
        />
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        initialSettings={settings}
        onSave={setSettings}
      />
    </>
  );
}

export default App;
