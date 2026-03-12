import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import type { Donation, FoodType } from '@/types';
import { mockDonations, getDonorStats } from '@/data/mockData';
import {
  Plus,
  Utensils,
  Clock,
  MapPin,
  CheckCircle2,
  Package,
  TrendingUp,
  Calendar,
  Camera,
  Leaf,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { LiveMap } from '@/components/ui/custom/LiveMap';

const foodTypes: { value: FoodType; label: string }[] = [
  { value: 'prepared_meals', label: 'Prepared Meals' },
  { value: 'produce', label: 'Fresh Produce' },
  { value: 'bakery', label: 'Bakery Items' },
  { value: 'dairy', label: 'Dairy Products' },
  { value: 'canned', label: 'Canned Goods' },
  { value: 'frozen', label: 'Frozen Food' },
  { value: 'beverages', label: 'Beverages' },
];

const dietaryOptions = [
  'vegetarian',
  'vegan',
  'halal',
  'kosher',
  'gluten-free',
  'dairy-free',
  'nut-free',
  'organic',
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'available':
      return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Available</Badge>;
    case 'claimed':
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Claimed</Badge>;
    case 'picked_up':
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Picked Up</Badge>;
    case 'delivered':
      return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Delivered</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
};

export const DonorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState<Donation[]>(mockDonations.filter(d => d.donorId === user?.id));
  const [showPostForm, setShowPostForm] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  
  const stats = getDonorStats(user?.id || '1');

  const [formData, setFormData] = useState({
    foodName: '',
    foodType: '' as FoodType,
    description: '',
    quantity: '',
    quantityUnit: 'servings',
    expiryTime: '',
    pickupLocation: '',
    pickupAddress: '',
  });

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newDonation: Donation = {
      id: `d${Date.now()}`,
      donorId: user?.id || '1',
      donorName: user?.name || 'Unknown',
      donorAvatar: user?.avatar,
      foodType: formData.foodType,
      foodName: formData.foodName,
      description: formData.description,
      quantity: parseInt(formData.quantity),
      quantityUnit: formData.quantityUnit,
      expiryTime: new Date(formData.expiryTime),
      pickupLocation: formData.pickupLocation,
      pickupAddress: formData.pickupAddress,
      pickupLatitude: 40.7128,
      pickupLongitude: -74.0060,
      status: 'available',
      dietaryTags: selectedTags,
      createdAt: new Date(),
    };

    setDonations(prev => [newDonation, ...prev]);
    setShowPostForm(false);
    setFormData({
      foodName: '',
      foodType: '' as FoodType,
      description: '',
      quantity: '',
      quantityUnit: 'servings',
      expiryTime: '',
      pickupLocation: '',
      pickupAddress: '',
    });
    setSelectedTags([]);
  };

  const formatTimeLeft = (expiryTime: Date) => {
    const now = new Date();
    const diff = expiryTime.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return '< 1 hour';
    if (hours < 24) return `${hours} hours`;
    return `${Math.floor(hours / 24)} days`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Donor Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
            </div>
            <Button
              onClick={() => setShowPostForm(true)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-6"
            >
              <Plus className="w-5 h-5 mr-2" />
              Post Donation
            </Button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                Total
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalDonated}</p>
            <p className="text-sm text-gray-500">Items donated</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                Active
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.activeDonations}</p>
            <p className="text-sm text-gray-500">Available donations</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                Pending
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.claimedDonations}</p>
            <p className="text-sm text-gray-500">Claimed & pending</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-lime-100 rounded-xl flex items-center justify-center">
                <Leaf className="w-5 h-5 text-lime-600" />
              </div>
              <span className="text-xs font-medium text-lime-600 bg-lime-50 px-2 py-1 rounded-full">
                Impact
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalMeals}</p>
            <p className="text-sm text-gray-500">Meals provided</p>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Donations List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-14 bg-emerald-500 flex items-center justify-between px-6">
                <h2 className="font-semibold text-white flex items-center gap-2">
                  <Utensils className="w-5 h-5" />
                  Active Donations
                </h2>
                <span className="text-emerald-100 text-sm">{donations.length} total</span>
              </div>
              
              <div className="divide-y divide-gray-100">
                {donations.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Package className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 mb-4">No donations yet</p>
                    <Button
                      onClick={() => setShowPostForm(true)}
                      variant="outline"
                      className="rounded-full"
                    >
                      Create your first donation
                    </Button>
                  </div>
                ) : (
                  donations.map((donation, index) => (
                    <motion.div
                      key={donation.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-6 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                          {donation.imageUrl ? (
                            <img src={donation.imageUrl} alt={donation.foodName} className="w-full h-full object-cover" />
                          ) : (
                            <Utensils className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-semibold text-gray-900">{donation.foodName}</h3>
                              <p className="text-sm text-gray-500 mt-1 line-clamp-1">{donation.description}</p>
                            </div>
                            {getStatusBadge(donation.status)}
                          </div>
                          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                            <span className="flex items-center gap-1 text-gray-600">
                              <Package className="w-4 h-4" />
                              {donation.quantity} {donation.quantityUnit}
                            </span>
                            <span className="flex items-center gap-1 text-gray-600">
                              <Clock className="w-4 h-4" />
                              Expires in {formatTimeLeft(donation.expiryTime)}
                            </span>
                            {donation.claimedByName && (
                              <span className="flex items-center gap-1 text-blue-600">
                                <CheckCircle2 className="w-4 h-4" />
                                Claimed by {donation.claimedByName}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {donation.dietaryTags.map(tag => (
                              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Quick Actions */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowPostForm(true)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  <span className="font-medium">Post new donation</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">Schedule recurring</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-medium">View impact report</span>
                </button>
              </div>
            </div>

            {/* Map Preview */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-12 bg-gray-100 flex items-center px-4">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Nearby Activity
                </h3>
              </div>
              <LiveMap height="200px" showMarkers={true} interactive={false} />
            </div>

            {/* Tips */}
            <div className="bg-lime-50 rounded-3xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-lime-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-lime-600" />
                </div>
                <div>
                  <h4 className="font-medium text-lime-900 text-sm">Pro Tip</h4>
                  <p className="text-lime-700 text-sm mt-1">
                    Post donations at least 4 hours before expiry for best pickup rates.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Post Donation Dialog */}
      <Dialog open={showPostForm} onOpenChange={setShowPostForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Post New Donation</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label htmlFor="foodName">Food Item Name</Label>
                <Input
                  id="foodName"
                  name="foodName"
                  value={formData.foodName}
                  onChange={handleInputChange}
                  placeholder="e.g., Fresh Pasta & Salads"
                  className="mt-1.5 h-12 rounded-xl"
                  required
                />
              </div>

              <div>
                <Label htmlFor="foodType">Food Type</Label>
                <Select
                  value={formData.foodType}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, foodType: value as FoodType }))}
                >
                  <SelectTrigger className="mt-1.5 h-12 rounded-xl">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {foodTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    name="quantity"
                    type="number"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    placeholder="20"
                    className="mt-1.5 h-12 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="quantityUnit">Unit</Label>
                  <Select
                    value={formData.quantityUnit}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, quantityUnit: value }))}
                  >
                    <SelectTrigger className="mt-1.5 h-12 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="servings">Servings</SelectItem>
                      <SelectItem value="items">Items</SelectItem>
                      <SelectItem value="lbs">Lbs</SelectItem>
                      <SelectItem value="kg">Kg</SelectItem>
                      <SelectItem value="boxes">Boxes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the food items, condition, and any special notes..."
                  className="mt-1.5 rounded-xl min-h-[100px]"
                  required
                />
              </div>

              <div>
                <Label htmlFor="expiryTime">Expiry Time</Label>
                <Input
                  id="expiryTime"
                  name="expiryTime"
                  type="datetime-local"
                  value={formData.expiryTime}
                  onChange={handleInputChange}
                  className="mt-1.5 h-12 rounded-xl"
                  required
                />
              </div>

              <div>
                <Label htmlFor="pickupLocation">Pickup Location Name</Label>
                <Input
                  id="pickupLocation"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleInputChange}
                  placeholder="e.g., Main Kitchen"
                  className="mt-1.5 h-12 rounded-xl"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="pickupAddress">Pickup Address</Label>
                <Input
                  id="pickupAddress"
                  name="pickupAddress"
                  value={formData.pickupAddress}
                  onChange={handleInputChange}
                  placeholder="Full address for pickup"
                  className="mt-1.5 h-12 rounded-xl"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <Label>Dietary Tags</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {dietaryOptions.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                        selectedTags.includes(tag)
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2">
                <Label>Photo (Optional)</Label>
                <div className="mt-2 border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-emerald-300 transition-colors cursor-pointer">
                  <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPostForm(false)}
                className="flex-1 h-12 rounded-xl"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl"
              >
                Post Donation
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};