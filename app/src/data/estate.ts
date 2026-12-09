import type { Agent, Lead, Listing, ActivityItem } from '@/types/estate';

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const AGENTS: Agent[] = [
  {
    id: 'a1', name: 'Isabella Marchetti', role: 'Principal Broker',
    phone: '+41 44 555 0132', email: 'isabella@atelier-estates.com',
    photo: img('1534528741775-53994a69daeb', 600),
    dealsClosed: 214, specialty: 'Alpine Estates',
  },
  {
    id: 'a2', name: 'Alexander Rothwell', role: 'Senior Partner',
    phone: '+44 20 7946 0810', email: 'alex@atelier-estates.com',
    photo: img('1507003211169-0a1dd7228f2d', 600),
    dealsClosed: 187, specialty: 'Penthouses',
  },
  {
    id: 'a3', name: 'Amara Okafor', role: 'Head of Private Sales',
    phone: '+971 4 555 0198', email: 'amara@atelier-estates.com',
    photo: img('1592595896551-12b371d546d5', 600),
    dealsClosed: 156, specialty: 'Waterfront Villas',
  },
  {
    id: 'a4', name: 'Daniel Laurent', role: 'Listing Director',
    phone: '+33 1 55 55 0134', email: 'daniel@atelier-estates.com',
    photo: img('1472099645785-5658abf4ff4e', 600),
    dealsClosed: 129, specialty: 'Heritage Châteaux',
  },
];

