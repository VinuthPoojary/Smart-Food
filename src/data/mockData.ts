import type { User, Donation, Claim, DeliveryTask, ImpactStats, Testimonial, Certificate } from '@/types';

export const currentUser: User = {
  id: '1',
  name: 'Sarah Chen',
  email: 'sarah@greenplate.com',
  role: 'donor',
  organization: 'Green Plate Restaurant',
  phone: '+1 (555) 123-4567',
  address: '123 Main St, Downtown',
  joinedAt: new Date('2024-01-15'),
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
};

export const mockUsers: User[] = [
  currentUser,
  {
    id: '2',
    name: 'Hope Shelter',
    email: 'contact@hopeshelter.org',
    role: 'ngo',
    organization: 'Hope Shelter Foundation',
    phone: '+1 (555) 987-6543',
    address: '456 Oak Ave, Midtown',
    joinedAt: new Date('2023-08-20'),
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop',
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    email: 'mike@volunteer.org',
    role: 'volunteer',
    phone: '+1 (555) 456-7890',
    address: '789 Pine St, Uptown',
    joinedAt: new Date('2024-02-10'),
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
  },
  {
    id: '4',
    name: 'Bella Kitchen',
    email: 'donations@bellakitchen.com',
    role: 'donor',
    organization: 'Bella Italian Kitchen',
    phone: '+1 (555) 234-5678',
    address: '321 Elm St, Westside',
    joinedAt: new Date('2023-11-05'),
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
  },
  {
    id: '5',
    name: 'Community Food Bank',
    email: 'info@communityfoodbank.org',
    role: 'ngo',
    organization: 'Community Food Bank',
    phone: '+1 (555) 876-5432',
    address: '654 Maple Dr, Eastside',
    joinedAt: new Date('2023-06-12'),
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop',
  },
];

