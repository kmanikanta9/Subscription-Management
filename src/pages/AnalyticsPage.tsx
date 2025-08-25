import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  BarChart3
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import axios from 'axios';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

interface AnalyticsData {
  revenue: { month: string; amount: number }[];
  subscriptions: { month: string; count: number }[];
  churn: { month: string; rate: number }[];
  planDistribution: { name: string; value: number; color: string }[];
  metrics: {
    totalRevenue: number;
    activeSubscriptions: number;
    totalCustomers: number;
    churnRate: number;
    revenueGrowth: number;
    subscriptionGrowth: number;
  };
}

const AnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('6m');

  useEffect(() => {
    fetchAnalytics();
  }, [timeframe]);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/analytics?timeframe=${timeframe}`);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center">
        <div className="animate-pulse text-white text-xl">Loading analytics...</div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-16 w-16 text-netflix-lightgray mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">No Data Available</h2>
          <p className="text-netflix-lightgray">Analytics data will appear here once you have active subscriptions.</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number) => `$${value.toLocaleString()}`;
  const formatPercent = (value: number) => `${value.toFixed(1)}%`;

  return (
    <div className="min-h-screen bg-netflix-dark py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
            <p className="text-netflix-lightgray text-lg">
              Track your subscription metrics and business performance.
            </p>
          </div>
          <div className="flex space-x-2 mt-4 md:mt-0">
            {['1m', '3m', '6m', '1y'].map((period) => (
              <Button
                key={period}
                onClick={() => setTimeframe(period)}
                variant={timeframe === period ? 'primary' : 'secondary'}
                size="sm"
              >
                {period}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: 'Total Revenue',
              value: formatCurrency(analytics.metrics.totalRevenue),
              change: analytics.metrics.revenueGrowth,
              icon: DollarSign,
              color: 'text-green-500',
              bgColor: 'bg-green-500 bg-opacity-20'
            },
            {
              title: 'Active Subscriptions',
              value: analytics.metrics.activeSubscriptions.toLocaleString(),
              change: analytics.metrics.subscriptionGrowth,
              icon: Package,
              color: 'text-netflix-red',
              bgColor: 'bg-netflix-red bg-opacity-20'
            },
            {
              title: 'Total Customers',
              value: analytics.metrics.totalCustomers.toLocaleString(),
              change: 12.3,
              icon: Users,
              color: 'text-blue-500',
              bgColor: 'bg-blue-500 bg-opacity-20'
            },
            {
              title: 'Churn Rate',
              value: formatPercent(analytics.metrics.churnRate),
              change: -2.1,
              icon: TrendingUp,
              color: 'text-yellow-500',
              bgColor: 'bg-yellow-500 bg-opacity-20'
            }
          ].map((metric, index) => {
            const Icon = metric.icon;
            const isPositive = metric.change > 0;
            const changeColor = metric.title === 'Churn Rate' ? 
              (isPositive ? 'text-red-500' : 'text-green-500') :
              (isPositive ? 'text-green-500' : 'text-red-500');
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hoverable>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-netflix-lightgray text-sm font-medium mb-1">
                        {metric.title}
                      </p>
                      <p className="text-2xl font-bold text-white mb-2">
                        {metric.value}
                      </p>
                      <div className="flex items-center space-x-1">
                        {isPositive ? (
                          <ArrowUpRight className={`h-4 w-4 ${changeColor}`} />
                        ) : (
                          <ArrowDownRight className={`h-4 w-4 ${changeColor}`} />
                        )}
                        <span className={`text-sm font-medium ${changeColor}`}>
                          {Math.abs(metric.change)}%
                        </span>
                        <span className="text-netflix-lightgray text-sm">vs last period</span>
                      </div>
                    </div>
                    <div className={`${metric.bgColor} p-3 rounded-full flex-shrink-0`}>
                      <Icon className={`h-6 w-6 ${metric.color}`} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Revenue Trend</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.revenue}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E50914" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#E50914" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis 
                      dataKey="month" 
                      stroke="#B3B3B3"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#B3B3B3"
                      fontSize={12}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#333',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                      labelStyle={{ color: '#B3B3B3' }}
                      formatter={(value: any) => [formatCurrency(value), 'Revenue']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#E50914"
                      strokeWidth={2}
                      fill="url(#revenueGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          {/* Subscriptions Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Subscription Growth</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.subscriptions}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis 
                      dataKey="month" 
                      stroke="#B3B3B3"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#B3B3B3"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#333',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                      labelStyle={{ color: '#B3B3B3' }}
                      formatter={(value: any) => [value.toLocaleString(), 'Subscriptions']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="count" 
                      stroke="#00D4AA"
                      strokeWidth={3}
                      dot={{ fill: '#00D4AA', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: '#00D4AA' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Plan Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-1"
          >
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Plan Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.planDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {analytics.planDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#333',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {analytics.planDistribution.map((plan, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: plan.color }}
                      />
                      <span className="text-sm text-netflix-lightgray">{plan.name}</span>
                    </div>
                    <span className="text-sm text-white font-medium">{plan.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Churn Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="lg:col-span-2"
          >
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Churn Rate Analysis</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.churn}>
                    <defs>
                      <linearGradient id="churnGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFC107" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#FFC107" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis 
                      dataKey="month" 
                      stroke="#B3B3B3"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="#B3B3B3"
                      fontSize={12}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#333',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                      labelStyle={{ color: '#B3B3B3' }}
                      formatter={(value: any) => [formatPercent(value), 'Churn Rate']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="rate" 
                      stroke="#FFC107"
                      strokeWidth={2}
                      fill="url(#churnGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;