import { useState } from 'react';
import { X, Save } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose, onSave, initialSettings }) => {
  const [budget, setBudget] = useState(initialSettings.monthlyBudget || 5000);
  const [threshold, setThreshold] = useState(initialSettings.dailyThreshold || 100);
  const [tax, setTax] = useState(initialSettings.taxRate || 20);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    onSave({
      monthlyBudget: parseFloat(budget),
      dailyThreshold: parseFloat(threshold),
      taxRate: parseFloat(tax)
    });
    onClose();
  };

  return (
    <div className="settings-modal flex items-center justify-center">
      <div className="glass-panel settings-content">
        <div className="flex justify-between items-center mb-4">
          <h3 style={{ margin: 0 }}>Tracker Settings</h3>
          <button className="btn-icon" onClick={onClose} style={{ color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label>Monthly Budget ($)</label>
            <input 
              type="number" 
              step="1" 
              min="1"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Daily Alert Threshold ($)</label>
            <input 
              type="number" 
              step="1" 
              min="1"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Estimated Tax Rate (%)</label>
            <input 
              type="number" 
              step="1" 
              min="0"
              max="100"
              value={tax}
              onChange={(e) => setTax(e.target.value)}
              required
            />
          </div>

          <div className="form-actions justify-between mt-4">
            <button type="button" className="btn-icon w-full" style={{ padding: '0.75rem' }} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
              <Save size={18} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsModal;
