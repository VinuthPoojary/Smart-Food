import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  Leaf,
  Heart,
  Utensils,
  Truck,
  Download,
  Share2,
  Star,
  TrendingUp,
  CheckCircle2,
  Clock,
  Edit3,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockCertificate, getDonorStats, mockClaims, mockDeliveryTasks } from '@/data/mockData';

const roleBadges = {
  donor: { label: 'Food Donor', icon: Utensils, color: 'bg-emerald-100 text-emerald-700' },
  ngo: { label: 'NGO Partner', icon: Heart, color: 'bg-blue-100 text-blue-700' },
  volunteer: { label: 'Volunteer Driver', icon: Truck, color: 'bg-teal-100 text-teal-700' },
  guest: { label: 'Guest', icon: User, color: 'bg-gray-100 text-gray-700' },
  admin: { label: 'Admin', icon: Star, color: 'bg-purple-100 text-purple-700' },
};

export const ProfilePage: React.FC = () => {
  const { user, logout, role } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'certificate'>('overview');


  const RoleIcon = roleBadges[role].icon;
  const stats = role === 'donor' ? getDonorStats(user?.id || '1') : null;
  const userClaims = mockClaims.filter(c => c.ngoId === user?.id);
  const userDeliveries = mockDeliveryTasks.filter(t => t.volunteerId === user?.id && t.status === 'delivered');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getActivityHistory = () => {
    if (role === 'donor') {
      return [
        { id: '1', type: 'donation', title: 'Donated Rice Bowls', date: '2024-03-10', quantity: 30 },
        { id: '2', type: 'donation', title: 'Donated Fresh Bread', date: '2024-03-08', quantity: 15 },
        { id: '3', type: 'donation', title: 'Donated Vegetables', date: '2024-03-05', quantity: 25 },
      ];
    } else if (role === 'ngo') {
      return userClaims.map(c => ({
        id: c.id,
        type: 'claim',
        title: `Claimed ${c.donation.foodName}`,
        date: c.claimedAt.toISOString().split('T')[0],
        quantity: c.donation.quantity,
      }));
    } else if (role === 'volunteer') {
      return userDeliveries.map(d => ({
        id: d.id,
        type: 'delivery',
        title: `Delivered ${d.donation.foodName}`,
        date: d.deliveredAt?.toISOString().split('T')[0],
        quantity: d.donation.quantity,
      }));
    }
    return [];
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6"
        >
          <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
          <div className="px-6 pb-6">
            <div className="relative flex flex-col sm:flex-row items-start sm:items-end -mt-12 mb-4 gap-4">
              <div className="w-24 h-24 bg-white rounded-2xl p-1 shadow-lg">
                <img
                  src={user?.avatar || 'https://via.placeholder.com/96'}
                  alt={user?.name}
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
                <p className="text-gray-500">{user?.email}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-full">
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="rounded-full text-red-600" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge className={`${roleBadges[role].color} px-3 py-1`}>
                <RoleIcon className="w-3 h-3 mr-1" />
                {roleBadges[role].label}
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Calendar className="w-3 h-3 mr-1" />
                Joined {user?.joinedAt.toLocaleDateString()}
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
        >
          {['overview', 'history', 'certificate'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Personal Info */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="font-medium text-gray-900">{user?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="font-medium text-gray-900">{user?.phone || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Address</p>
                      <p className="font-medium text-gray-900">{user?.address || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Organization</p>
                      <p className="font-medium text-gray-900">{user?.organization || 'Individual'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Role-specific Stats */}
              {role === 'donor' && stats && (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">Donation Impact</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-emerald-50 rounded-2xl">
                      <p className="text-3xl font-bold text-emerald-600">{stats.totalDonated}</p>
                      <p className="text-sm text-emerald-700">Items Donated</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-2xl">
                      <p className="text-3xl font-bold text-blue-600">{stats.totalMeals}</p>
                      <p className="text-sm text-blue-700">Meals Provided</p>
                    </div>
                    <div className="text-center p-4 bg-lime-50 rounded-2xl">
                      <p className="text-3xl font-bold text-lime-600">{stats.deliveredDonations * 15}</p>
                      <p className="text-sm text-lime-700">CO₂ Saved (kg)</p>
                    </div>
                  </div>
                </div>
              )}

              {role === 'ngo' && (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">Organization Impact</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-2xl">
                      <p className="text-3xl font-bold text-blue-600">{userClaims.length}</p>
                      <p className="text-sm text-blue-700">Claims Made</p>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-2xl">
                      <p className="text-3xl font-bold text-emerald-600">
                        {userClaims.reduce((sum, c) => sum + c.donation.quantity, 0)}
                      </p>
                      <p className="text-sm text-emerald-700">Meals Secured</p>
                    </div>
                    <div className="text-center p-4 bg-amber-50 rounded-2xl">
                      <p className="text-3xl font-bold text-amber-600">12</p>
                      <p className="text-sm text-amber-700">Families Helped</p>
                    </div>
                  </div>
                </div>
              )}

              {role === 'volunteer' && (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-4">Volunteer Impact</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-teal-50 rounded-2xl">
                      <p className="text-3xl font-bold text-teal-600">{userDeliveries.length}</p>
                      <p className="text-sm text-teal-700">Deliveries</p>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-2xl">
                      <p className="text-3xl font-bold text-emerald-600">
                        {userDeliveries.reduce((sum, d) => sum + d.donation.quantity, 0)}
                      </p>
                      <p className="text-sm text-emerald-700">Meals Delivered</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-2xl">
                      <p className="text-3xl font-bold text-blue-600">48.5</p>
                      <p className="text-sm text-blue-700">Miles Driven</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-14 bg-gray-100 flex items-center px-6">
                <h3 className="font-semibold text-gray-700">Activity History</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {getActivityHistory().length === 0 ? (
                  <div className="p-12 text-center">
                    <Clock className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No activity yet</p>
                  </div>
                ) : (
                  getActivityHistory().map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 flex items-center gap-4"
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        activity.type === 'donation' ? 'bg-emerald-100' :
                        activity.type === 'claim' ? 'bg-blue-100' : 'bg-teal-100'
                      }`}>
                        {activity.type === 'donation' ? <Utensils className="w-5 h-5 text-emerald-600" /> :
                         activity.type === 'claim' ? <Heart className="w-5 h-5 text-blue-600" /> :
                         <Truck className="w-5 h-5 text-teal-600" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{activity.title}</h4>
                        <p className="text-sm text-gray-500">{activity.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">{activity.quantity}</p>
                        <p className="text-xs text-gray-500">items</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'certificate' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900">Contribution Certificate</h3>
                    <p className="text-sm text-gray-500">Recognizing your impact on the community</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="rounded-full">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>

                {/* Certificate Preview */}
                <div className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border-4 border-amber-200">
                  {/* Decorative corners */}
                  <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-amber-400 rounded-tl-2xl"></div>
                  <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-amber-400 rounded-tr-2xl"></div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-amber-400 rounded-bl-2xl"></div>
                  <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-amber-400 rounded-br-2xl"></div>

                  <div className="text-center py-8">
                    {/* Header */}
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                        <Utensils className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xl font-bold text-gray-900">
                        SmartFood<span className="text-emerald-600">Relief</span>
                      </span>
                    </div>

                    <p className="text-amber-700 font-medium tracking-widest uppercase mb-4">
                      Certificate of Appreciation
                    </p>

                    <h2 className="text-4xl font-bold text-gray-900 mb-2">
                      {user?.name}
                    </h2>

                    <p className="text-gray-600 mb-6">
                      For outstanding contribution as a<br />
                      <span className="font-semibold text-emerald-600">
                        {roleBadges[role].label}
                      </span>
                    </p>

                    {/* Stats */}
                    <div className="flex justify-center gap-8 mb-8">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-amber-600">
                          {role === 'donor' ? stats?.totalMeals :
                           role === 'ngo' ? userClaims.reduce((sum, c) => sum + c.donation.quantity, 0) :
                           userDeliveries.reduce((sum, d) => sum + d.donation.quantity, 0)}
                        </p>
                        <p className="text-sm text-gray-600">Meals Impacted</p>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-bold text-emerald-600">
                          {role === 'donor' ? (stats?.deliveredDonations || 0) * 15 :
                           role === 'ngo' ? userClaims.length * 8 :
                           userDeliveries.length * 12}
                        </p>
                        <p className="text-sm text-gray-600">kg CO₂ Saved</p>
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-full mb-6">
                      <Award className="w-5 h-5" />
                      <span className="font-semibold">Outstanding Contributor</span>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-end pt-6 border-t border-amber-200">
                      <div className="text-left">
                        <p className="text-xs text-gray-500">Issued on</p>
                        <p className="font-medium text-gray-700">{new Date().toLocaleDateString()}</p>
                      </div>
                      <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-2">
                          <div className="w-full h-full bg-emerald-100 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                          </div>
                        </div>
                        <p className="text-xs text-gray-500">Verified</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Certificate ID</p>
                        <p className="font-medium text-gray-700">SFR-{mockCertificate.id}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Achievement Badges */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">Achievement Badges</h3>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
                  {[
                    { icon: Heart, label: 'First Donation', color: 'bg-pink-100 text-pink-600', earned: true },
                    { icon: Leaf, label: 'Eco Warrior', color: 'bg-green-100 text-green-600', earned: true },
                    { icon: Star, label: 'Top Contributor', color: 'bg-amber-100 text-amber-600', earned: true },
                    { icon: TrendingUp, label: 'Rising Star', color: 'bg-blue-100 text-blue-600', earned: false },
                    { icon: Award, label: 'Champion', color: 'bg-purple-100 text-purple-600', earned: false },
                    { icon: CheckCircle2, label: '100 Deliveries', color: 'bg-emerald-100 text-emerald-600', earned: false },
                  ].map((badge, index) => (
                    <div
                      key={index}
                      className={`text-center p-4 rounded-2xl ${
                        badge.earned ? badge.color : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <badge.icon className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-xs font-medium">{badge.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
