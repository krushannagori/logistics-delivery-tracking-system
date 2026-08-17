export const mockAnalytics = {
  activeShipments: 1284,
  activeChange: '+12.4%',
  deliveryPerformance: 94.3,
  performanceChange: '+3.1% SLA on-time',
  revenue: 82450,
  revenueChange: '+8.7% vs last month',
  totalShipments: 2500,
  freightBreakdown: [
    { name: 'Road Freight', value: 1250, color: '#3b82f6' },
    { name: 'Ocean Freight', value: 625, color: '#06b6d4' },
    { name: 'Air Freight', value: 425, color: '#f59e0b' },
    { name: 'Rail Freight', value: 200, color: '#10b981' }
  ],
  productCategories: [
    { name: 'Electronics', percentage: 24, count: 600, color: '#3b82f6' },
    { name: 'Home & Kitchen', percentage: 20, count: 500, color: '#10b981' },
    { name: 'Apparel', percentage: 18, count: 450, color: '#8b5cf6' },
    { name: 'Beauty & Health', percentage: 14, count: 350, color: '#ec4899' },
    { name: 'Sports & Outdoors', percentage: 12, count: 300, color: '#f59e0b' },
    { name: 'Automotive', percentage: 12, count: 300, color: '#64748b' }
  ],
  shipmentStatistics: [
    { month: 'Jan', lastYear: 2800, thisYear: 3200, profit: 42000 },
    { month: 'Feb', lastYear: 3100, thisYear: 3600, profit: 48000 },
    { month: 'Mar', lastYear: 2900, thisYear: 4100, profit: 54000 },
    { month: 'Apr', lastYear: 3400, thisYear: 4352, profit: 62455 },
    { month: 'May', lastYear: 3200, thisYear: 3900, profit: 58000 },
    { month: 'Jun', lastYear: 3600, thisYear: 4500, profit: 67000 },
    { month: 'Jul', lastYear: 3800, thisYear: 4800, profit: 71000 }
  ],
  alerts: [
    { id: 1, type: 'delay', title: 'Customs Clearance Delay', code: 'CUST-891', severity: 'high', location: 'Port of Long Beach', time: '12m ago', count: 5 },
    { id: 2, type: 'address', title: 'Incorrect Address Provided', code: 'ADDR-442', severity: 'medium', location: 'Austin, TX Depot', time: '45m ago', count: 4 },
    { id: 3, type: 'weather', title: 'Weather-Related Hold', code: 'WTHR-108', severity: 'low', location: 'Denver, CO Hub', time: '2h ago', count: 3 }
  ],
  recentActivity: [
    { id: 1, user: '@TechGuru09', action: 'submitted a bulk shipment request', time: '4m ago', badge: 'Bulk Order' },
    { id: 2, user: '@SupportMan', action: 'added a security tag to Order #SH8743921', time: '18m ago', badge: 'Security Tag' },
    { id: 3, user: '@MitchelDriver', action: 'completed delivery checkpoint at Phoenix Hub', time: '32m ago', badge: 'Checkpoint' },
    { id: 4, user: '@AdminSystem', action: 'dispatched automated SLA report to operations', time: '1h ago', badge: 'System' }
  ]
}

export const mockVaultStats = {
  totalShipment: 25067,
  totalShipmentChange: '+14.2% Since Last Month',
  shipmentUnderOrder: 20215,
  shipmentUnderOrderChange: '+9.4% Active In Transit',
  shipmentCostPerOrder: 15,
  costChange: '+$0.28 vs Last Month',
  movingInDestination: 1960,
  destinationChange: '+2.1% On Schedule',
  successRate: 82,
  returnRate: 18,
  onRoad: {
    total: 200,
    ongoing: 100,
    standBeside: 40,
    nearDestination: 60
  },
  progressTrend: [
    { time: 'Week 1', volume: 18000 },
    { time: 'Week 2', volume: 22500 },
    { time: 'Week 3', volume: 31000 },
    { time: 'Week 4', volume: 27800 },
    { time: 'Week 5', volume: 25067 }
  ],
  driverProfile: {
    id: '#304370',
    name: 'Mitchel',
    role: 'Senior Delivery Agent',
    rating: 4.9,
    phone: '+1 (555) 438-9210',
    truck: 'Freightliner M2 #778',
    checkpoints: [
      { name: 'Checking & Inspection', status: 'completed', time: '08:30 AM' },
      { name: 'In Transit - Highway 10', status: 'active', time: '11:15 AM' },
      { name: 'Delivered to Phoenix', status: 'pending', time: '05:24 PM' }
    ]
  }
}

