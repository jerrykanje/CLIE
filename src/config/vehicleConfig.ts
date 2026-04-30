// Unified Vehicle Configuration System
// Maps vehicle categories to display properties and handles service-based filtering

export interface VehicleConfigItem {
  label: string;
  image: string;
}

// Single source of truth for all vehicle UI configuration
export const VEHICLE_CONFIG: Record<string, VehicleConfigItem> = {
  // Ride categories
  ride_economy: { label: 'Economy', image: '/cars/economy.png' },
  ride_comfort: { label: 'Comfort', image: '/cars/comfort.png' },
  ride_premium: { label: 'Premium', image: '/cars/comfort.png' },
  ride_aletwende: { label: 'Aletwende', image: '/cars/aletwende.png' },
  ride_xl: { label: 'XL', image: '/cars/xl.png' },
  ride_xxl: { label: 'XXL', image: '/cars/xxl.png' },
  ride_women: { label: 'Women', image: '/cars/xxl.png' },
  
  // Courier/Delivery vehicle categories
  delivery_bicycle: { label: 'Bicycle', image: '/cars/bicycle.png' },
  delivery_motorbike: { label: 'Motorbike', image: '/cars/motorbike.png' },
  delivery_car: { label: 'Car', image: '/cars/economy.png' },
  
  // Truck categories
  delivery_truck: { label: 'Truck', image: '/cars/open_truck.png' },
  delivery_truck_closed: { label: 'Closed Truck', image: '/cars/closed_truck.png' },
  delivery_truck_flatbed: { label: 'Flatbed Truck', image: '/cars/open_truck.png' },
  delivery_truck_refrigerated: { label: 'Refrigerated Truck', image: '/cars/refrigerated_truck.png' },
  
  // Towing
  towing: { label: 'Towing', image: '/cars/open_truck.png' },
  
  // Legacy fallbacks (for backwards compatibility with existing backend categories)
  economy: { label: 'Economy', image: '/cars/economy.png' },
  comfort: { label: 'Comfort', image: '/cars/comfort.png' },
  xl: { label: 'XL', image: '/cars/xl.png' },
  xxl: { label: 'XXL', image: '/cars/xxl.png' },
  women: { label: 'Women', image: '/cars/xxl.png' },
  aletwende: { label: 'Aletwende', image: '/cars/aletwende.png' },
  bicycle: { label: 'Bicycle', image: '/cars/bicycle.png' },
  motorbike: { label: 'Motorbike', image: '/cars/motorbike.png' },
  car: { label: 'Car', image: '/cars/economy.png' },
  truck: { label: 'Truck', image: '/cars/open_truck.png' },
};

// Service to allowed vehicle categories mapping
export const SERVICE_VEHICLE_MAP: Record<string, string[]> = {
  // Ride service - standard ride-hailing vehicles
  ride: [
    'ride_economy', 'ride_comfort', 'ride_premium', 'ride_aletwende', 
    'ride_xl', 'ride_xxl', 'ride_women',
    // Legacy categories
    'economy', 'comfort', 'xl', 'xxl', 'women', 'aletwende'
  ],

  // Courier service - for foodies, clothes, and send my package paths
  courier: [
    'delivery_car', 'delivery_motorbike', 'delivery_bicycle',
    // Legacy categories
    'car', 'motorbike', 'bicycle'
  ],

  // Delivery service - for hardware path (includes trucks)
  delivery: [
    'delivery_truck', 'delivery_car', 'delivery_motorbike', 'delivery_bicycle',
    // Legacy categories
    'truck', 'car', 'motorbike', 'bicycle'
  ],

  // Delivery truck service - truck variants only
  delivery_truck: [
    'delivery_truck', 'delivery_truck_closed', 'delivery_truck_flatbed', 'delivery_truck_refrigerated',
    // Legacy categories
    'truck'
  ],

  // Towing service
  towing: ['towing'],
};

// Backend response type
export interface BackendRideOption {
  category: string;
  title: string;
  enabled: boolean;
  eta: number;
  price: number;
  seats: number;
  image: string;
}

/**
 * Filter backend options by service type
 * Only returns vehicles that are valid for the given service
 */
export function filterOptionsByService(
  options: BackendRideOption[],
  serviceType: string
): BackendRideOption[] {
  const allowed = SERVICE_VEHICLE_MAP[serviceType] || [];
  
  // If no service type mapping exists, return all options
  if (allowed.length === 0) {
    return options;
  }
  
  return options.filter(opt => allowed.includes(opt.category));
}

/**
 * Get vehicle config for a category
 * Returns config with label and image path, with fallback to default
 */
export function getVehicleConfig(category: string): VehicleConfigItem {
  const config = VEHICLE_CONFIG[category] || VEHICLE_CONFIG[category.toLowerCase()];
  
  if (config) {
    return config;
  }
  
  // Default fallback
  return {
    label: category.charAt(0).toUpperCase() + category.slice(1).replace(/_/g, ' '),
    image: '/cars/economy.png'
  };
}
