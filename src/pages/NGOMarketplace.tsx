import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import type { Donation, Claim } from '@/types';
import { mockClaims, getAvailableDonations } from '@/data/mockData';
import {
  Search,
  MapPin,
  Clock,
  Utensils,
  Heart,
  CheckCircle2,
  Leaf,
  AlertCircle,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { LiveMap } from '@/components/ui/custom/LiveMap';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const dietaryFilters = ['All', 'vegetarian', 'vegan', 'halal', 'gluten-free', 'organic'];


export const NGOMarketplace: React.FC = () => {
  const { user } = useAuth();
  const [availableDonations, setAvailableDonations] = useState<Donation[]>(getAvailableDonations());
  const [myClaims, setMyClaims] = useState<Claim[]>(mockClaims.filter(c => c.ngoId === user?.id));
  const [selectedDietary, setSelectedDietary] = useState('All');
  const [selectedFoodType, setSelectedFoodType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);
  const [showClaimDialog, setShowClaimDialog] = useState(false);
  const [activeTab, setActiveTab] = useState<'marketplace' | 'myclaims'>('marketplace');

  const filteredDonations = availableDonations.filter(donation => {
    const matchesDietary = selectedDietary === 'All' || donation.dietaryTags.includes(selectedDietary);
    const matchesFoodType = selectedFoodType === 'All' || donation.foodType === selectedFoodType;
    const matchesSearch = donation.foodName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         donation.donorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDietary && matchesFoodType && matchesSearch;
  });

  const handleClaim = () => {
    if (!selectedDonation || !user) return;

    const newClaim: Claim = {
      id: `c${Date.now()}`,
      donationId: selectedDonation.id,
      ngoId: user.id,
      ngoName: user.organization || user.name,
      claimedAt: new Date(),
      status: 'claimed',
      donation: selectedDonation,
    };

    setMyClaims(prev => [newClaim, ...prev]);
    setAvailableDonations(prev => prev.filter(d => d.id !== selectedDonation.id));
    setShowClaimDialog(false);
    setSelectedDonation(null);
  };

  const formatTimeLeft = (expiryTime: Date) => {
    const now = new Date();
    const diff = expiryTime.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return { text: '< 1 hour', urgent: true };
    if (hours < 4) return { text: `${hours} hours`, urgent: true };
    if (hours < 24) return { text: `${hours} hours`, urgent: false };
    return { text: `${Math.floor(hours / 24)} days`, urgent: false };
  };

  const getFoodTypeIcon = (type: string) => {
    switch (type) {
      case 'prepared_meals':
        return <Utensils className="w-4 h-4" />;
      case 'produce':
        return <Leaf className="w-4 h-4" />;
      default:
        return <Utensils className="w-4 h-4" />;
    }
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
              <h1 className="text-3xl font-bold text-gray-900">Food Marketplace</h1>
              <p className="text-gray-600 mt-1">Browse and claim available food donations</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('marketplace')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === 'marketplace'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                Marketplace
              </button>
              <button
                onClick={() => setActiveTab('myclaims')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === 'myclaims'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                My Claims ({myClaims.length})
              </button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'marketplace' ? (
            <motion.div
              key="marketplace"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Search and Filters */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      placeholder="Search food items or restaurants..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 rounded-xl"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
                    {dietaryFilters.map(filter => (
                      <button
                        key={filter}
                        onClick={() => setSelectedDietary(filter)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                          selectedDietary === filter
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {filter === 'All' ? 'All Dietary' : filter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Food Feed */}
                <div className="lg:col-span-2 space-y-4">
                  {filteredDonations.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500">No donations match your filters</p>
                      <Button
                        onClick={() => {
                          setSelectedDietary('All');
                          setSelectedFoodType('All');
                          setSearchQuery('');
                        }}
                        variant="outline"
                        className="mt-4 rounded-full"
                      >
                        Clear filters
                      </Button>
                    </div>
                  ) : (
                    filteredDonations.map((donation, index) => {
                      const timeLeft = formatTimeLeft(donation.expiryTime);
                      return (
                        <motion.div
                          key={donation.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                        >
                          <div className="flex flex-col sm:flex-row gap-4">
                            {/* Image */}
                            <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0">
                              {donation.imageUrl ? (
                                <img
                                  src={donation.imageUrl}
                                  alt={donation.foodName}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <Utensils className="w-10 h-10 text-gray-400" />
                              )}
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm text-gray-500">{donation.donorName}</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span className="flex items-center gap-1 text-sm text-gray-500">
                                      <MapPin className="w-3 h-3" />
                                      2.3 mi
                                    </span>
                                  </div>
                                  <h3 className="text-lg font-bold text-gray-900">{donation.foodName}</h3>
                                </div>
                                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                                  timeLeft.urgent ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                  <Clock className="w-4 h-4" />
                                  {timeLeft.text}
                                </div>
                              </div>

                              <p className="text-gray-600 text-sm mt-2 line-clamp-2">{donation.description}</p>

                              <div className="flex flex-wrap items-center gap-3 mt-3">
                                <span className="flex items-center gap-1 text-sm text-gray-600">
                                  {getFoodTypeIcon(donation.foodType)}
                                  {donation.quantity} {donation.quantityUnit}
                                </span>
                              </div>

                              <div className="flex flex-wrap gap-2 mt-3">
                                {donation.dietaryTags.map(tag => (
                                  <Badge key={tag} variant="secondary" className="rounded-full text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>

                              <div className="flex gap-2 mt-4">
                                <Button
                                  onClick={() => {
                                    setSelectedDonation(donation);
                                    setShowClaimDialog(true);
                                  }}
                                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full"
                                >
                                  <Heart className="w-4 h-4 mr-2" />
                                  Claim
                                </Button>
                                <Button
                                  variant="outline"
                                  className="rounded-full"
                                  onClick={() => setSelectedDonation(donation)}
                                >
                                  Details
                                </Button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Map */}
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="h-12 bg-blue-500 flex items-center px-4">
                      <h3 className="font-semibold text-white flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Nearby Donations
                      </h3>
                    </div>
                    <LiveMap height="250px" />
                  </div>

                  {/* Quick Stats */}
                  <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 mb-4">Today's Stats</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Available</span>
                        <span className="font-bold text-emerald-600">{availableDonations.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Your claims</span>
                        <span className="font-bold text-blue-600">{myClaims.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Meals secured</span>
                        <span className="font-bold text-gray-900">
                          {myClaims.reduce((sum, c) => sum + c.donation.quantity, 0)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="bg-blue-50 rounded-3xl p-6">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-blue-900 text-sm">Tip</h4>
                        <p className="text-blue-700 text-sm mt-1">
                          Claim items with less than 4 hours remaining first—they're most urgent!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="myclaims"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* My Claims */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="h-14 bg-blue-500 flex items-center justify-between px-6">
                  <h2 className="font-semibold text-white flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    My Claims
                  </h2>
                  <span className="text-blue-100 text-sm">{myClaims.length} claims</span>
                </div>

                <div className="divide-y divide-gray-100">
                  {myClaims.length === 0 ? (
                    <div className="p-12 text-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Heart className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 mb-4">You haven't claimed any donations yet</p>
                      <Button
                        onClick={() => setActiveTab('marketplace')}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full"
                      >
                        Browse Marketplace
                      </Button>
                    </div>
                  ) : (
                    myClaims.map((claim, index) => (
                      <motion.div
                        key={claim.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-6 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                            {claim.donation.imageUrl ? (
                              <img
                                src={claim.donation.imageUrl}
                                alt={claim.donation.foodName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Utensils className="w-6 h-6 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h3 className="font-semibold text-gray-900">{claim.donation.foodName}</h3>
                                <p className="text-sm text-gray-500">{claim.donation.donorName}</p>
                              </div>
                              {claim.status === 'claimed' && (
                                <Badge className="bg-blue-100 text-blue-700">Waiting for pickup</Badge>
                              )}
                              {claim.status === 'picked_up' && (
                                <Badge className="bg-amber-100 text-amber-700">In transit</Badge>
                              )}
                              {claim.status === 'delivered' && (
                                <Badge className="bg-gray-100 text-gray-700">Delivered</Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
                              <span className="flex items-center gap-1 text-gray-600">
                                <MapPin className="w-4 h-4" />
                                {claim.donation.pickupAddress}
                              </span>
                              <span className="flex items-center gap-1 text-gray-600">
                                <Phone className="w-4 h-4" />
                                Contact donor
                              </span>
                            </div>
                            {claim.status === 'claimed' && (
                              <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                                <p className="text-sm text-blue-700">
                                  A volunteer will be assigned soon to pick up this donation.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Claim Dialog */}
      <Dialog open={showClaimDialog} onOpenChange={setShowClaimDialog}>
        <DialogContent className="rounded-3xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Claim Donation</DialogTitle>
          </DialogHeader>
          
          {selectedDonation && (
            <div className="mt-4">
              <div className="bg-gray-100 rounded-2xl p-4 mb-4">
                <h4 className="font-semibold text-gray-900">{selectedDonation.foodName}</h4>
                <p className="text-sm text-gray-600 mt-1">{selectedDonation.donorName}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span>{selectedDonation.quantity} {selectedDonation.quantityUnit}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Expires {formatTimeLeft(selectedDonation.expiryTime).text}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  <p className="text-sm text-gray-600">You'll be able to coordinate pickup with the donor</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  <p className="text-sm text-gray-600">A volunteer will be assigned for delivery</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                  <p className="text-sm text-gray-600">You'll receive updates on delivery status</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowClaimDialog(false)}
                  className="flex-1 rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleClaim}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Confirm Claim
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
