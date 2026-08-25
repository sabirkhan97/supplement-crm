import { useState, useEffect, useCallback } from 'react';
import seedData from '../data/customers.json';

const STORAGE_KEY = 'bn_customers';

const generateId = () =>
  'cust_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

const getDaysRemaining = (purchaseDate, servings) => {
  const purchase = new Date(purchaseDate);
  const endDate = new Date(purchase);
  endDate.setDate(endDate.getDate() + servings);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  endDate.setHours(0, 0, 0, 0);
  return Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
};

const getStatus = (daysRemaining) => {
  if (daysRemaining <= 0) return 'expired';
  if (daysRemaining <= 3) return 'urgent';
  if (daysRemaining <= 7) return 'warning';
  return 'ok';
};

export const useCustomers = () => {
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
      // Seed with demo data on first load
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
      return seedData;
    } catch {
      return seedData;
    }
  });

  const persist = useCallback((data) => {
    setCustomers(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  const enrichedCustomers = customers.map((c) => {
    const daysRemaining = getDaysRemaining(c.purchaseDate, c.servings);
    return { ...c, daysRemaining, status: getStatus(daysRemaining) };
  });

  const addCustomer = useCallback(
    (formData) => {
      const newCustomer = { ...formData, id: generateId() };
      persist([...customers, newCustomer]);
    },
    [customers, persist]
  );

  const updateCustomer = useCallback(
    (id, formData) => {
      persist(customers.map((c) => (c.id === id ? { ...c, ...formData } : c)));
    },
    [customers, persist]
  );

  const deleteCustomer = useCallback(
    (id) => {
      persist(customers.filter((c) => c.id !== id));
    },
    [customers, persist]
  );

  const renewCustomer = useCallback(
    (id) => {
      const today = new Date().toISOString().split('T')[0];
      persist(
        customers.map((c) =>
          c.id === id ? { ...c, purchaseDate: today } : c
        )
      );
    },
    [customers, persist]
  );

  const stats = {
    total: enrichedCustomers.length,
    expired: enrichedCustomers.filter((c) => c.status === 'expired').length,
    urgent: enrichedCustomers.filter((c) => c.status === 'urgent').length,
    warning: enrichedCustomers.filter((c) => c.status === 'warning').length,
    needsContact: enrichedCustomers.filter((c) =>
      ['expired', 'urgent'].includes(c.status)
    ).length,
  };

  return {
    customers: enrichedCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    renewCustomer,
    stats,
  };
};
