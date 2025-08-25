import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface SubscriptionPlan {
  _id: string;
  name: string;
  description: string;
  price: number;
  interval: 'weekly' | 'monthly' | 'yearly';
  features: string[];
  isActive: boolean;
}

interface Subscription {
  _id: string;
  user: string;
  plan: SubscriptionPlan;
  status: 'active' | 'paused' | 'cancelled' | 'expired';
  startDate: string;
  endDate: string;
  nextBillingDate: string;
  paymentMethod: string;
}

interface SubscriptionContextType {
  subscriptions: Subscription[];
  plans: SubscriptionPlan[];
  loading: boolean;
  fetchSubscriptions: () => Promise<void>;
  fetchPlans: () => Promise<void>;
  createSubscription: (planId: string) => Promise<void>;
  pauseSubscription: (subscriptionId: string) => Promise<void>;
  resumeSubscription: (subscriptionId: string) => Promise<void>;
  cancelSubscription: (subscriptionId: string) => Promise<void>;
  upgradeSubscription: (subscriptionId: string, newPlanId: string) => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | null>(null);

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSubscriptions = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3001/api/subscriptions');
      setSubscriptions(response.data);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/plans');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    }
  };

  const createSubscription = async (planId: string) => {
    try {
      const response = await axios.post('http://localhost:3001/api/subscriptions', { planId });
      await fetchSubscriptions();
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to create subscription');
    }
  };

  const pauseSubscription = async (subscriptionId: string) => {
    try {
      await axios.patch(`http://localhost:3001/api/subscriptions/${subscriptionId}/pause`);
      await fetchSubscriptions();
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to pause subscription');
    }
  };

  const resumeSubscription = async (subscriptionId: string) => {
    try {
      await axios.patch(`http://localhost:3001/api/subscriptions/${subscriptionId}/resume`);
      await fetchSubscriptions();
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to resume subscription');
    }
  };

  const cancelSubscription = async (subscriptionId: string) => {
    try {
      await axios.patch(`http://localhost:3001/api/subscriptions/${subscriptionId}/cancel`);
      await fetchSubscriptions();
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to cancel subscription');
    }
  };

  const upgradeSubscription = async (subscriptionId: string, newPlanId: string) => {
    try {
      await axios.patch(`http://localhost:3001/api/subscriptions/${subscriptionId}/upgrade`, { planId: newPlanId });
      await fetchSubscriptions();
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to upgrade subscription');
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return (
    <SubscriptionContext.Provider value={{
      subscriptions,
      plans,
      loading,
      fetchSubscriptions,
      fetchPlans,
      createSubscription,
      pauseSubscription,
      resumeSubscription,
      cancelSubscription,
      upgradeSubscription
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
};