export const SEED_LISTINGS: Listing[] = [
  {
    id: 'ae-001', title: 'Villa Solenne', address: '12 Chemin de la Roseraie', city: 'Côte d’Azur', country: 'France',
    price: 12450000, beds: 7, baths: 9, area: 12400, plot: 43560, yearBuilt: 2019,
    type: 'villa', status: 'available', featured: true,
    images: [img('1600596542815-ffad4c1539a9'), img('1600607687939-ce8a6c25118c'), img('1616486338812-3dadae4b4ace')],
    description: 'A modernist masterpiece above the Mediterranean, Villa Solenne unfolds across three terraced levels of glass, limestone and olive groves. Floor-to-ceiling glazing frames an uninterrupted sea horizon, while the lower level houses a spa, wine cellar and 20-metre infinity edge that appears to pour directly into the bay below.',
    amenities: ['Infinity Pool', 'Private Spa', 'Wine Cellar', 'Home Cinema', 'Staff Quarters', 'Helipad Access', 'Smart Home', 'Gym'],
    agentId: 'a4', coordinates: { x: 47, y: 55 }, views: 12840, postedAt: '2026-09-14',
  },
  {
    id: 'ae-002', title: 'The Meridian Penthouse', address: '432 Park Crescent, PH-1', city: 'New York', country: 'United States',
    price: 29800000, beds: 5, baths: 6, area: 6800, yearBuilt: 2021,
    type: 'penthouse', status: 'new', featured: true,
    images: [img('1600607687920-4e2a09cf159d'), img('1600566753086-00f18fb6b3ea'), img('1600210492486-724fe5c67fb0')],
    description: 'Crowning the tower, The Meridian Penthouse offers 360-degree views from the Hudson to the East River. Interiors by a celebrated Milanese studio feature book-matched Calacatta, smoked oak and a sculptural staircase wrapping a private elevator core. A 900-bottle cellar and 12-seat screening room complete the residence.',
    amenities: ['Private Elevator', '360° Terrace', 'Wine Cellar', 'Screening Room', 'Concierge 24/7', 'Pool & Spa Floor'],
    agentId: 'a2', coordinates: { x: 28, y: 38 }, views: 20110, postedAt: '2026-11-02',
  },
  {
    id: 'ae-003', title: 'Château Varenne', address: 'Domaine de Varenne', city: 'Loire Valley', country: 'France',
    price: 15750000, beds: 12, baths: 14, area: 28500, plot: 871200, yearBuilt: 1784,
    type: 'chateau', status: 'available', featured: true,
    images: [img('1564013799919-ab600027ffc6'), img('1613977257363-707ba9348227'), img('1583608205776-bfd35f0d9f83')],
    description: 'Set within 20 hectares of formal gardens and ancient forest, Château Varenne is a Louis XVI estate meticulously restored over a decade. Original parquet, eight marble chimneys, a chapel converted to a concert hall, and a working vineyard producing 9,000 bottles annually.',
    amenities: ['20 ha Grounds', 'Vineyard', 'Concert Hall', 'Orangery', 'Guard House', 'Stables', 'Private Lake'],
    agentId: 'a4', coordinates: { x: 44, y: 34 }, views: 9640, postedAt: '2026-08-21',
  },
  {
    id: 'ae-004', title: 'Coral Bay Residence', address: '8 Palm Meridian Island', city: 'Dubai', country: 'UAE',
    price: 18900000, beds: 6, baths: 8, area: 9800, plot: 21780, yearBuilt: 2023,
    type: 'mansion', status: 'available', featured: true,
    images: [img('1613490493576-7fde63acd811'), img('1600585154340-be6161a56a0c'), img('1600607688969-a5bfcd646154')],
    description: 'A signature waterfront mansion on a private frond, Coral Bay Residence pairs Emirati grandeur with resort-grade amenities. Double-height majlis, a floating majlis deck over the marina, temperature-controlled gardens and a basement garage for fourteen vehicles.',
    amenities: ['Private Beach', 'Marina Berth', '14-Car Garage', 'Majlis', 'Golf Access', 'Resort Pool', 'Staff Wing'],
    agentId: 'a3', coordinates: { x: 62, y: 58 }, views: 17520, postedAt: '2026-10-05',
  },
  {
    id: 'ae-005', title: 'The Alpine Meridian', address: 'Via Serac 7', city: 'St. Moritz', country: 'Switzerland',
    price: 22400000, beds: 8, baths: 10, area: 14200, plot: 65340, yearBuilt: 2017,
    type: 'estate', status: 'under-offer', featured: false,
    images: [img('1512917774080-9991f1c4c750'), img('1600566753190-17f0baa2a6c3'), img('1600585152915-d208bec867a1')],
    description: 'Perched at 1,900 metres with a south-facing aspect over Lake St. Moritz, this larch-and-granite estate was built by master Valdostan craftsmen. Heated drive, indoor pool carved into the rock, and a cigar lounge wrapped in century-old wood panelling.',
    amenities: ['Indoor Pool', 'Ski Room & Lift', 'Heated Drive', 'Cigar Lounge', 'Spa & Hammam', 'Panorama Sauna'],
    agentId: 'a1', coordinates: { x: 52, y: 26 }, views: 8320, postedAt: '2026-07-30',
  },
  {
    id: 'ae-006', title: 'Harbourline Loft', address: '28 East Esplanade', city: 'Sydney', country: 'Australia',
    price: 6800000, beds: 4, baths: 5, area: 4600, yearBuilt: 2020,
    type: 'apartment', status: 'available', featured: false,
    images: [img('1600121848594-d8644e57abab'), img('1600573472592-401b489a3cdc'), img('1502672260266-1c1ef2d93688')],
    description: 'A rare whole-floor residence with 6-metre ceilings in a converted wharf. Original ironbark columns hold up a floating mezzanine; the entertaining terrace looks directly across the harbour to the Bridge.',
    amenities: ['Whole Floor', '6m Ceilings', 'Harbour Terrace', 'Cellar', 'Gym & Pool', '2 Berths'],
    agentId: 'a2', coordinates: { x: 84, y: 74 }, views: 6110, postedAt: '2026-10-18',
  },
  {
    id: 'ae-007', title: 'Villa Aurelia', address: 'Strada del Belvedere 3', city: 'Lake Como', country: 'Italy',
    price: 13600000, beds: 6, baths: 7, area: 8900, plot: 30492, yearBuilt: 1902,
    type: 'villa', status: 'available', featured: false,
    images: [img('1523217582562-09d0def993a6'), img('1616594039964-ae9021a400a0'), img('1600566753086-00f18fb6b3ea')],
    description: 'A Belle Époque villa restored to museum standard, with original frescoed ceilings, a boathouse with lift, and terraced Italian gardens descending to a private dock on the lake’s quiet western arm.',
    amenities: ['Private Dock', 'Frescoed Halls', 'Boathouse Lift', 'Italian Gardens', 'Guest Cottage'],
    agentId: 'a1', coordinates: { x: 50, y: 40 }, views: 11050, postedAt: '2026-06-12',
  },
  {
    id: 'ae-008', title: 'Kensington Crescent', address: '17 Royal Crescent', city: 'London', country: 'United Kingdom',
    price: 31000000, beds: 7, baths: 8, area: 11500, yearBuilt: 1826,
    type: 'mansion', status: 'new', featured: false,
    images: [img('1580587771525-78b9dba3b914'), img('1600047509358-9dc75507daeb'), img('1600607687939-ce8a6c25118c')],
    description: 'A Grade I listed stucco-fronted mansion on one of London’s most sought-after crescents. Six storeys include a ballroom, staff wing and a 25-metre garden with mature plane trees; fully refurbished behind the preserved façade.',
    amenities: ['Ballroom', 'Grade I Listed', 'Staff Wing', 'Private Garden', 'Mews House', 'Security Suite'],
    agentId: 'a2', coordinates: { x: 42, y: 30 }, views: 14980, postedAt: '2026-11-21',
  },
  {
    id: 'ae-009', title: 'The Palmetto Estate', address: '1000 Ocean Boulevard', city: 'Palm Beach', country: 'United States',
    price: 16500000, beds: 8, baths: 11, area: 15800, plot: 130680, yearBuilt: 2015,
    type: 'estate', status: 'sold', featured: false,
    images: [img('1600585154340-be6161a56a0c'), img('1605276374104-dee2a0ed3cd6'), img('1600596542815-ffad4c1539a9')],
    description: 'Sold in record time — a landmark ocean-to-lake compound spanning 3 acres with 170 feet of private beach, guest cottages and a tennis pavilion. Kept in the archive as a record of the firm’s private-treaty capability.',
    amenities: ['Ocean-to-Lake', '170ft Beach', 'Tennis Pavilion', 'Guest Cottages', 'Golf Cart Garages'],
    agentId: 'a3', coordinates: { x: 24, y: 52 }, views: 22140, postedAt: '2026-05-08',
  },
  {
    id: 'ae-010', title: 'Kyoto Garden House', address: 'Kitayama Omuro 4', city: 'Kyoto', country: 'Japan',
    price: 9200000, beds: 5, baths: 6, area: 6200, plot: 21780, yearBuilt: 2011,
    type: 'villa', status: 'available', featured: false,
    images: [img('1600585152915-d208bec867a1'), img('1600566753190-17f0baa2a6c3'), img('1600210492486-724fe5c67fb0')],
    description: 'A minimalist courtyard residence by a Pritzker laureate, set in a protected moss garden at the foot of the northern hills. Tatami reception rooms sit beside a glass-walled gallery for a significant art collection.',
    amenities: ['Moss Garden', 'Tatami Wing', 'Gallery Hall', 'Onsen Bath', 'Tea Pavilion'],
    agentId: 'a1', coordinates: { x: 88, y: 42 }, views: 7480, postedAt: '2026-09-27',
  },
  {
    id: 'ae-011', title: 'Bosphorus Pearl', address: 'Yali Caddesi 23', city: 'Istanbul', country: 'Türkiye',
    price: 11500000, beds: 6, baths: 7, area: 9400, plot: 13068, yearBuilt: 1898,
    type: 'mansion', status: 'under-offer', featured: false,
    images: [img('1613977257363-707ba9348227'), img('1583608205776-bfd35f0d9f83'), img('1512917774080-9991f1c4c750')],
    description: 'A restored Ottoman yalı on the Bosphorus with 40 metres of water frontage, original stained glass, a hammam finished in Iznik tile, and a rare private jetty licensed for a 30-metre yacht.',
    amenities: ['40m Waterfront', 'Private Jetty', 'Hammam', 'Stained Glass', 'Harem Wing', 'Bosphorus Terrace'],
    agentId: 'a4', coordinates: { x: 58, y: 46 }, views: 9870, postedAt: '2026-08-02',
  },
  {
    id: 'ae-012', title: 'The Obsidian Sky Villa', address: 'One Marina Gate, L59', city: 'Singapore', country: 'Singapore',
    price: 24800000, beds: 5, baths: 6, area: 7200, yearBuilt: 2024,
    type: 'penthouse', status: 'available', featured: true,
    images: [img('1600607688969-a5bfcd646154'), img('1600607687920-4e2a09cf159d'), img('1616486338812-3dadae4b4ace')],
    description: 'A duplex sky villa at 600 feet with a cantilevered infinity pool, sky garage with turntable lift, and interiors in basalt, bronze and silk. Marina, city and sea views from every room.',
    amenities: ['Sky Garage', 'Infinity Pool L59', 'Duplex Layout', 'Private Lobby', 'Butler Service'],
    agentId: 'a3', coordinates: { x: 76, y: 62 }, views: 16330, postedAt: '2026-11-15',
  },
];