export const mockShipments = [
  {
    id: 1,
    trackingNumber: '294846',
    senderName: 'Apex Electronics LLC',
    senderAddress: 'Los Angeles, CA, USA',
    receiverName: 'Phoenix Tech Supplies',
    receiverAddress: '742 Evergreen Terr, Phoenix, AZ, USA',
    status: 'IN_TRANSIT',
    freightType: 'ROAD',
    category: 'Electronics',
    cost: 30.00,
    truckNumber: 'Truck #778',
    driverName: 'Mitchel',
    carrier: 'FedEx Express',
    originCity: 'Los Angeles, CA',
    destinationCity: 'Phoenix, AZ',
    createdAt: '2026-07-15T06:18:00Z',
    estimatedDelivery: '2026-07-21T17:24:00Z',
    currentLat: 33.4484,
    currentLng: -112.0740,
    checkpoints: [
      { id: 1, date: '15 July 2026', time: '06:18pm', location: 'From Los Angeles', description: 'Order Received & Dispatched', completed: true },
      { id: 2, date: '18 July 2026', time: '07:00pm', location: 'Barstow Sorting Hub', description: 'Your package is in transit', completed: true },
      { id: 3, date: '20 July 2026', time: '03:15pm', location: 'Phoenix Central Depot', description: 'Delivered to the warehouse', completed: true },
      { id: 4, date: '21 July 2026', time: '05:24pm', location: 'Destination Phoenix', description: 'Out for Delivery / Final Handover', completed: false }
    ]
  },
  {
    id: 2,
    trackingNumber: 'SH8743921',
    senderName: 'TechGear International',
    senderAddress: 'San Francisco, CA, USA',
    receiverName: 'Global Corp Hub',
    receiverAddress: 'New York, NY, USA',
    status: 'IN_TRANSIT',
    freightType: 'AIR',
    category: 'Apparel',
    cost: 85.50,
    truckNumber: 'Air Cargo #AC-90',
    driverName: 'Alexander Vance',
    carrier: 'DHL Global',
    originCity: 'San Francisco, CA',
    destinationCity: 'New York, NY',
    createdAt: '2026-07-16T09:30:00Z',
    estimatedDelivery: '2026-07-22T14:00:00Z',
    currentLat: 39.7392,
    currentLng: -104.9903,
    checkpoints: [
      { id: 1, date: '16 July 2026', time: '09:30am', location: 'San Francisco, CA', description: 'Order Placed & Packed', completed: true },
      { id: 2, date: '18 July 2026', time: '02:45pm', location: 'Denver Air Cargo Hub', description: 'In-Flight Transit Waypoint', completed: true },
      { id: 3, date: '22 July 2026', time: '02:00pm', location: 'New York JFK Hub', description: 'Estimated Delivery Arrival', completed: false }
    ]
  },
  {
    id: 3,
    trackingNumber: 'AG5117',
    senderName: 'BioHealth Labs',
    senderAddress: 'Seattle, WA, USA',
    receiverName: 'Midwest Medical Supplies',
    receiverAddress: 'Chicago, IL, USA',
    status: 'DELIVERED',
    freightType: 'ROAD',
    category: 'Beauty & Health',
    cost: 45.00,
    truckNumber: 'Truck #778',
    driverName: 'Sarah Jenkins',
    carrier: 'UPS Freight',
    originCity: 'Seattle, WA',
    destinationCity: 'Chicago, IL',
    createdAt: '2026-07-10T08:00:00Z',
    estimatedDelivery: '2026-07-14T11:00:00Z',
    currentLat: 41.8781,
    currentLng: -87.6298,
    checkpoints: [
      { id: 1, date: '10 July 2026', time: '08:00am', location: 'Seattle, WA', description: 'Dispatched from facility', completed: true },
      { id: 2, date: '14 July 2026', time: '11:00am', location: 'Chicago, IL', description: 'Delivered and Signed', completed: true }
    ]
  },
  {
    id: 4,
    trackingNumber: 'AK9017',
    senderName: 'Nordic Furniture Co.',
    senderAddress: 'Miami, FL, USA',
    receiverName: 'Atlanta Design Studio',
    receiverAddress: 'Atlanta, GA, USA',
    status: 'ORDER_RECEIVED',
    freightType: 'OCEAN',
    category: 'Home & Kitchen',
    cost: 120.00,
    truckNumber: 'Container #C-12',
    driverName: 'Marcus Cole',
    carrier: 'Maersk Logistics',
    originCity: 'Miami, FL',
    destinationCity: 'Atlanta, GA',
    createdAt: '2026-07-20T14:15:00Z',
    estimatedDelivery: '2026-07-26T18:00:00Z',
    currentLat: 25.7617,
    currentLng: -80.1918,
    checkpoints: [
      { id: 1, date: '20 July 2026', time: '02:15pm', location: 'Miami Port', description: 'Manifest Created', completed: true }
    ]
  },
  {
    id: 5,
    trackingNumber: 'TR4821',
    senderName: 'Velocity Auto Spares',
    senderAddress: 'Detroit, MI, USA',
    receiverName: 'Dallas Auto Service',
    receiverAddress: 'Dallas, TX, USA',
    status: 'PICKED_UP',
    freightType: 'RAIL',
    category: 'Automotive',
    cost: 65.00,
    truckNumber: 'Railcar #R-88',
    driverName: 'Robert Vance',
    carrier: 'BNSF Railway',
    originCity: 'Detroit, MI',
    destinationCity: 'Dallas, TX',
    createdAt: '2026-07-19T10:00:00Z',
    estimatedDelivery: '2026-07-24T16:00:00Z',
    currentLat: 42.3314,
    currentLng: -83.0458,
    checkpoints: [
      { id: 1, date: '19 July 2026', time: '10:00am', location: 'Detroit Rail Depot', description: 'Freight Loaded & Picked Up', completed: true }
    ]
  },
  {
    id: 6,
    trackingNumber: 'FL3319',
    senderName: 'Summit Outdoor Equipment',
    senderAddress: 'Denver, CO, USA',
    receiverName: 'Salt Lake Gear Shop',
    receiverAddress: 'Salt Lake City, UT, USA',
    status: 'DELAYED',
    freightType: 'ROAD',
    category: 'Sports & Outdoors',
    cost: 38.00,
    truckNumber: 'Truck #412',
    driverName: 'Elena Rostova',
    carrier: 'FedEx Ground',
    originCity: 'Denver, CO',
    destinationCity: 'Salt Lake City, UT',
    createdAt: '2026-07-17T11:00:00Z',
    estimatedDelivery: '2026-07-23T12:00:00Z',
    currentLat: 39.7392,
    currentLng: -104.9903,
    checkpoints: [
      { id: 1, date: '17 July 2026', time: '11:00am', location: 'Denver, CO Hub', description: 'Picked up from Warehouse', completed: true },
      { id: 2, date: '19 July 2026', time: '04:30pm', location: 'Vail Pass, CO', description: 'Weather Hold: Heavy Mountain Snow', completed: true }
    ]
  }
]

