import { Trash2, Monitor, Code, Coffee, MapPin, Target, Briefcase, FileText } from 'lucide-react';

const getIcon = (category) => {
  switch (category) {
    case 'Software/Subscriptions': return <Code size={20} />;
    case 'Hardware': return <Monitor size={20} />;
    case 'Meals': return <Coffee size={20} />;
    case 'Travel': return <MapPin size={20} />;
    case 'Marketing': return <Target size={20} />;
    case 'Office Supplies': return <Briefcase size={20} />;
    default: return <FileText size={20} />;
  }
};

const ExpenseList = ({ expenses, onDeleteExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
        No expenses recorded yet. Start tracking!
      </div>
    );
  }

  return (
    <div className="expense-list animate-fade-in">
      <h3 style={{ marginBottom: '1rem' }}>Recent Expenses</h3>
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-item">
          <div className="expense-info">
            <div className="expense-icon">
              {getIcon(expense.category)}
            </div>
            <div className="expense-details">
              <h4>{expense.description}</h4>
              <p>{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span className="expense-amount">${expense.amount.toFixed(2)}</span>
            <button 
              className="btn-icon" 
              onClick={() => onDeleteExpense(expense.id)}
              style={{ color: 'var(--danger-color)', padding: '8px' }}
              title="Delete expense"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
