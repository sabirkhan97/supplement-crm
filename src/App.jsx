import React, { useState, useMemo, useRef } from 'react';
import { Plus, Users, Dumbbell } from 'lucide-react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import CustomerCard from './components/CustomerCard';
import CustomerModal from './components/CustomerModal';
import WhatsAppModal from './components/WhatsAppModal';
import { useCustomers } from './hooks/useCustomers';

const EmptyState = ({ filter, onAdd }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
    <div className="w-20 h-20 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center mb-4">
      <Users size={36} className="text-orange-400" />
    </div>
    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
      {filter !== 'all' ? 'No customers in this filter' : 'No customers yet'}
    </h3>
    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mb-6">
      {filter !== 'all'
        ? 'Try switching to "All" or add new customers.'
        : "Start by adding your first customer. You'll get notified when their supplement is running out."}
    </p>
    {filter === 'all' && (
      <button onClick={onAdd} className="btn-primary flex items-center gap-2">
        <Plus size={16} /> Add First Customer
      </button>
    )}
  </div>
);

const App = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer, renewCustomer, stats } = useCustomers();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('days_asc');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [waCustomer, setWaCustomer] = useState(null);

  const alertsRef = useRef(null);

  const filteredCustomers = useMemo(() => {
    let list = [...customers];

    // Filter by status
    if (filter !== 'all') {
      list = list.filter((c) => c.status === filter);
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.supplementName.toLowerCase().includes(q) ||
          c.phone.includes(q) ||
          c.supplementType.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sort) {
      case 'days_asc':
        list.sort((a, b) => a.daysRemaining - b.daysRemaining);
        break;
      case 'days_desc':
        list.sort((a, b) => b.daysRemaining - a.daysRemaining);
        break;
      case 'name_asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name_desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'date_desc':
        list.sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));
        break;
      default:
        break;
    }

    return list;
  }, [customers, filter, search, sort]);

  const urgentCustomers = customers.filter((c) =>
    ['expired', 'urgent'].includes(c.status)
  );

  const handleEdit = (customer) => {
    setEditCustomer(customer);
  };

  const handleSave = (formData) => {
    if (editCustomer) {
      updateCustomer(editCustomer.id, formData);
      setEditCustomer(null);
    } else {
      addCustomer(formData);
    }
  };

  const handleScrollToAlerts = () => {
    setFilter('urgent');
    alertsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header
        urgentCount={stats.needsContact}
        onAlertsClick={handleScrollToAlerts}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 rounded-2xl px-6 py-7 shadow-xl shadow-orange-500/20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-1/2 w-32 h-32 bg-white rounded-full translate-y-1/2" />
          </div>
          <div className="relative flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Dumbbell size={20} className="text-orange-200" />
                <span className="text-orange-200 text-sm font-semibold tracking-wide uppercase">
                  Supplement Tracker
                </span>
              </div>
              <h2 className="font-display text-3xl text-white tracking-wide leading-tight">
                REORDER REMINDERS
              </h2>
              <p className="text-orange-100 text-sm mt-1 max-w-sm">
                Track customer supplements & send the perfect WhatsApp message at the right time.
              </p>
            </div>
            <button
              onClick={() => setAddModalOpen(true)}
              className="flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-5 py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 text-sm"
            >
              <Plus size={16} />
              Add Customer
            </button>
          </div>
        </div>

        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Urgent Alert Banner */}
        {urgentCustomers.length > 0 && filter === 'all' && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl px-5 py-4 animate-fade-in" ref={alertsRef}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-bold text-red-700 dark:text-red-400">
                  🚨 {urgentCustomers.length} customer{urgentCustomers.length > 1 ? 's' : ''} need{urgentCustomers.length === 1 ? 's' : ''} a WhatsApp message today!
                </p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-0.5">
                  {urgentCustomers.map((c) => c.name).join(', ')}
                </p>
              </div>
              <button
                onClick={() => { setFilter('urgent'); setSort('days_asc'); }}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-all duration-200"
              >
                View All
              </button>
            </div>
          </div>
        )}

        {/* Filters */}
        <div ref={filter !== 'all' ? alertsRef : null}>
          <FilterBar
            search={search}
            onSearch={setSearch}
            filter={filter}
            onFilter={setFilter}
            sort={sort}
            onSort={setSort}
          />
        </div>

        {/* Customer Grid */}
        {filteredCustomers.length === 0 ? (
          <EmptyState filter={filter} onAdd={() => setAddModalOpen(true)} />
        ) : (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Showing <strong className="text-gray-700 dark:text-gray-200">{filteredCustomers.length}</strong> customer{filteredCustomers.length !== 1 ? 's' : ''}
              </p>
              {filter !== 'all' && (
                <button
                  onClick={() => setFilter('all')}
                  className="text-sm text-orange-500 hover:text-orange-600 font-semibold"
                >
                  Clear filter
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCustomers.map((customer) => (
                <CustomerCard
                  key={customer.id}
                  customer={customer}
                  onEdit={handleEdit}
                  onDelete={deleteCustomer}
                  onRenew={renewCustomer}
                  onWhatsApp={setWaCustomer}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-12 py-6 text-center">
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Built for{' '}
          <a
            href="https://www.bhagatnutrition.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:text-orange-600 font-semibold"
          >
            Bhagat Nutrition
          </a>{' '}
          · 100% Authentic Supplements 💪
        </p>
      </footer>

      {/* Modals */}
      <CustomerModal
        open={addModalOpen || !!editCustomer}
        onClose={() => { setAddModalOpen(false); setEditCustomer(null); }}
        onSave={handleSave}
        editData={editCustomer}
      />

      <WhatsAppModal
        open={!!waCustomer}
        onClose={() => setWaCustomer(null)}
        customer={waCustomer}
      />
    </div>
  );
};

export default App;
