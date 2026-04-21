const Dashboard = ({ totalSpent, remainingBudget, taxEstimate, monthlyBudget }) => {
  const percentageSpent = monthlyBudget > 0 ? (totalSpent / monthlyBudget) * 100 : 0;
  
  // Decide colors based on percentage
  let remainingClass = "success";
  if (percentageSpent > 75) remainingClass = "warning";
  if (percentageSpent > 90) remainingClass = "danger";

  return (
    <div className="dashboard-grid animate-fade-in">
      <div className="glass-panel stat-card">
        <span className="stat-title">Remaining Budget</span>
        <span className={`stat-value ${remainingClass}`}>
          ${remainingBudget.toFixed(2)}
        </span>
        <div style={{ width: '100%', background: 'rgba(255,255,255,0.1)', height: '4px', borderRadius: '2px', marginTop: '0.5rem' }}>
          <div style={{ 
            width: `${Math.min(percentageSpent, 100)}%`, 
            background: percentageSpent > 90 ? 'var(--danger-color)' : percentageSpent > 75 ? 'var(--warning-color)' : 'var(--success-color)', 
            height: '100%', 
            borderRadius: '2px',
            transition: 'width 0.3s ease'
          }}></div>
        </div>
      </div>
      
      <div className="glass-panel stat-card">
        <span className="stat-title">Total Spent</span>
        <span className="stat-value">
          ${totalSpent.toFixed(2)}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          of ${monthlyBudget} monthly budget
        </span>
      </div>
      
      <div className="glass-panel stat-card">
        <span className="stat-title">Est. Taxes owed</span>
        <span className="stat-value warning">
          ${taxEstimate.toFixed(2)}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Save this amount for taxes
        </span>
      </div>
    </div>
  );
};

export default Dashboard;
