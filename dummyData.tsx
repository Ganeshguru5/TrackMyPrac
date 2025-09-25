enum TrackingStatus {
  Dispatched = 'Dispatched',
  InTransit = 'InTransit',
  OutForDelivery = 'OutForDelivery',
  Delivered = 'Delivered',
  Exception = 'Exception',
}

interface TrackingEvent {
  status: TrackingStatus | string;
  location: string;
  timestamp: string;
  details: string;
}

interface Parcel {
  id: string;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  trackingHistory: TrackingEvent[];
  currentLocation: string; // new field
}

const parcels: Parcel[] = [
  {
    id: 'TMP1234',
    origin: 'Austin, TX',
    destination: 'Madurai, TN',
    estimatedDelivery: '2024-09-28',
    trackingHistory: [
      { status: 'placed', location: 'Austin, TX', timestamp: '2024-09-20T09:00:00Z', details: 'Package prepared at local facility.' },
      { status: 'dispatched', location: 'Austin, TX', timestamp: '2024-09-20T14:30:00Z', details: 'Package left Austin facility, heading to Atlanta, GA.' },
      { status: 'in_transit', location: 'Atlanta, GA', timestamp: '2024-09-21T10:00:00Z', details: 'Arrived at Atlanta hub, next stop Nashville, TN.' },
      { status: 'exception', location: 'Nashville, TN', timestamp: '2024-09-22T08:00:00Z', details: 'Delivery delayed due to weather conditions.' },
      { status: 'in_transit', location: 'Mumbai, India', timestamp: '2024-09-24T16:00:00Z', details: 'Package resumed journey to Madurai, TN.' },
      { status: 'out_for_delivery', location: 'Madurai, TN', timestamp: '2024-09-28T08:30:00Z', details: 'Courier Arjun out for delivery.' },
      { status: 'delivered', location: 'Madurai, TN', timestamp: '2024-09-28T14:00:00Z', details: 'Package delivered to recipient at front door.' },
    ],
    currentLocation: 'Madurai, TN',
  },
  {
    id: 'FAST5678',
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    estimatedDelivery: '2024-09-25',
    trackingHistory: [
      { status: 'dispatched', location: 'Los Angeles, CA', timestamp: '2024-09-20T08:00:00Z', details: 'Package left LA facility, heading to Denver, CO.' },
      { status: 'in_transit', location: 'Denver, CO', timestamp: '2024-09-21T12:00:00Z', details: 'Arrived at Denver hub, next stop Chicago, IL.' },
      { status: 'in_transit', location: 'Chicago, IL', timestamp: '2024-09-22T09:00:00Z', details: 'Arrived at Chicago hub, next stop New York, NY.' },
      { status: 'out_for_delivery', location: 'New York, NY', timestamp: '2024-09-25T07:30:00Z', details: 'Courier Mike out for delivery.' },
      { status: 'delivered', location: 'New York, NY', timestamp: '2024-09-25T13:15:00Z', details: 'Package delivered to recipient at reception.' },
    ],
    currentLocation: 'New York, NY',
  },
  {
    id: 'FAIL789',
    origin: 'Austin, TX',
    destination: 'Boston, MA',
    estimatedDelivery: '2024-09-30',
    trackingHistory: [
      { status: 'dispatched', location: 'Austin, TX', timestamp: '2024-09-21T10:00:00Z', details: 'Package picked up and sent to Nashville, TN.' },
      { status: 'in_transit', location: 'Nashville, TN', timestamp: '2024-09-22T15:00:00Z', details: 'Arrived at Nashville hub, next stop New York, NY.' },
      { status: 'exception', location: 'New York, NY', timestamp: '2024-09-24T09:30:00Z', details: 'Delayed due to customs inspection.' },
      { status: 'in_transit', location: 'New York, NY', timestamp: '2024-09-25T08:00:00Z', details: 'Package cleared customs, heading to Boston, MA.' },
      { status: 'out_for_delivery', location: 'Boston, MA', timestamp: '2024-09-30T09:00:00Z', details: 'Courier John out for delivery.' },
      { status: 'delivered', location: 'Boston, MA', timestamp: '2024-09-30T13:45:00Z', details: 'Package delivered to recipient at front door.' },
    ],
    currentLocation: 'Boston, MA',
  },
];

export default parcels;
