import React from 'react';
import { Users, AlertTriangle, Clock, CheckCircle, MessageCircle } from 'lucide-react';

const StatItem = ({ icon: Icon, label, value, color, bg }) => (
  <div className={`stat-card group hover:shadow-md transition-all duration-200`}>
    <div className="flex items-center justify-between">
      <span className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
        <Icon size={18} className={color} />
      </span>
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
    </div>
    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-2">{label}</p>
  </div>
);

const StatsBar = ({ stats }) => {
  const items = [
    {
      icon: Users,
      label: 'Total Customers',
      value: stats.total,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/30',
    },
    {
      icon: MessageCircle,
      label: 'Need WhatsApp',
      value: stats.needsContact,
      color: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-orange-50 dark:bg-orange-900/30',
    },
    {
      icon: AlertTriangle,
      label: 'Expired / Out',
      value: stats.expired,
      color: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-50 dark:bg-red-900/30',
    },
    {
      icon: Clock,
      label: 'Expiring Soon',
      value: stats.urgent + stats.warning,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-900/30',
    },
    {
      icon: CheckCircle,
      label: 'All Good',
      value: stats.total - stats.expired - stats.urgent - stats.warning,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-50 dark:bg-green-900/30',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {items.map((item) => (
        <StatItem key={item.label} {...item} />
      ))}
    </div>
  );
};

export default StatsBar;
