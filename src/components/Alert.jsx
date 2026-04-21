import { AlertTriangle } from 'lucide-react';

const Alert = ({ message }) => {
  if (!message) return null;
  
  return (
    <div className="alert-banner animate-slide-down">
      <AlertTriangle size={20} />
      <span>{message}</span>
    </div>
  );
};

export default Alert;
