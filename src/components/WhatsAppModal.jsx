import React, { useState, useMemo } from 'react';
import { X, MessageSquare, Send, Copy, Check, RefreshCw } from 'lucide-react';
import { MESSAGE_TYPES, generateMessage, sendViaWhatsApp } from '../utils/whatsapp';

const WhatsAppModal = ({ open, onClose, customer }) => {
  const [selectedType, setSelectedType] = useState('friendly_reminder');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const message = useMemo(() => {
    if (!customer) return '';
    return generateMessage(customer, selectedType, customer.daysRemaining);
  }, [customer, selectedType]);

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    sendViaWhatsApp(customer.phone, message);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  if (!open || !customer) return null;

  const statusColors = {
    expired: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    urgent: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    warning: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
    ok: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
  };

  const statusLabel = {
    expired: `Expired ${Math.abs(customer.daysRemaining)} days ago`,
    urgent: `⚡ Only ${customer.daysRemaining} days left!`,
    warning: `🕐 ${customer.daysRemaining} days remaining`,
    ok: `✅ ${customer.daysRemaining} days remaining`,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full sm:max-w-xl bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-2xl shadow-2xl animate-slide-up max-h-[94vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 px-6 py-4 flex items-center justify-between rounded-t-3xl sm:rounded-t-2xl z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-500 rounded-xl flex items-center justify-center">
              <MessageSquare size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Send WhatsApp</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">to {customer.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-500 dark:text-gray-400 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Customer Info */}
          <div className={`rounded-xl border px-4 py-3 ${statusColors[customer.status]}`}>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <p className="font-bold text-gray-900 dark:text-white">{customer.name}</p>
                <p className="text-sm font-medium">{customer.supplementName}</p>
                <p className="text-xs mt-0.5">{customer.supplementType} • {customer.servings} servings</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{statusLabel[customer.status]}</p>
                <p className="text-xs mt-0.5">📱 +91 {customer.phone}</p>
              </div>
            </div>
          </div>

          {/* Message Type Selection */}
          <div>
            <label className="label">Choose Message Type</label>
            <div className="grid grid-cols-1 gap-2">
              {MESSAGE_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left transition-all duration-150 ${
                    selectedType === type.id
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300'
                      : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <span className="text-xl">{type.emoji}</span>
                  <span className="text-sm font-semibold">{type.label}</span>
                  {selectedType === type.id && (
                    <span className="ml-auto w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Message Preview */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="label mb-0">Message Preview</label>
              <button
                onClick={() => setSelectedType(MESSAGE_TYPES[Math.floor(Math.random() * MESSAGE_TYPES.length)].id)}
                className="flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600 font-medium transition-colors"
              >
                <RefreshCw size={12} /> Shuffle
              </button>
            </div>
            <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-xl p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs font-semibold text-green-700 dark:text-green-400">WhatsApp Preview</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                >
                  {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed font-['system-ui']">
                {message}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-6 py-4 flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={handleSend} className={`btn-whatsapp flex-1 justify-center ${sent ? 'bg-green-600' : ''}`}>
            {sent ? (
              <>
                <Check size={16} strokeWidth={3} />
                Opening WhatsApp…
              </>
            ) : (
              <>
                <Send size={16} />
                Send on WhatsApp
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppModal;
