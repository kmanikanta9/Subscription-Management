import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Shield, BarChart3, CreditCard, Gift, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';

const HomePage: React.FC = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: Shield,
      title: 'Secure Billing',
      description: 'Advanced encryption and PCI compliance ensure your payment data is always protected.'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track your subscription metrics, revenue, and customer insights in real-time.'
    },
    {
      icon: CreditCard,
      title: 'Payment Management',
      description: 'Support for multiple payment methods with automated billing and invoicing.'
    },
    {
      icon: Gift,
      title: 'Gift Subscriptions',
      description: 'Allow customers to purchase and send gift subscriptions to friends and family.'
    },
    {
      icon: Zap,
      title: 'Instant Notifications',
      description: 'Real-time alerts for payments, renewals, and subscription status changes.'
    },
    {
      icon: Play,
      title: 'Easy Management',
      description: 'Intuitive interface for managing all aspects of your subscription business.'
    }
  ];

  return (
    <div className="min-h-screen bg-netflix-dark">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-netflix-dark via-netflix-darker to-netflix-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex justify-center mb-8"
            >
              <div className="bg-netflix-red p-6 rounded-full">
                <Play className="h-16 w-16 text-white fill-current" />
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="text-netflix-red">SubsFlix</span>
              <br />
              <span className="text-4xl md:text-5xl">Subscription Management</span>
            </h1>
            
            <p className="text-xl text-netflix-lightgray mb-8 max-w-3xl mx-auto">
              The ultimate platform for managing subscriptions, billing, and customer relationships. 
              Built with enterprise-grade security and Netflix-level user experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <Link to="/dashboard">
                  <Button size="lg" className="w-full sm:w-auto">
                    Go to Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button size="lg" className="w-full sm:w-auto">
                      Get Started Free
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                      Sign In
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-netflix-red opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-netflix-red opacity-5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-netflix-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything you need to manage subscriptions
            </h2>
            <p className="text-xl text-netflix-lightgray max-w-2xl mx-auto">
              From automated billing to advanced analytics, SubsFlix provides all the tools 
              you need to grow your subscription business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card hoverable className="h-full">
                    <div className="text-center">
                      <div className="bg-netflix-red bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Icon className="h-8 w-8 text-netflix-red" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-netflix-lightgray">
                        {feature.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-netflix-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10K+', label: 'Active Subscriptions' },
              { number: '99.9%', label: 'Uptime' },
              { number: '$2M+', label: 'Processed Revenue' },
              { number: '500+', label: 'Happy Customers' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6"
              >
                <div className="text-4xl font-bold text-netflix-red mb-2">
                  {stat.number}
                </div>
                <div className="text-netflix-lightgray">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-netflix-red to-red-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to revolutionize your subscription business?
            </h2>
            <p className="text-xl text-white opacity-90 mb-8">
              Join thousands of businesses that trust SubsFlix for their subscription management needs.
            </p>
            {!user && (
              <Link to="/register">
                <Button variant="secondary" size="lg">
                  Start Your Free Trial
                </Button>
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;