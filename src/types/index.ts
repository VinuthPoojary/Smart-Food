export type UserRole = 'guest' | 'donor' | 'ngo' | 'volunteer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  organization?: string;
  phone?: string;
  address?: string;
  joinedAt: Date;
}

export type DonationStatus = 'available' | 'claimed' | 'picked_up' | 'delivered' | 'expired';
export type FoodType = 'prepared_meals' | 'produce' | 'bakery' | 'dairy' | 'canned' | 'frozen' | 'beverages';

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  donorAvatar?: string;
  foodType: FoodType;
  foodName: string;
  description: string;
  quantity: number;
  quantityUnit: string;
  expiryTime: Date;
  pickupLocation: string;
  pickupAddress: string;
  pickupLatitude: number;
  pickupLongitude: number;
  status: DonationStatus;
  claimedBy?: string;
  claimedByName?: string;
  claimedAt?: Date;
  pickedUpAt?: Date;
  deliveredAt?: Date;
  volunteerId?: string;
  volunteerName?: string;
  dietaryTags: string[];
  imageUrl?: string;
  createdAt: Date;
}

export interface Claim {
  id: string;
  donationId: string;
  ngoId: string;
  ngoName: string;
  claimedAt: Date;
  status: DonationStatus;
  donation: Donation;
}

export interface DeliveryTask {
  id: string;
  donationId: string;
  donation: Donation;
  pickupLocation: string;
  deliveryLocation: string;
  pickupAddress: string;
  deliveryAddress: string;
  volunteerId?: string;
  status: 'ready' | 'picked_up' | 'in_transit' | 'delivered';
  createdAt: Date;
  pickedUpAt?: Date;
  deliveredAt?: Date;
  estimatedDistance: string;
  estimatedTime: string;
}

export interface ImpactStats {
  totalMealsRescued: number;
  totalMealsDonated: number;
  activeDonors: number;
  activeNGOs: number;
  volunteerDrivers: number;
  co2Saved: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  avatar?: string;
  roleType: UserRole;
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  role: UserRole;
  contribution: string;
  issuedAt: Date;
  totalMeals: number;
  totalCO2Saved: number;
}
