import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Download, 
  Calendar, 
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Gift
} from 'lucide-react';
import { format } from 'date-fns';
import axios from 'axios';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

interface Invoice {
  _id: string;
  subscriptionId: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  createdAt: string;
  dueDate: string;
  invoiceNumber: string;
}

interface PaymentMethod {
  _id: string;
  type: 'card' | 'paypal';
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

const BillingPage: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBillingData();
  }, []);

  const fetchBillingData = async () => {
    try {
      const [invoicesResponse, paymentMethodsResponse] = await Promise.all([
        axios.get('http://localhost:3001/api/billing/invoices'),
        axios.get('http://localhost:3001/api/billing/payment-methods')
      ]);
      
      setInvoices(invoicesResponse.data);
      setPaymentMethods(paymentMethodsResponse.data);
    } catch (error) {
      console.error('Error fetching billing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-500 bg-green-500 bg-opacity-20';
      case 'pending': return 'text-yellow-500 bg-yellow-500 bg-opacity-20';
      case 'failed': return 'text-red-500 bg-red-500 bg-opacity-20';
      default: return 'text-white bg-netflix-gray';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return CheckCircle;
      case 'pending': return Clock;
      case 'failed': return XCircle;
      default: return FileText;
    }
  };

  const downloadInvoice = async (invoiceId: string) => {
    try {
      const response = await axios.get(`http://localhost:3001/api/billing/invoices/${invoiceId}/download`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${invoiceId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading invoice:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center">
        <div className="animate-pulse text-white text-xl">Loading billing information...</div>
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
          <h1 className="text-4xl font-bold text-white mb-2">Billing & Payments</h1>
          <p className="text-netflix-lightgray text-lg">
            Manage your payment methods, view invoices, and track billing history.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Methods */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Payment Methods</h2>
                <Button size="sm" variant="secondary">
                  Add New
                </Button>
              </div>

              {paymentMethods.length === 0 ? (
                <div className="text-center py-8">
                  <CreditCard className="h-12 w-12 text-netflix-lightgray mx-auto mb-4" />
                  <p className="text-netflix-lightgray mb-4">No payment methods added</p>
                  <Button size="sm">Add Payment Method</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div
                      key={method._id}
                      className="p-4 bg-netflix-darker rounded-lg border border-netflix-gray"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="h-5 w-5 text-netflix-red" />
                          <span className="text-white font-medium">
                            **** **** **** {method.last4}
                          </span>
                        </div>
                        {method.isDefault && (
                          <span className="text-xs bg-netflix-red text-white px-2 py-1 rounded">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm text-netflix-lightgray">
                        <span>{method.brand.toUpperCase()}</span>
                        <span>{method.expiryMonth}/{method.expiryYear}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Gift Subscription */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6"
            >
              <Card>
                <div className="text-center py-6">
                  <div className="bg-gradient-to-r from-netflix-red to-red-700 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Gift className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Give the Gift of SubsFlix</h3>
                  <p className="text-netflix-lightgray text-sm mb-4">
                    Share the subscription experience with friends and family
                  </p>
                  <Button size="sm">Purchase Gift</Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Invoices */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Recent Invoices</h2>
                <Button size="sm" variant="secondary">
                  View All
                </Button>
              </div>

              {invoices.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-netflix-lightgray mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">No invoices yet</h3>
                  <p className="text-netflix-lightgray">
                    Your invoices will appear here once you have active subscriptions.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {invoices.slice(0, 6).map((invoice) => {
                    const StatusIcon = getStatusIcon(invoice.status);
                    return (
                      <motion.div
                        key={invoice._id}
                        whileHover={{ scale: 1.01 }}
                        className="p-4 bg-netflix-darker rounded-lg border border-netflix-gray"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="bg-netflix-red bg-opacity-20 p-2 rounded-full">
                              <FileText className="h-5 w-5 text-netflix-red" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white">
                                Invoice #{invoice.invoiceNumber}
                              </h4>
                              <div className="flex items-center space-x-4 text-sm text-netflix-lightgray mt-1">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="h-4 w-4" />
                                  <span>{format(new Date(invoice.createdAt), 'MMM dd, yyyy')}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <DollarSign className="h-4 w-4" />
                                  <span>${invoice.amount.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${getStatusColor(invoice.status)}`}>
                              <StatusIcon className="h-3 w-3" />
                              <span className="text-xs font-medium capitalize">
                                {invoice.status}
                              </span>
                            </div>
                            <Button
                              onClick={() => downloadInvoice(invoice._id)}
                              size="sm"
                              variant="secondary"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </Card>
          </motion.div>
        </div>

        {/* Billing Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <Card>
            <h2 className="text-xl font-bold text-white mb-6">Billing Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-green-500 bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <DollarSign className="h-8 w-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  ${invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0).toFixed(2)}
                </h3>
                <p className="text-netflix-lightgray">Total Paid</p>
              </div>
              
              <div className="text-center">
                <div className="bg-yellow-500 bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-yellow-500" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {invoices.filter(i => i.status === 'pending').length}
                </h3>
                <p className="text-netflix-lightgray">Pending</p>
              </div>
              
              <div className="text-center">
                <div className="bg-netflix-red bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <FileText className="h-8 w-8 text-netflix-red" />
                </div>
                <h3 className="text-2xl font-bold text-white">{invoices.length}</h3>
                <p className="text-netflix-lightgray">Total Invoices</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default BillingPage;