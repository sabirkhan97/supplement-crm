import React, { useState, useEffect } from 'react';
import { X, User, Phone, Package, Layers, Calendar, Hash, FileText } from 'lucide-react';

const SUPPLEMENT_TYPES = [
  'Whey Protein',
  'Isolate Protein',
  'Mass Gainer',
  'Creatine',
  'Pre-Workout',
  'BCAA / EAA',
  'Multivitamin',
  'Fat Burner',
  'Omega-3',
  'Glutamine',
  'Casein Protein',
  'Collagen',
  'Other',
];

const POPULAR_SUPPLEMENTS = [
  'ON Gold Standard Whey',
  'HealthFarm IsoPro Zero',
  'MuscleBlaze Mass Gainer XXL',
  'AS-IT-IS Atom Whey',
  'Doctor Choice Pro Pre-Workout',
  'MyProtein Impact Whey',
  'Dymatize ISO100',
  'Universal Animal Pak',
  'MuscleBlaze Creatine',
  'Optimum Nutrition BCAA',
];

const defaultForm = {
  name: '',
  phone: '',
  supplementName: '',
  supplementType: 'Whey Protein',
  servings: 30,
  purchaseDate: new Date().toISOString().split('T')[0],
  notes: '',
};

const CustomerModal = ({ open, onClose, onSave, editData }) => {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) {
      setForm({ ...defaultForm, ...editData });
    } else {
      setForm({ ...defaultForm, purchaseDate: new Date().toISOString().split('T')[0] });
    }
    setErrors({});
  }, [editData, open]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Customer name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit number';
    if (!form.supplementName.trim()) e.supplementName = 'Supplement name is required';
    if (!form.servings || form.servings < 1 || form.servings > 500) e.servings = 'Servings must be 1–500';
    if (!form.purchaseDate) e.purchaseDate = 'Purchase date is required';
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) return setErrors(e);
    onSave({ ...form, servings: Number(form.servings) });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full sm:max-w-lg bg-white dark:bg-gray-800 rounded-t-3xl sm:rounded-2xl shadow-2xl animate-slide-up max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 px-6 py-4 flex items-center justify-between rounded-t-3xl sm:rounded-t-2xl z-10">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {editData ? 'Edit Customer' : 'Add New Customer'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {editData ? 'Update customer details' : 'Fill in the purchase details'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-500 dark:text-gray-400 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          {/* Name */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><User size={13} /> Customer Name</span>
            </label>
            <input
              type="text"
              className={`input-field ${errors.name ? 'border-red-400 dark:border-red-500 focus:ring-red-500' : ''}`}
              placeholder="e.g. Arjun Sharma"
              value={form.name}
              onChange={handleChange('name')}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><Phone size={13} /> WhatsApp Number</span>
            </label>
            <div className="flex gap-2">
              <span className="input-field w-16 text-center font-medium text-gray-500 cursor-default">+91</span>
              <input
                type="tel"
                className={`input-field flex-1 ${errors.phone ? 'border-red-400 dark:border-red-500 focus:ring-red-500' : ''}`}
                placeholder="9876543210"
                value={form.phone}
                onChange={handleChange('phone')}
                maxLength={10}
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          {/* Supplement Name */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><Package size={13} /> Supplement Name</span>
            </label>
            <input
              type="text"
              list="supp-list"
              className={`input-field ${errors.supplementName ? 'border-red-400 dark:border-red-500 focus:ring-red-500' : ''}`}
              placeholder="e.g. ON Gold Standard Whey"
              value={form.supplementName}
              onChange={handleChange('supplementName')}
            />
            <datalist id="supp-list">
              {POPULAR_SUPPLEMENTS.map((s) => <option key={s} value={s} />)}
            </datalist>
            {errors.supplementName && <p className="text-red-500 text-xs mt-1">{errors.supplementName}</p>}
          </div>

          {/* Type & Servings */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">
                <span className="flex items-center gap-1.5"><Layers size={13} /> Type</span>
              </label>
              <select
                className="input-field"
                value={form.supplementType}
                onChange={handleChange('supplementType')}
              >
                {SUPPLEMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">
                <span className="flex items-center gap-1.5"><Hash size={13} /> Servings</span>
              </label>
              <input
                type="number"
                className={`input-field ${errors.servings ? 'border-red-400 dark:border-red-500' : ''}`}
                placeholder="30"
                min={1}
                max={500}
                value={form.servings}
                onChange={handleChange('servings')}
              />
              {errors.servings && <p className="text-red-500 text-xs mt-1">{errors.servings}</p>}
            </div>
          </div>

          {/* Purchase Date */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><Calendar size={13} /> Purchase Date</span>
            </label>
            <input
              type="date"
              className={`input-field ${errors.purchaseDate ? 'border-red-400 dark:border-red-500' : ''}`}
              value={form.purchaseDate}
              onChange={handleChange('purchaseDate')}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.purchaseDate && <p className="text-red-500 text-xs mt-1">{errors.purchaseDate}</p>}
          </div>

          {/* Notes */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><FileText size={13} /> Notes (optional)</span>
            </label>
            <textarea
              className="input-field resize-none"
              rows={2}
              placeholder="Fitness goal, preferences, etc."
              value={form.notes}
              onChange={handleChange('notes')}
            />
          </div>

          {/* Expiry Preview */}
          {form.purchaseDate && form.servings && (
            <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl px-4 py-3">
              <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">
                📅 Supply ends:{' '}
                <strong>
                  {(() => {
                    const d = new Date(form.purchaseDate);
                    d.setDate(d.getDate() + Number(form.servings));
                    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
                  })()}
                </strong>
              </p>
              <p className="text-xs text-orange-500 dark:text-orange-400 mt-0.5">
                You'll be reminded when it's time to reorder
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-6 py-4 flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button onClick={handleSubmit} className="btn-primary flex-1">
            {editData ? 'Save Changes' : 'Add Customer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerModal;