export const mockDonations: Donation[] = [
  {
    id: 'd1',
    donorId: '4',
    donorName: 'Bella Kitchen',
    donorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    foodType: 'prepared_meals',
    foodName: 'Fresh Pasta & Salads',
    description: '20 servings of freshly made pasta with marinara sauce and Caesar salads',
    quantity: 20,
    quantityUnit: 'servings',
    expiryTime: new Date(Date.now() + 4 * 60 * 60 * 1000),
    pickupLocation: 'Bella Italian Kitchen',
    pickupAddress: '321 Elm St, Westside',
    pickupLatitude: 40.7128,
    pickupLongitude: -74.0060,
    status: 'available',
    dietaryTags: ['vegetarian', 'halal'],
    imageUrl: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'd2',
    donorId: '1',
    donorName: 'Green Plate Restaurant',
    donorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    foodType: 'bakery',
    foodName: 'Artisan Bread & Pastries',
    description: 'Assorted fresh bread loaves and pastries from today\'s batch',
    quantity: 15,
    quantityUnit: 'items',
    expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    pickupLocation: 'Green Plate Restaurant',
    pickupAddress: '123 Main St, Downtown',
    pickupLatitude: 40.7589,
    pickupLongitude: -73.9851,
    status: 'claimed',
    claimedBy: '2',
    claimedByName: 'Hope Shelter',
    claimedAt: new Date(Date.now() - 30 * 60 * 1000),
    dietaryTags: ['vegan'],
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: 'd3',
    donorId: '4',
    donorName: 'Bella Kitchen',
    donorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    foodType: 'produce',
    foodName: 'Fresh Vegetables',
    description: 'Assorted fresh vegetables - tomatoes, lettuce, cucumbers, peppers',
    quantity: 25,
    quantityUnit: 'lbs',
    expiryTime: new Date(Date.now() + 48 * 60 * 60 * 1000),
    pickupLocation: 'Bella Italian Kitchen',
    pickupAddress: '321 Elm St, Westside',
    pickupLatitude: 40.7128,
    pickupLongitude: -74.0060,
    status: 'picked_up',
    claimedBy: '5',
    claimedByName: 'Community Food Bank',
    claimedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    pickedUpAt: new Date(Date.now() - 30 * 60 * 1000),
    volunteerId: '3',
    volunteerName: 'Mike Rodriguez',
    dietaryTags: ['organic', 'vegan'],
    imageUrl: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: 'd4',
    donorId: '1',
    donorName: 'Green Plate Restaurant',
    donorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    foodType: 'prepared_meals',
    foodName: 'Rice Bowls & Curry',
    description: '30 rice bowls with vegetable curry - perfect for dinner service',
    quantity: 30,
    quantityUnit: 'servings',
    expiryTime: new Date(Date.now() + 6 * 60 * 60 * 1000),
    pickupLocation: 'Green Plate Restaurant',
    pickupAddress: '123 Main St, Downtown',
    pickupLatitude: 40.7589,
    pickupLongitude: -73.9851,
    status: 'delivered',
    claimedBy: '2',
    claimedByName: 'Hope Shelter',
    claimedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    pickedUpAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    deliveredAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    volunteerId: '3',
    volunteerName: 'Mike Rodriguez',
    dietaryTags: ['vegetarian', 'halal', 'gluten-free'],
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
  {
    id: 'd5',
    donorId: '4',
    donorName: 'Bella Kitchen',
    donorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    foodType: 'dairy',
    foodName: 'Fresh Milk & Cheese',
    description: '10 gallons of milk and 5 lbs of cheese - dairy surplus',
    quantity: 15,
    quantityUnit: 'items',
    expiryTime: new Date(Date.now() + 72 * 60 * 60 * 1000),
    pickupLocation: 'Bella Italian Kitchen',
    pickupAddress: '321 Elm St, Westside',
    pickupLatitude: 40.7128,
    pickupLongitude: -74.0060,
    status: 'available',
    dietaryTags: ['dairy'],
    imageUrl: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
  {
    id: 'd6',
    donorId: '1',
    donorName: 'Green Plate Restaurant',
    donorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    foodType: 'beverages',
    foodName: 'Fresh Juice & Smoothies',
    description: '20 bottles of fresh orange juice and green smoothies',
    quantity: 20,
    quantityUnit: 'bottles',
    expiryTime: new Date(Date.now() + 12 * 60 * 60 * 1000),
    pickupLocation: 'Green Plate Restaurant',
    pickupAddress: '123 Main St, Downtown',
    pickupLatitude: 40.7589,
    pickupLongitude: -73.9851,
    status: 'available',
    dietaryTags: ['vegan', 'organic'],
    imageUrl: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=300&fit=crop',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
];

export const mockClaims: Claim[] = [
  {
    id: 'c1',
    donationId: 'd2',
    ngoId: '2',
    ngoName: 'Hope Shelter',
    claimedAt: new Date(Date.now() - 30 * 60 * 1000),
    status: 'claimed',
    donation: mockDonations[1],
  },
  {
    id: 'c2',
    donationId: 'd3',
    ngoId: '5',
    ngoName: 'Community Food Bank',
    claimedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'picked_up',
    donation: mockDonations[2],
  },
  {
    id: 'c3',
    donationId: 'd4',
    ngoId: '2',
    ngoName: 'Hope Shelter',
    claimedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    status: 'delivered',
    donation: mockDonations[3],
  },
];

export const mockDeliveryTasks: DeliveryTask[] = [
  {
    id: 't1',
    donationId: 'd3',
    donation: mockDonations[2],
    pickupLocation: 'Bella Italian Kitchen',
    deliveryLocation: 'Community Food Bank',
    pickupAddress: '321 Elm St, Westside',
    deliveryAddress: '654 Maple Dr, Eastside',
    volunteerId: '3',
    status: 'picked_up',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    pickedUpAt: new Date(Date.now() - 30 * 60 * 1000),
    estimatedDistance: '3.2 miles',
    estimatedTime: '12 min',
  },
  {
    id: 't2',
    donationId: 'd2',
    donation: mockDonations[1],
    pickupLocation: 'Green Plate Restaurant',
    deliveryLocation: 'Hope Shelter',
    pickupAddress: '123 Main St, Downtown',
    deliveryAddress: '456 Oak Ave, Midtown',
    status: 'ready',
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    estimatedDistance: '2.1 miles',
    estimatedTime: '8 min',
  },
  {
    id: 't3',
    donationId: 'd4',
    donation: mockDonations[3],
    pickupLocation: 'Green Plate Restaurant',
    deliveryLocation: 'Hope Shelter',
    pickupAddress: '123 Main St, Downtown',
    deliveryAddress: '456 Oak Ave, Midtown',
    volunteerId: '3',
    status: 'delivered',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    pickedUpAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    deliveredAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    estimatedDistance: '2.1 miles',
    estimatedTime: '8 min',
  },
];

export const impactStats: ImpactStats = {
  totalMealsRescued: 1245890,
  totalMealsDonated: 45678,
  activeDonors: 8432,
  activeNGOs: 2156,
  volunteerDrivers: 3241,
  co2Saved: 8920,
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Aiko Tanaka',
    role: 'Kitchen Manager',
    organization: 'Green Plate Restaurant',
    quote: 'We cut waste by 40% in the first month. SmartFood Relief makes it so easy to give back to our community.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    roleType: 'donor',
  },
  {
    id: 't2',
    name: 'Sam Johnson',
    role: 'NGO Coordinator',
    organization: 'Hope Shelter Foundation',
    quote: 'We can feed more families without guessing what\'s available. The real-time updates are a game-changer.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    roleType: 'ngo',
  },
  {
    id: 't3',
    name: 'Riley Martinez',
    role: 'Volunteer Driver',
    organization: 'Independent',
    quote: 'I pick up on my commute—it takes 10 minutes. It feels great knowing I\'m making a difference every day.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    roleType: 'volunteer',
  },
];

export const mockCertificate: Certificate = {
  id: 'cert1',
  userId: '1',
  userName: 'Sarah Chen',
  role: 'donor',
  contribution: 'Outstanding Food Donor',
  issuedAt: new Date('2024-03-01'),
  totalMeals: 1250,
  totalCO2Saved: 320,
};

export const getDonationsByDonor = (donorId: string): Donation[] => {
  return mockDonations.filter(d => d.donorId === donorId);
};

export const getAvailableDonations = (): Donation[] => {
  return mockDonations.filter(d => d.status === 'available');
};

export const getClaimsByNGO = (ngoId: string): Claim[] => {
  return mockClaims.filter(c => c.ngoId === ngoId);
};

export const getTasksByVolunteer = (volunteerId: string): DeliveryTask[] => {
  return mockDeliveryTasks.filter(t => t.volunteerId === volunteerId || t.status === 'ready');
};

export const getDonorStats = (donorId: string) => {
  const donations = getDonationsByDonor(donorId);
  const totalDonated = donations.reduce((sum, d) => sum + d.quantity, 0);
  const activeDonations = donations.filter(d => d.status === 'available').length;
  const claimedDonations = donations.filter(d => d.status === 'claimed' || d.status === 'picked_up').length;
  const deliveredDonations = donations.filter(d => d.status === 'delivered').length;
  
  return {
    totalDonated,
    activeDonations,
    claimedDonations,
    deliveredDonations,
    totalMeals: deliveredDonations * 15,
  };
};