export const SEED_LEADS: Lead[] = [
  { id: 'ld-01', name: 'Marcus Whitfield', email: 'm.whitfield@outlook.com', phone: '+1 212 555 0147', listingId: 'ae-002', message: 'Requesting a private evening viewing of The Meridian Penthouse. Cash buyer, represented by family office.', status: 'offer', createdAt: '2026-11-24' },
  { id: 'ld-02', name: 'Sofia Lindqvist', email: 'sofia.l@norcap.se', phone: '+46 8 555 0122', listingId: 'ae-005', message: 'Interested in The Alpine Meridian. Would like documentation on the restoration and heating costs.', status: 'viewing', createdAt: '2026-11-28' },
  { id: 'ld-03', name: 'Raj Mehta', email: 'raj.mehta@meridiancap.in', phone: '+91 22 5550 881', listingId: 'ae-004', message: 'Seeking a waterfront villa in Dubai for Q1 relocation. Budget up to 22M USD.', status: 'contacted', createdAt: '2026-12-01' },
  { id: 'ld-04', name: 'Elena Rossi', email: 'elena.rossi@fastmail.it', phone: '+39 02 5550 199', listingId: 'ae-007', message: 'We sold our hotel group and are looking for a Lake Como residence. Villa Aurelia looks ideal — is the boathouse lift permitted for a Riva?', status: 'new', createdAt: '2026-12-04' },
  { id: 'ld-05', name: 'James Okonkwo', email: 'j.okonkwo@londonmail.co.uk', phone: '+44 7700 900123', listingId: null, message: 'Looking for a London mansion in the 25–35M range. Kensington Crescent preferred; discretion essential.', status: 'new', createdAt: '2026-12-06' },
  { id: 'ld-06', name: 'Hana Kobayashi', email: 'hana.k@gmail.com', phone: '+81 3 5550 771', listingId: 'ae-010', message: 'Considering Kyoto Garden House as a part-time residence. Questions about management during absence.', status: 'closed', createdAt: '2026-11-05' },
];

