import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package,
  PlayCircle,
  PauseCircle,
  XCircle,
  AlertCircle,
  Calendar,
  DollarSign,
  ArrowUpCircle,
  Gift
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useSubscription } from '../contexts/SubscriptionContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { format } from 'date-fns';

const SubscriptionsPage: React.FC = () => {
  const { 
    subscriptions, 
    plans,
    loading, 
    fetchSubscriptions,
    pauseSubscription,
    resumeSubscription,
    cancelSubscription,
    upgradeSubscription
  } = useSubscription();

  const [selectedSubscription, setSelectedSubscription] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handlePause = async (subscriptionId: string) => {
    try {
      await pauseSubscription(subscriptionId);
      toast.success('Subscription paused successfully');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleResume = async (subscriptionId: string) => {
    try {
      await resumeSubscription(subscriptionId);
      toast.success('Subscription resumed successfully');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleCancel = async (subscriptionId: string) => {
    if (window.confirm('Are you sure you want to cancel this subscription?')) {
      try {
        await cancelSubscription(subscriptionId);
        toast.success('Subscription cancelled successfully');
      } catch (error: any) {
        toast.error(error.message);
      }
    }
  };

  const handleUpgrade = async (subscriptionId: string, newPlanId: string) => {
    try {
      await upgradeSubscription(subscriptionId, newPlanId);
      toast.success('Subscription upgraded successfully');
      setShowUpgradeModal(false);
      setSelectedSubscription(null);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-500 bg-green-500 bg-opacity-20';
      case 'paused': return 'text-yellow-500 bg-yellow-500 bg-opacity-20';
      case 'cancelled': return 'text-red-500 bg-red-500 bg-opacity-20';
      case 'expired': return 'text-gray-500 bg-gray-500 bg-opacity-20';
      default: return 'text-white bg-netflix-gray';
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

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center">
        <div className="animate-pulse text-white text-xl">Loading subscriptions...</div>
      </div>
    );
  }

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
          <h1 className="text-4xl font-bold text-white mb-2">My Subscriptions</h1>
          <p className="text-netflix-lightgray text-lg">
            Manage your active subscriptions and billing information.
          </p>
        </motion.div>

        {subscriptions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <div className="text-center py-12">
                <Package className="h-24 w-24 text-netflix-lightgray mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-white mb-4">
                  No subscriptions found
                </h2>
                <p className="text-netflix-lightgray mb-8 max-w-md mx-auto">
                  You don't have any active subscriptions yet. Browse our plans to get started 
                  with your subscription journey.
                </p>
                <Button onClick={() => window.location.href = '/plans'} size="lg">
                  Browse Plans
                </Button>
              </div>
            </Card>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {subscriptions.map((subscription, index) => {
              const StatusIcon = getStatusIcon(subscription.status);
              return (
                <motion.div
                  key={subscription._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card hoverable className="h-full">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="bg-netflix-red bg-opacity-20 p-3 rounded-full">
                          <Package className="h-6 w-6 text-netflix-red" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            {subscription.plan.name}
                          </h3>
                          <p className="text-netflix-lightgray">
                            {subscription.plan.description}
                          </p>
                        </div>
                      </div>
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(subscription.status)}`}>
                        <StatusIcon className="h-4 w-4" />
                        <span className="text-sm font-medium capitalize">
                          {subscription.status}
                        </span>
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="mb-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <DollarSign className="h-5 w-5 text-green-500" />
                        <span className="text-2xl font-bold text-white">
                          ${subscription.plan.price}
                        </span>
                        <span className="text-netflix-lightgray">
                          /{subscription.plan.interval}
                        </span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-white mb-2">Features:</h4>
                      <ul className="space-y-1">
                        {subscription.plan.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="text-sm text-netflix-lightgray flex items-center">
                            <span className="w-1 h-1 bg-netflix-red rounded-full mr-2"></span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-netflix-darker rounded-lg">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Calendar className="h-4 w-4 text-netflix-lightgray" />
                          <span className="text-xs text-netflix-lightgray">Start Date</span>
                        </div>
                        <p className="text-sm font-medium text-white">
                          {format(new Date(subscription.startDate), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <Calendar className="h-4 w-4 text-netflix-lightgray" />
                          <span className="text-xs text-netflix-lightgray">Next Billing</span>
                        </div>
                        <p className="text-sm font-medium text-white">
                          {format(new Date(subscription.nextBillingDate), 'MMM dd, yyyy')}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      {subscription.status === 'active' && (
                        <>
                          <Button
                            onClick={() => handlePause(subscription._id)}
                            variant="secondary"
                            size="sm"
                          >
                            <PauseCircle className="h-4 w-4 mr-1" />
                            Pause
                          </Button>
                          <Button
                            onClick={() => {
                              setSelectedSubscription(subscription._id);
                              setShowUpgradeModal(true);
                            }}
                            variant="secondary"
                            size="sm"
                          >
                            <ArrowUpCircle className="h-4 w-4 mr-1" />
                            Upgrade
                          </Button>
                        </>
                      )}
                      
                      {subscription.status === 'paused' && (
                        <Button
                          onClick={() => handleResume(subscription._id)}
                          size="sm"
                        >
                          <PlayCircle className="h-4 w-4 mr-1" />
                          Resume
                        </Button>
                      )}

                      {(subscription.status === 'active' || subscription.status === 'paused') && (
                        <Button
                          onClick={() => handleCancel(subscription._id)}
                          variant="danger"
                          size="sm"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                      )}

                      <Button
                        onClick={() => window.location.href = '/billing'}
                        variant="secondary"
                        size="sm"
                      >
                        <Gift className="h-4 w-4 mr-1" />
                        Gift This
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Upgrade Modal */}
        {showUpgradeModal && selectedSubscription && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-netflix-gray rounded-lg p-6 max-w-md w-full max-h-96 overflow-y-auto"
            >
              <h3 className="text-xl font-bold text-white mb-4">Upgrade Subscription</h3>
              <p className="text-netflix-lightgray mb-6">
                Choose a new plan to upgrade your subscription:
              </p>
              
              <div className="space-y-3 mb-6">
                {plans.filter(plan => plan.isActive).map((plan) => (
                  <div
                    key={plan._id}
                    className="p-3 bg-netflix-darker rounded-lg cursor-pointer hover:bg-opacity-80 transition-all"
                    onClick={() => handleUpgrade(selectedSubscription, plan._id)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-white">{plan.name}</h4>
                        <p className="text-sm text-netflix-lightgray">{plan.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white">${plan.price}</p>
                        <p className="text-xs text-netflix-lightgray">/{plan.interval}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => {
                    setShowUpgradeModal(false);
                    setSelectedSubscription(null);
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionsPage;