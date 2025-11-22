import { STATUS_STYLES } from '../../constants';

const StatusBadge = ({ status }) => {
  const baseStyles = "px-3 py-1 text-xs font-bold rounded-full uppercase border";
  const statusStyle = STATUS_STYLES[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  
  return (
    <span className={`${baseStyles} ${statusStyle}`}>
      {status}
    </span>
  );
};

export default StatusBadge;