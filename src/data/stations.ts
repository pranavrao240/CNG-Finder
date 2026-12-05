export type StationStatus = 'Available' | 'Low Queue' | 'Moderate Queue' | 'Out of Stock' | 'Closed';

export interface CngStation {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  driveTimeMin: number;
  pricePerKg: number;
  rating: number;
  trustScore: number;
  queueTimeMin: number;
  openHours: string;
  status: StationStatus;
  image: number;
}

export const MOCK_STATIONS: CngStation[] = [
  {
    id: '1',
    name: 'Green Valley CNG',
    address: 'MG Road, Nashik',
    distanceKm: 1.2,
    driveTimeMin: 5,
    pricePerKg: 75,
    rating: 4.6,
    trustScore: 92,
    queueTimeMin: 5,
    openHours: 'Open 24 Hours',
    status: 'Available',
    image: require('@/assets/images/cng-station.jpg'),
  },
  {
    id: '2',
    name: 'Metro CNG Station',
    address: 'Dindori Rd, Panchavati, Nashik',
    distanceKm: 2.4,
    driveTimeMin: 8,
    pricePerKg: 78,
    rating: 4.4,
    trustScore: 88,
    queueTimeMin: 8,
    openHours: 'Open 24 Hours',
    status: 'Low Queue',
    image: require('@/assets/images/cng-station.jpg'),
  },
  {
    id: '3',
    name: 'Shiv Shakti CNG',
    address: 'Trimbak Rd, Satpur, Nashik',
    distanceKm: 3.1,
    driveTimeMin: 11,
    pricePerKg: 76,
    rating: 4.3,
    trustScore: 85,
    queueTimeMin: 6,
    openHours: '6:00 AM – 11:00 PM',
    status: 'Available',
    image: require('@/assets/images/cng-station.jpg'),
  },
  {
    id: '4',
    name: 'City Fuel CNG',
    address: 'Pathardi Phata, Nashik',
    distanceKm: 3.8,
    driveTimeMin: 13,
    pricePerKg: 80,
    rating: 4.2,
    trustScore: 79,
    queueTimeMin: 0,
    openHours: 'Temporarily Out of Stock',
    status: 'Out of Stock',
    image: require('@/assets/images/cng-station.jpg'),
  },
  {
    id: '5',
    name: 'Indira Nagar CNG Hub',
    address: 'Indira Nagar, Nashik',
    distanceKm: 4.5,
    driveTimeMin: 15,
    pricePerKg: 75,
    rating: 4.7,
    trustScore: 94,
    queueTimeMin: 4,
    openHours: 'Open 24 Hours',
    status: 'Available',
    image: require('@/assets/images/cng-station.jpg'),
  },
];
