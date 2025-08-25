import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Calendar,
  PlayCircle,
  PauseCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { format } from 'date-fns';
import axios from 'axios';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { subscriptions, fetchSubscriptions } = useSubscription();
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeSubscriptions: 0,
    totalCustomers: 0,
    churnRate: 0
  });

  useEffect(() => {
    fetchSubscriptions();
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/analytics/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-500';
      case 'paused': return 'text-yellow-500';
      case 'cancelled': return 'text-red-500';
      case 'expired': return 'text-gray-500';
      default: return 'text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return PlayCircle;
      case 'paused': return PauseCircle;
      case 'cancelled': return XCircle;
      case 'expired': return AlertCircle;
      default: return PlayCircle;
    }
  };

  const dashboardStats = [
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-green-500',
      bgColor: 'bg-green-500 bg-opacity-20'
    },
    {
      title: 'Active Subscriptions',
      value: stats.activeSubscriptions,
      icon: Package,
      color: 'text-netflix-red',
      bgColor: 'bg-netflix-red bg-opacity-20'
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500 bg-opacity-20'
    },
    {
      title: 'Churn Rate',
      value: `${stats.churnRate}%`,
      icon: TrendingUp,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500 bg-opacity-20'
    }
  ];

  return (
    <div className="min-h-screen bg-netflix-dark py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-netflix-lightgray text-lg">
            Here's what's happening with your subscriptions today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hoverable>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-netflix-lightgray text-sm font-medium">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-white mt-1">
                        {stat.value}
                      </p>
                    </div>
                    <div className={`${stat.bgColor} p-3 rounded-full`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Subscriptions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-8"
        >
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Your Subscriptions</h2>
              <Button
                onClick={() => window.location.href = '/subscriptions'}
                variant="secondary"
                size="sm"
              >
                View All
              </Button>
            </div>

            {subscriptions.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-netflix-lightgray mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  No subscriptions yet
                </h3>
                <p className="text-netflix-lightgray mb-6">
                  Start by choosing a subscription plan that fits your needs.
                </p>
                <Button onClick={() => window.location.href = '/plans'}>
                  Browse Plans
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {subscriptions.slice(0, 3).map((subscription) => {
                  const StatusIcon = getStatusIcon(subscription.status);
                  return (
                    <motion.div
                      key={subscription._id}
                      whileHover={{ scale: 1.01 }}
                      className="bg-netflix-darker p-4 rounded-lg border border-netflix-gray"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="bg-netflix-red bg-opacity-20 p-2 rounded-full">
                            <StatusIcon className={`h-5 w-5 ${getStatusColor(subscription.status)}`} />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white">
                              {subscription.plan.name}
                            </h3>
                            <p className="text-netflix-lightgray">
                              {subscription.plan.description}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-white">
                            ${subscription.plan.price}/{subscription.plan.interval}
                          </p>
                          <p className="text-sm text-netflix-lightgray">
                            Next billing: {format(new Date(subscription.nextBillingDate), 'MMM dd, yyyy')}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card>
            <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                onClick={() => window.location.href = '/plans'}
                className="w-full justify-center"
                size="lg"
              >
                Browse Plans
              </Button>
              <Button
                onClick={() => window.location.href = '/billing'}
                variant="secondary"
                className="w-full justify-center"
                size="lg"
              >
                View Billing
              </Button>
              <Button
                onClick={() => window.location.href = '/analytics'}
                variant="secondary"
                className="w-full justify-center"
                size="lg"
              >
                View Analytics
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;