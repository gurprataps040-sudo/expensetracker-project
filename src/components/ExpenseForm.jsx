import { useState } from 'react';
import { Plus } from 'lucide-react';

const CATEGORIES = [
  'Software/Subscriptions',
  'Hardware',
  'Marketing',
  'Travel',
  'Meals',
  'Office Supplies',
  'Other'
];

const ExpenseForm = ({ onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return;

    onAddExpense({
      id: crypto.randomUUID(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString()
    });

    setDescription('');
    setAmount('');
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ height: 'fit-content' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>Add New Expense</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label>Description</label>
          <input 
            type="text" 
            placeholder="e.g. Adobe Creative Cloud" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Amount ($)</label>
          <input 
            type="number" 
            step="0.01" 
            min="0"
            placeholder="0.00" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
          <Plus size={18} />
          <span>Add Expense</span>
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