export const ACTIVITY: ActivityItem[] = [
  { id: 'ac-1', text: 'New listing published — The Obsidian Sky Villa, Singapore', time: '2h ago', kind: 'listing' },
  { id: 'ac-2', text: 'Offer received — The Meridian Penthouse ($28.4M, +4.7%)', time: '5h ago', kind: 'sale' },
  { id: 'ac-3', text: 'New inquiry — Elena Rossi re: Villa Aurelia', time: '8h ago', kind: 'lead' },
  { id: 'ac-4', text: 'Viewing completed — The Alpine Meridian (S. Lindqvist)', time: '1d ago', kind: 'lead' },
  { id: 'ac-5', text: 'Listing went under offer — Bosphorus Pearl', time: '2d ago', kind: 'sale' },
  { id: 'ac-6', text: 'Portfolio sync completed — 12 listings, 6 markets', time: '2d ago', kind: 'system' },
];

export const MARKET_TICKER = [
  'Côte d’Azur villas +6.2% YoY', 'Manhattan penthouses median $19.4M', 'Dubai waterfront volume +18%', 'Lake Como inventory at 11-year low',
  'St. Moritz prime €/m² stable', 'Palm Beach compounds avg. 41 days on market', 'Kyoto heritage homes +9.1%', 'Singapore sky villas +7.4% QoQ',
];

export const REVENUE_SERIES = [
  { month: 'Jul', revenue: 4.1, listings: 38 }, { month: 'Aug', revenue: 5.6, listings: 44 },
  { month: 'Sep', revenue: 4.9, listings: 41 }, { month: 'Oct', revenue: 7.2, listings: 52 },
  { month: 'Nov', revenue: 9.8, listings: 61 }, { month: 'Dec', revenue: 12.4, listings: 68 },
];

export const TRAFFIC_SERIES = [
  { day: 'Mon', views: 4200 }, { day: 'Tue', views: 5100 }, { day: 'Wed', views: 4700 },
  { day: 'Thu', views: 6900 }, { day: 'Fri', views: 8200 }, { day: 'Sat', views: 11400 }, { day: 'Sun', views: 9800 },
];

export const INQUIRIES_BY_MARKET = [
  { name: 'Europe', value: 46 }, { name: 'Middle East', value: 22 }, { name: 'Americas', value: 18 }, { name: 'Asia-Pacific', value: 14 },
];

export const fmtPrice = (n: number) =>
  '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });

export const fmtCompact = (n: number) =>
  n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `$${(n / 1e3).toFixed(0)}K` : `$${n}`;
