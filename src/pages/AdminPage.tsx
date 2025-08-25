import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Package, 
  Settings,
  Plus,
  Edit,
  Trash2,
  Shield,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';

interface AdminStats {
  totalUsers: number;
  totalPlans: number;
  totalRevenue: number;
  activeSubscriptions: number;
}

interface Plan {
  _id: string;
  name: string;
  description: string;
  price: number;
  interval: string;
  features: string[];
  isActive: boolean;
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  subscriptions: number;
  createdAt: string;
}

const AdminPage: React.FC = () => {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalPlans: 0,
    totalRevenue: 0,
    activeSubscriptions: 0
  });
  const [plans, setPlans] = useState<Plan[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, plansRes, usersRes] = await Promise.all([
        axios.get('http://localhost:3001/api/admin/stats'),
        axios.get('http://localhost:3001/api/admin/plans'),
        axios.get('http://localhost:3001/api/admin/users')
      ]);

      setStats(statsRes.data);
      setPlans(plansRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const togglePlanStatus = async (planId: string) => {
    try {
      await axios.patch(`http://localhost:3001/api/admin/plans/${planId}/toggle`);
      await fetchAdminData();
      toast.success('Plan status updated');
    } catch (error) {
      toast.error('Failed to update plan status');
    }
  };

  const deletePlan = async (planId: string) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await axios.delete(`http://localhost:3001/api/admin/plans/${planId}`);
        await fetchAdminData();
        toast.success('Plan deleted successfully');
      } catch (error) {
        toast.error('Failed to delete plan');
      }
    }
  };

  const updateUserRole = async (userId: string, newRole: string) => {
    try {
      await axios.patch(`http://localhost:3001/api/admin/users/${userId}/role`, { role: newRole });
      await fetchAdminData();
      toast.success('User role updated');
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-dark flex items-center justify-center">
        <div className="animate-pulse text-white text-xl">Loading admin panel...</div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500 bg-opacity-20'
    },
    {
      title: 'Active Plans',
      value: stats.totalPlans,
      icon: Package,
      color: 'text-netflix-red',
      bgColor: 'bg-netflix-red bg-opacity-20'
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-500 bg-opacity-20'
    },
    {
      title: 'Active Subscriptions',
      value: stats.activeSubscriptions,
      icon: Shield,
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
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-netflix-red p-2 rounded-full">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <p className="text-netflix-lightgray text-lg">
            Manage users, plans, and monitor system performance.
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'plans', label: 'Manage Plans' },
            { id: 'users', label: 'Manage Users' }
          ].map((tab) => (
            <Button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              variant={activeTab === tab.id ? 'primary' : 'secondary'}
              size="sm"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statCards.map((stat, index) => {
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

            {/* System Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card>
                <h2 className="text-xl font-bold text-white mb-6">System Status</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="bg-green-500 bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Shield className="h-8 w-8 text-green-500" />
                    </div>
                    <h3 className="font-semibold text-white">System Health</h3>
                    <p className="text-sm text-green-500">All systems operational</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-500 bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <TrendingUp className="h-8 w-8 text-blue-500" />
                    </div>
                    <h3 className="font-semibold text-white">Performance</h3>
                    <p className="text-sm text-blue-500">Excellent</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-yellow-500 bg-opacity-20 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <AlertCircle className="h-8 w-8 text-yellow-500" />
                    </div>
                    <h3 className="font-semibold text-white">Alerts</h3>
                    <p className="text-sm text-yellow-500">2 pending reviews</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        )}

        {/* Plans Management Tab */}
        {activeTab === 'plans' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Manage Subscription Plans</h2>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Plan
                </Button>
              </div>

              <div className="space-y-4">
                {plans.map((plan) => (
                  <div
                    key={plan._id}
                    className="p-4 bg-netflix-darker rounded-lg border border-netflix-gray"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            plan.isActive 
                              ? 'bg-green-500 bg-opacity-20 text-green-500' 
                              : 'bg-red-500 bg-opacity-20 text-red-500'
                          }`}>
                            {plan.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <p className="text-netflix-lightgray mb-2">{plan.description}</p>
                        <p className="text-white font-medium">
                          ${plan.price}/{plan.interval}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="secondary" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={() => togglePlanStatus(plan._id)}
                          variant={plan.isActive ? 'danger' : 'primary'}
                          size="sm"
                        >
                          {plan.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          onClick={() => deletePlan(plan._id)}
                          variant="danger"
                          size="sm"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Users Management Tab */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <h2 className="text-xl font-bold text-white mb-6">Manage Users</h2>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-netflix-gray">
                      <th className="text-left py-3 px-4 text-netflix-lightgray font-medium">User</th>
                      <th className="text-left py-3 px-4 text-netflix-lightgray font-medium">Email</th>
                      <th className="text-left py-3 px-4 text-netflix-lightgray font-medium">Role</th>
                      <th className="text-left py-3 px-4 text-netflix-lightgray font-medium">Subscriptions</th>
                      <th className="text-left py-3 px-4 text-netflix-lightgray font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-b border-netflix-gray border-opacity-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="bg-netflix-red bg-opacity-20 p-2 rounded-full">
                              <Users className="h-4 w-4 text-netflix-red" />
                            </div>
                            <span className="text-white font-medium">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-netflix-lightgray">{user.email}</td>
                        <td className="py-3 px-4">
                          <select
                            value={user.role}
                            onChange={(e) => updateUserRole(user._id, e.target.value)}
                            className="bg-netflix-darker text-white border border-netflix-gray rounded px-2 py-1 text-sm"
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-netflix-lightgray">{user.subscriptions}</td>
                        <td className="py-3 px-4">
                          <div className="flex space-x-2">
                            <Button variant="secondary" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button variant="danger" size="sm">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;