export const mockDeliveryAgents = [
  { id: 1, name: 'Mitchel', email: 'mitchel@logistics.com', phone: '+1 (555) 438-9210', vehicle: 'Freightliner M2 #778', status: 'ON_DUTY', completedToday: 14, rating: 4.9, activeRoute: 'LA to Phoenix' },
  { id: 2, name: 'Sarah Jenkins', email: 'sarah.j@logistics.com', phone: '+1 (555) 912-3049', vehicle: 'Ford Transit Van #204', status: 'ON_DUTY', completedToday: 18, rating: 4.8, activeRoute: 'Chicago Metro' },
  { id: 3, name: 'Alexander Vance', email: 'alex.vance@logistics.com', phone: '+1 (555) 381-9923', vehicle: 'Volvo VNL 860 #109', status: 'IN_TRANSIT', completedToday: 9, rating: 5.0, activeRoute: 'SF to NY' },
  { id: 4, name: 'Elena Rostova', email: 'elena.r@logistics.com', phone: '+1 (555) 772-1044', vehicle: 'Mercedes Sprinter #301', status: 'ON_BREAK', completedToday: 11, rating: 4.7, activeRoute: 'Denver to SLC' },
  { id: 5, name: 'Marcus Cole', email: 'marcus.c@logistics.com', phone: '+1 (555) 662-8819', vehicle: 'Peterbilt 579 #552', status: 'AVAILABLE', completedToday: 0, rating: 4.9, activeRoute: 'Miami Terminal' }
]
