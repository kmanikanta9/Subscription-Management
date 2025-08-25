import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { toast } from 'react-toastify';
import { useSubscription } from '../contexts/SubscriptionContext';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

const PlansPage: React.FC = () => {
  const { plans, fetchPlans, createSubscription } = useSubscription();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId: string) => {
    setLoading(true);
    try {
      await createSubscription(planId);
      toast.success('Subscription created successfully!');
      window.location.href = '/subscriptions';
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getPlanIcon = (planName: string) => {
    const name = planName.toLowerCase();
    if (name.includes('premium') || name.includes('pro')) return Crown;
    if (name.includes('plus') || name.includes('advanced')) return Zap;
    return Star;
  };

  const getPlanColor = (index: number) => {
    const colors = ['text-blue-500', 'text-netflix-red', 'text-yellow-500', 'text-purple-500'];
    return colors[index % colors.length];
  };

  const getPlanBgColor = (index: number) => {
    const colors = ['bg-blue-500', 'bg-netflix-red', 'bg-yellow-500', 'bg-purple-500'];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen bg-netflix-dark py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your <span className="text-netflix-red">Perfect Plan</span>
          </h1>
          <p className="text-xl text-netflix-lightgray max-w-3xl mx-auto">
            Flexible subscription plans designed to grow with your business. 
            All plans include our core features with premium support.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.filter(plan => plan.isActive).map((plan, index) => {
            const Icon = getPlanIcon(plan.name);
            const iconColor = getPlanColor(index);
            const bgColor = getPlanBgColor(index);
            const isPopular = index === 1; // Make the second plan popular

            return (
              <motion.div
                key={plan._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-netflix-red text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}

                <Card 
                  hoverable 
                  className={`h-full relative ${isPopular ? 'border-2 border-netflix-red' : 'border border-netflix-gray'} bg-netflix-gray`}
                >
                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <div className={`${bgColor} bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center`}>
                      <Icon className={`h-8 w-8 ${iconColor}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-netflix-lightgray">{plan.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="text-center mb-8">
                    <div className="flex items-center justify-center space-x-1">
                      <span className="text-4xl font-bold text-white">${plan.price}</span>
                      <span className="text-netflix-lightgray">/{plan.interval}</span>
                    </div>
                    {plan.interval === 'yearly' && (
                      <p className="text-sm text-green-500 mt-2">Save 20% annually!</p>
                    )}
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-white mb-4">What's included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="flex-shrink-0">
                            <Check className="h-5 w-5 text-green-500 mt-0.5" />
                          </div>
                          <span className="text-netflix-lightgray">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-auto">
                    <Button
                      onClick={() => handleSubscribe(plan._id)}
                      loading={loading}
                      className={`w-full ${isPopular ? 'bg-netflix-red hover:bg-opacity-80' : ''}`}
                      size="lg"
                    >
                      {isPopular ? 'Get Started Now' : 'Choose Plan'}
                    </Button>
                  </div>

                  {/* Additional Info */}
                  <div className="mt-4 text-center">
                    <p className="text-xs text-netflix-lightgray">
                      Cancel anytime • 30-day money-back guarantee
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Enterprise Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-r from-netflix-red to-red-700 text-white">
            <div className="text-center py-8">
              <Crown className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-3xl font-bold mb-4">Enterprise Solution</h3>
              <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
                Need a custom solution for your large-scale subscription business? 
                Our enterprise plan offers unlimited everything with dedicated support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={() => window.open('mailto:enterprise@subsflix.com')}
                >
                  Contact Sales
                </Button>
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={() => window.open('https://cal.com/subsflix')}
                >
                  Schedule Demo
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-netflix-lightgray">
              Everything you need to know about our subscription plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "Can I change plans anytime?",
                answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through Stripe."
              },
              {
                question: "Is there a free trial?",
                answer: "Yes! All new customers get a 14-day free trial with access to all features. No credit card required to start."
              },
              {
                question: "Can I cancel my subscription?",
                answer: "Absolutely. You can cancel your subscription at any time from your dashboard. Your access continues until the end of your billing period."
              }
            ].map((faq, index) => (
              <Card key={index} hoverable>
                <h4 className="text-lg font-semibold text-white mb-3">{faq.question}</h4>
                <p className="text-netflix-lightgray">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PlansPage;