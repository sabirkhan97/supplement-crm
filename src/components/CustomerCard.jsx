import React, { useState } from 'react';
import {
  Phone, Package, Calendar, MoreVertical, MessageSquare,
  Edit, Trash2, RefreshCw, Clock, CheckCircle, AlertTriangle, XCircle, FileText
} from 'lucide-react';

const StatusBadge = ({ status, daysRemaining }) => {
  const configs = {
    expired: {
      cls: 'badge-urgent',
      icon: <XCircle size={11} />,
      text: `Expired ${Math.abs(daysRemaining)}d ago`,
    },
    urgent: {
      cls: 'badge-urgent',
      icon: <AlertTriangle size={11} />,
      text: `${daysRemaining}d left — Act now!`,
    },
    warning: {
      cls: 'badge-warning',
      icon: <Clock size={11} />,
      text: `${daysRemaining} days left`,
    },
    ok: {
      cls: 'badge-ok',
      icon: <CheckCircle size={11} />,
      text: `${daysRemaining} days left`,
    },
  };

  const { cls, icon, text } = configs[status] || configs.ok;
  return (
    <span className={cls}>
      {icon}
      {text}
    </span>
  );
};

const ProgressBar = ({ daysRemaining, servings }) => {
  const pct = Math.max(0, Math.min(100, (daysRemaining / servings) * 100));
  const color =
    pct <= 0 ? 'bg-red-500' :
    pct <= 20 ? 'bg-red-500' :
    pct <= 40 ? 'bg-amber-500' : 'bg-green-500';

  return (
    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
      <div
        className={`h-1.5 rounded-full transition-all duration-500 ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

const CustomerCard = ({ customer, onEdit, onDelete, onRenew, onWhatsApp }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const borderAccent = {
    expired: 'border-l-red-500',
    urgent: 'border-l-red-500',
    warning: 'border-l-amber-500',
    ok: 'border-l-green-500',
  }[customer.status];

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const endDate = (() => {
    const d = new Date(customer.purchaseDate);
    d.setDate(d.getDate() + customer.servings);
    return formatDate(d);
  })();

  const needsContact = ['expired', 'urgent'].includes(customer.status);

  return (
    <div
      className={`card border-l-4 ${borderAccent} p-5 flex flex-col gap-3 hover:shadow-md transition-all duration-200 animate-fade-in`}
    >
      {/* Top Row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-gray-900 dark:text-white text-base truncate">{customer.name}</h3>
            <StatusBadge status={customer.status} daysRemaining={customer.daysRemaining} />
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 text-gray-500 dark:text-gray-400">
            <Phone size={12} />
            <span className="text-sm">+91 {customer.phone}</span>
          </div>
        </div>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 transition-colors"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-9 z-20 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-1 animate-fade-in">
                <button
                  onClick={() => { onEdit(customer); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <Edit size={14} /> Edit Details
                </button>
                <button
                  onClick={() => { onRenew(customer.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <RefreshCw size={14} /> Mark Renewed Today
                </button>
                <div className="border-t border-gray-100 dark:border-gray-700 my-1" />
                <button
                  onClick={() => { onDelete(customer.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Supplement Info */}
      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl px-4 py-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Package size={14} className="text-orange-500 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{customer.supplementName}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{customer.supplementType}</p>
          </div>
        </div>

        <ProgressBar daysRemaining={customer.daysRemaining} servings={customer.servings} />

        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            Bought: {formatDate(customer.purchaseDate)}
          </span>
          <span>Ends: {endDate}</span>
        </div>
      </div>

      {/* Notes */}
      {customer.notes && (
        <div className="flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <FileText size={11} className="flex-shrink-0 mt-0.5" />
          <span className="italic truncate">{customer.notes}</span>
        </div>
      )}

      {/* WhatsApp CTA */}
      <button
        onClick={() => onWhatsApp(customer)}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
          needsContact
            ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20 hover:shadow-green-500/30 hover:-translate-y-0.5'
            : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
        }`}
      >
        <MessageSquare size={15} />
        {needsContact ? 'Send WhatsApp Now' : 'Send WhatsApp'}
      </button>
    </div>
  );
};

export default CustomerCard;
