export type DestinationCategory =
  | 'Nature & Wildlife'
  | 'Attractions & Heritage'
  | 'Food & Nightlife'
  | 'Hotels & Stays';

export interface VisitorReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Destination {
  id: string;
  name: string;
  category: DestinationCategory;
  rating: number;
  reviewCount: number;
  hours: string;
  distanceKm: number;
  distanceLabel: string;
  coordinatesLabel: string;
  entryFee: string;
  bestTime: string;
  image: string;
  description: string;
  longDescription: string;
  tip: string;
  highlights: string[];
  amenities: string[];
  reviews: VisitorReview[];
  mapX: number;
  mapY: number;
  defaultSaved: boolean;
}

export interface ItineraryRoute {
  id: string;
  name: string;
  badge: string;
  bestFor: string;
  categoryFocus: DestinationCategory | 'all';
  description: string;
  stopIds: string[];
  estimatedDuration: string;
}

export interface NakuruEvent {
  id: string;
  title: string;
  dateLabel: string;
  venue: string;
  category: 'Sports' | 'Nature' | 'Music & Food' | 'Culture';
  summary: string;
}

export interface TravelGuide {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDLAhvaOjrdapMzMkLStyb_ksdkV_iP0VQg4xsU--6I_qC-qSnr_PJHl5fUkZa2riFBBgyyTBuRR0TCfDQSJDwqi4-WJ-54LHRPKDczjG3PYhAkLyJJus8EBBCKMkZbOpnBaUghC5UhZn-VNgwCx0BBm2IsEciMYC3rB-MADOrX5T7RSrz_v3mXWZFgDs_RKtPJSz2_26gL-QkNYe1PoKZ2-c5CgaFh4uvcWYica6Ngf1sxPvKQ4L031PUg';

export const DESTINATIONS: Destination[] = [
  {
    id: 'lake-nakuru',
    name: 'Lake Nakuru National Park',
    category: 'Nature & Wildlife',
    rating: 4.9,
    reviewCount: 412,
    hours: '06:00 – 18:00',
    distanceKm: 4,
    distanceLabel: '4 km from CBD',
    coordinatesLabel: '0.3667° S, 36.0833° E',
    entryFee: 'KSh 860 Citizens / $60 Non-Residents (eCitizen)',
    bestTime: '06:30 – 10:00 & 16:00 – 18:00',
    image: HERO_IMAGE,
    description:
      'Iconic Rift Valley soda lake sanctuary famous for black and white rhinos, Rothschild giraffes, flamingos, and Baboon Cliff.',
    longDescription:
      'Ringed by yellow-barked acacia woodlands and rocky escarpments just minutes from Nakuru City, Lake Nakuru National Park is Kenya’s premier rhino sanctuary. Visitors encounter white and black rhinos grazing along the shoreline flats, endangered Rothschild giraffes, tree-climbing lions, pelicans, and seasonal flocks of lesser flamingos, crowned by sweeping views from Baboon Cliff and Out of Africa Lookout.',
    tip: 'Enter via Main Gate before 07:00 for active lion prides along the acacia shoreline and clear views from Out of Africa Lookout.',
    highlights: [
      'Baboon Cliff & Lion Hill panoramic viewpoints',
      'Black and white rhino conservation sanctuary',
      'Makalia Falls seasonal woodland trail',
      'Over 450 recorded bird species',
    ],
    amenities: ['eCitizen Gate Entry', 'Picnic Sites', '4x4 Safari Tracks', 'Restrooms at Main Gate'],
    reviews: [
      {
        id: 'rev-ln-1',
        author: 'Wanjiku Mwangi',
        origin: 'Nairobi',
        rating: 5,
        date: 'November 2026',
        comment: 'Saw four white rhinos near the southern marshes before 8 AM and had breakfast overlooking the lake from Baboon Cliff.',
      },
      {
        id: 'rev-ln-2',
        author: 'Daniel Kiprop',
        origin: 'Eldoret',
        rating: 5,
        date: 'October 2026',
        comment: 'Roads around the lakefront are smooth even for compact SUVs during dry months. Keep your eCitizen QR ready at Lanet Gate.',
      },
    ],
    mapX: 41,
    mapY: 66,
    defaultSaved: true,
  },
  {
    id: 'menengai-crater',
    name: 'Menengai Crater',
    category: 'Nature & Wildlife',
    rating: 4.8,
    reviewCount: 268,
    hours: '06:00 – 18:30',
    distanceKm: 10,
    distanceLabel: '10 km north',
    coordinatesLabel: '0.2000° S, 36.0667° E',
    entryFee: 'KSh 200 Citizens / KSh 600 Non-Residents',
    bestTime: '07:00 – 11:00 or 16:00 Sunset',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCESuWEB9gFAxf4tN-WPi7wq2ElZ32VYY0iZ1MO-MLuwegKshhkFj-qf5DpJSBmqacaALxIuFI0xwqqLwdsHeejHuQ2pChcE8vXUKP9J1Vuye-8bE78h8pP-1X2ad073cvZDflO8pbcVDHqgLldZJvZPy-FMXFtc4fLRQjrtxOWnIN-fG6P-zDDlMt8QXY9ytb0dp_PVxnuzwfyYOwmIolGyLB52nI1vrbSItvl5eM0xLfTl4olzwYGxWzFNIG8qw',
    description:
      'Massive dormant shield volcano with a 12 km wide caldera, geothermal vents, and panoramic views across Nakuru and Lake Bogoria.',
    longDescription:
      'Rising 2,272 meters above sea level on the northern edge of Nakuru City, Menengai Crater is one of the largest preserved volcanic calderas in the world. From the stone viewpoint monument at the rim, you can gaze across the lush, lava-sculpted caldera floor, spot steam plumes from Kenya’s geothermal wells, or hike down with a Kenya Forest Service guide to explore Mau Mau caves.',
    tip: 'Hire a registered KFS guide at the viewpoint gate for the descent trail to the caldera caves; carry water and sun protection.',
    highlights: [
      '12 km volcanic caldera rim overlook',
      'Guided descent to Mau Mau historical caves',
      'Viewpoint signpost marking global distances',
      'Breezy highland picnic & cycling terrain',
    ],
    amenities: ['KFS Guided Hikes', 'Rim Parking', 'Viewpoint Stalls', 'Shaded Bandas'],
    reviews: [
      {
        id: 'rev-mc-1',
        author: 'Brian Ochieng',
        origin: 'Kisumu',
        rating: 5,
        date: 'November 2026',
        comment: 'Morning mist lifting out of the caldera floor is unforgettable. Takes about 2.5 hours round-trip if you hike down.',
      },
      {
        id: 'rev-mc-2',
        author: 'claire_h',
        origin: 'London',
        rating: 4,
        date: 'September 2026',
        comment: 'Stunning views all the way toward Lake Nakuru. Wear sturdy trail shoes if going down past the rim.',
      },
    ],
    mapX: 44,
    mapY: 22,
    defaultSaved: true,
  },
  {
    id: 'lord-egerton-castle',
    name: 'Lord Egerton Castle',
    category: 'Attractions & Heritage',
    rating: 4.7,
    reviewCount: 195,
    hours: '08:00 – 17:00',
    distanceKm: 14,
    distanceLabel: '14 km west (Ngata)',
    coordinatesLabel: '0.2589° S, 35.9936° E',
    entryFee: 'KSh 300 Citizens / KSh 1,000 Non-Residents',
    bestTime: '09:30 – 15:30',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCZY0JRmSWYncqz16RIbdcIUH9gIcKtfpiRo8jnLWUy4wFH_IHUgEw7FF3gFlhEU2sKA_f0X2IUXWRI_L8YLJtu7kHJ_N8Rz81yCsVfV7b1yRocwK-DJrqdU8TJwCj5uK7R5FDe0ftLmKv4tcG9MV4p4TQvzX4mNtLmxUxVabA54e-qXDcKSV8CK9PawNO7rFyCJAyt4kkzk2H-VcGNtY7CmFiP3GrLQZozkN4lS_zy3VAaZqSFo6U25AwFPg',
    description:
      'Grand 1938 stone Tudor-style mansion featuring 52 rooms, dark-wood paneling, and expansive manicured lawns.',
    longDescription:
      'Built between 1938 and 1954 by Baron Maurice Egerton on his 100-acre Ngata estate, Lord Egerton Castle stands as one of Kenya’s most intriguing architectural landmarks. Crafted from locally quarried grey stone with teak paneling, a pipe organ hall, and sweeping verandas, the fortress-like mansion is surrounded by jacaranda-lined lawns popular for heritage tours and photography.',
    tip: 'Book the guided interior tour on arrival to hear the full story of Maurice Egerton and photograph the cedar-lined ballroom.',
    highlights: [
      '52-room 1930s Tudor-revival stone mansion',
      'Original dark-room, pipe organ alcove & grand staircase',
      'Expansive jacaranda & acacia manicured grounds',
      'Curated historical tour by Egerton University docents',
    ],
    amenities: ['Guided Tours', 'Picnic Lawns', 'On-site Parking', 'Craft Kiosk'],
    reviews: [
      {
        id: 'rev-le-1',
        author: 'Mercy Chebet',
        origin: 'Nakuru',
        rating: 5,
        date: 'October 2026',
        comment: 'The docent storytelling brings the 1940s Rift Valley history alive. The upstairs balcony view over Ngata is serene.',
      },
    ],
    mapX: 16,
    mapY: 46,
    defaultSaved: false,
  },
  {
    id: 'hyrax-hill',
    name: 'Hyrax Hill Museum',
    category: 'Attractions & Heritage',
    rating: 4.6,
    reviewCount: 154,
    hours: '09:30 – 18:00',
    distanceKm: 4,
    distanceLabel: '4 km east',
    coordinatesLabel: '0.2839° S, 36.1056° E',
    entryFee: 'KSh 200 Citizens / KSh 500 Non-Residents',
    bestTime: '09:30 – 13:00',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCY8NkAnn-kRvGOLFt4ZqQAxAM5YedH_LN1tqjS0N1-8hEi6Zgd5eB3nQ9Vyy339eAIV8sbBFUrCR99BuwD_pNRIDJAKX76vB91Oi2F9cEJd3xZjeVIvR7JTjpCgLJZeRfNm1HeKbPBc6Sz3FDI5zOhZ-pxBqG_qflBQAbQq9v32HhiF1CWP9oL5LUhWdPLW4IIZjG5eT9kaEqRoB7qioZuls9qHj6av1aX7Y7hwr0Q6u923AIzK55_93E',
    description:
      'Prehistoric archaeological site preserving Neolithic and Iron Age settlements, ancient Bao game boards, and a tortoise sanctuary.',
    longDescription:
      'Discovered in 1926 and excavated by Mary Leakey, Hyrax Hill is a National Museums of Kenya heritage reserve sitting on a rocky spur overlooking Lake Nakuru. Walk between open-air Iron Age stone enclosures, carved rock Bao game boards, Neolithic burial mounds, and a quiet tortoise sanctuary before climbing to the hilltop summit.',
    tip: 'Climb the rocky outcrop behind the Iron Age village for a breezy 360-degree view of Lake Nakuru and Menengai Crater.',
    highlights: [
      'Excavated Iron Age stone-walled enclosures',
      'Ancient rock-carved Bao (Mancala) boards',
      'Museum gallery with Rift Valley obsidian tools',
      'Summit trail overlooking Lake Nakuru',
    ],
    amenities: ['NMK Museum Gallery', 'Guided Trail', 'Tortoise Sanctuary', 'Shaded Seating'],
    reviews: [
      {
        id: 'rev-hh-1',
        author: 'Samuel Kamau',
        origin: 'Naivasha',
        rating: 5,
        date: 'September 2026',
        comment: 'An underrated gem right off the highway. Quiet, well-kept, and the hilltop breeze is wonderful at midday.',
      },
    ],
    mapX: 56,
    mapY: 42,
    defaultSaved: false,
  },
  {
    id: 'kariandusi-museum',
    name: 'Kariandusi Museum',
    category: 'Attractions & Heritage',
    rating: 4.5,
    reviewCount: 112,
    hours: '09:30 – 18:00',
    distanceKm: 32,
    distanceLabel: '32 km east (Gilgil)',
    coordinatesLabel: '0.4536° S, 36.2842° E',
    entryFee: 'KSh 200 Citizens / KSh 500 Non-Residents',
    bestTime: '09:30 – 12:30',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrACjoudmNo6Eg6v5hbJ_cIJiKp1saPjOWVeXApxbFWlLlBFHIHEBji-BNWzakC7R-hE4cqS32Pnwvc75mdNEfJsLtzqkEwaV-7QogxkNSQMwpWf7Txvr7770DJqV31o05Py6O9X2Ty1vDX1axMN7D42cXxV9MNS3ntRl970shtYhvI9pICkoKcs7zfZMBk70bxKRPeJKW1rO1Rs74dQDcXYsaJJVbWUQD3Yoh1yW_cGRR-vcxl-usTruOc',
    description:
      'One of East Africa’s first Lower Paleolithic sites, showcasing obsidian hand-axes in situ beneath towering diatomite cliffs.',
    longDescription:
      'Nestled beside white diatomite cliffs along the Nakuru–Gilgil corridor, Kariandusi Prehistoric Site dates back over 700,000 years. Louis Leakey uncovered hundreds of Acheulean hand-axes and cleavers left along an ancient lakeshore here. Today, shaded walkways guide visitors past preserved excavation trenches and a bright archaeological museum.',
    tip: 'Pair this morning stop with Lake Elementaita just 10 minutes away; the museum trail is shaded and easy to walk.',
    highlights: [
      'In-situ Acheulean hand-axe excavation trenches',
      'Striking white diatomite canyon cliffs',
      'Obsidian blade & fossil exhibits',
      'Quick 10-minute hop to Lake Elementaita',
    ],
    amenities: ['Shaded Walkways', 'Museum Guide', 'Parking Bay', 'Nature Trail'],
    reviews: [
      {
        id: 'rev-km-1',
        author: 'Amina Hassan',
        origin: 'Mombasa',
        rating: 4,
        date: 'August 2026',
        comment: 'Seeing obsidian tools sitting right in the ancient riverbed strata is extraordinary. Easy stop right off the A104.',
      },
    ],
    mapX: 82,
    mapY: 60,
    defaultSaved: false,
  },
  {
    id: 'lake-elementaita',
    name: 'Lake Elementaita',
    category: 'Nature & Wildlife',
    rating: 4.8,
    reviewCount: 289,
    hours: 'Open 24h',
    distanceKm: 28,
    distanceLabel: '28 km southeast',
    coordinatesLabel: '0.4436° S, 36.2450° E',
    entryFee: 'Free shoreline access / KSh 500 Kekopey Springs',
    bestTime: '06:00 – 09:00 & 17:00 – 18:30',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcV6ijJQIr5D1ApIRBVAsvHSI-t0WeEO843-04S969tSdkbQIAgFllVPDTcSjwCvpfIU0vhvbHNQh0Oq-HhJZ2kkp9jY84aaW-O3-fnhWzOLqNy0fpDnI_3ML54Xigg6ZAIWkc-tkWw2s3qG4CP9gnZ0jfRITtQ-NJ7kTasenbN3HlfIQ7iINk2TErBSBzrdpEl00H9XsAmEQoNXCc51COzHX-6xuoIlOMPEyMTi8Kgc5ptGArhFdXC_-eNfjIWmc',
    description:
      'UNESCO-listed alkaline lake framed by the Sleeping Warrior volcanic ridge, hosting pelicans, flamingos, and lakeside hot springs.',
    longDescription:
      'Part of the Kenya Lake System UNESCO World Heritage Site, Lake Elementaita is celebrated for mirror-still morning waters, flocks of Great White Pelicans, and the iconic silhouette of the Sleeping Warrior hill across the horizon. Adjacent Soysambu Conservancy and the warm Kekopey mineral springs make it a favorite sunrise and sundowner destination.',
    tip: 'Visit Kekopey Hot Springs at dawn or late afternoon when mist rises off the mineral pools and birdlife is most active.',
    highlights: [
      'UNESCO World Heritage alkaline lake',
      'Kekopey geothermal hot springs',
      'Sleeping Warrior ridge golden-hour views',
      'Pelican & flamingo foraging flats',
    ],
    amenities: ['Lakeside Lodges', 'Hot Springs Access', 'Birding Trails', 'Local Tilapia Grills'],
    reviews: [
      {
        id: 'rev-lelem-1',
        author: 'Grace Muthoni',
        origin: 'Nakuru',
        rating: 5,
        date: 'November 2026',
        comment: 'Golden hour reflected against the Sleeping Warrior hill is pure magic. Much quieter than Naivasha on weekends.',
      },
    ],
    mapX: 84,
    mapY: 80,
    defaultSaved: false,
  },
  {
    id: 'taidys-nakuru-nightlife',
    name: 'Taidy’s & Kenyatta Ave',
    category: 'Food & Nightlife',
    rating: 4.6,
    reviewCount: 341,
    hours: '11:00 – 02:00',
    distanceKm: 1,
    distanceLabel: '1 km (Nakuru CBD)',
    coordinatesLabel: '0.2833° S, 36.0667° E',
    entryFee: 'Avg. KSh 1,200 – 2,500 per person',
    bestTime: '18:30 – 00:30 (Fri–Sun)',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDInd1RaS8VtaDdB5FdtwgyXLY9i3zX9HKR6vgrxDXAsZpw2ohl5-L3PaEMyLMAAutXbAY7X7AzkbtY-FvWDshdCVX6jDmohEkHtniNIKyxAV-VK839DmTaSE6hHb4VCvFZCZq5kb7VhrrH_HOg0FpiHM-aNzB44wMBkuZOYJIvU9QFTIDwlFgPjhVz3X6wbFkZBmxSPQQKdthmmu2eRPGJCeoI7Rl9HCVW-zfBK006k8mvwYLRdrkJ5T0lVy3DZQ',
    description:
      'Nakuru’s signature evening dining and lounge strip serving charcoal-grilled nyama choma, craft cocktails, and weekend live DJs.',
    longDescription:
      'No trip to "Nak Vegas" is complete without experiencing Nakuru’s legendary hospitality after dark. Centered around Taidy’s and neighboring lounges along Kenyatta Avenue and Milimani, this lively district pairs sizzling Rift Valley goat nyama choma, crispy bhajias, and chilled Kenyan brews with open-air terraces, Mugithi nights, and curated DJ sets.',
    tip: 'Arrive before 19:30 on Fridays for terrace seating; order wet-fry mbuzi choma with ugali and kachumbari.',
    highlights: [
      'Charcoal-grilled Rift Valley mbuzi choma',
      'Open-air evening terraces & rooftop vibes',
      'Weekend live acoustic & DJ lineups',
      'Central walkable CBD & Milimani access',
    ],
    amenities: ['Terrace Dining', 'Live Music', 'Valet & Secure Parking', 'M-Pesa & Cards'],
    reviews: [
      {
        id: 'rev-tn-1',
        author: 'Kevin Njoroge',
        origin: 'Nairobi',
        rating: 5,
        date: 'November 2026',
        comment: 'The real Nak Vegas energy! Best wet-fry choma after leaving Lake Nakuru park at 6 PM.',
      },
    ],
    mapX: 47,
    mapY: 40,
    defaultSaved: false,
  },
  {
    id: 'sarova-woodlands',
    name: 'Sarova Woodlands Hotel',
    category: 'Hotels & Stays',
    rating: 4.7,
    reviewCount: 224,
    hours: 'Open 24h',
    distanceKm: 3,
    distanceLabel: '3 km east (Milimani)',
    coordinatesLabel: '0.2892° S, 36.0850° E',
    entryFee: 'Rooms from KSh 16,500 / Courtyard Dining Walk-in',
    bestTime: 'Year-round · Sunday Poolside Brunch',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCKjeKk6mTfEi1lC_Iz-p6Hi8U4NrjQ0RcekanR51yfB7Ko-S7wK50eSs10xwp3QJS-LnNd-EZgFBF6AszXzG_jEhvxID0DtGhNNG4rD702xKbdEf0AMwdQifAklRHnsj396BIO5JIx7bGivpTf21EtMTuq_cv3dTkNIvXWfIRGZAPRx-wDyrMSCG8UhNujZSg_qyjTbKRnnnRqKOE1rZlFk7FuTRndK_qK7p8UhFhAIF5rzILWKgdsjmHiSniyrhA',
    description:
      'Lush woodland retreat in Milimani offering tranquil courtyard dining, spa treatments, and quick access to Lake Nakuru.',
    longDescription:
      'Tucked beneath mature fever trees in Nakuru’s leafy Milimani neighborhood, Sarova Woodlands Hotel & Spa blends safari lodge serenity with urban convenience. Just 5 minutes from the State House road and 10 minutes from Lake Nakuru National Park gates, it features the Courtyard Restaurant, Leather Bar, landscaped pool gardens, and modern suites.',
    tip: 'Non-residents can book the poolside brunch or evening courtyard dinner even without an overnight stay.',
    highlights: [
      'Leafy Milimani woodland garden setting',
      'Courtyard Restaurant & Leather Bar',
      'Heated outdoor pool & spa pavilion',
      '10-minute transfer to Lake Nakuru Main Gate',
    ],
    amenities: ['Pool & Spa', 'All-Day Dining', 'High-Speed Wi-Fi', 'Safari Desk'],
    reviews: [
      {
        id: 'rev-sw-1',
        author: 'Esther Wambui',
        origin: 'Thika',
        rating: 5,
        date: 'October 2026',
        comment: 'Quiet, green, and super polished service. Ideal base for early morning game drives into Lake Nakuru.',
      },
    ],
    mapX: 52,
    mapY: 48,
    defaultSaved: false,
  },
];

export const ITINERARIES: ItineraryRoute[] = [
  {
    id: 'dawn-safari-crater',
    name: 'Dawn Safari & Crater Rim',
    badge: 'FULL DAY · 06:00 START',
    bestFor: 'Best for wildlife & views',
    categoryFocus: 'Nature & Wildlife',
    estimatedDuration: '10 hours',
    description:
      'Enter Lake Nakuru Main Gate at sunrise for rhino sightings, climb to Baboon Cliff, then head north to Menengai Crater by 15:00.',
    stopIds: ['lake-nakuru', 'sarova-woodlands', 'menengai-crater'],
  },
  {
    id: 'castles-prehistoric-rift',
    name: 'Castles & Prehistoric Rift',
    badge: 'HALF DAY · 09:00 START',
    bestFor: 'Best for history buffs',
    categoryFocus: 'Attractions & Heritage',
    estimatedDuration: '6 hours',
    description:
      'Tour the 52-room Lord Egerton Castle in Ngata, explore Iron Age ruins at Hyrax Hill Museum, and finish at Kariandusi Museum.',
    stopIds: ['lord-egerton-castle', 'hyrax-hill', 'kariandusi-museum'],
  },
  {
    id: 'nak-vegas-sundowners',
    name: 'Nak Vegas Sundowners',
    badge: 'EVENING · 17:00 START',
    bestFor: 'Best for nightlife & food',
    categoryFocus: 'Food & Nightlife',
    estimatedDuration: '5 hours',
    description:
      'Catch golden hour by Lake Elementaita, dine on sizzling nyama choma along Kenyatta Avenue, and enjoy live DJ sets in Milimani.',
    stopIds: ['lake-elementaita', 'taidys-nakuru-nightlife', 'sarova-woodlands'],
  },
];

export const NAKURU_EVENTS: NakuruEvent[] = [
  {
    id: 'evt-rugby-10s',
    title: 'Great Rift Rugby 10s Weekend',
    dateLabel: 'Apr 10 – Apr 12 · 09:00',
    venue: 'Nakuru Athletic Club, Milimani',
    category: 'Sports',
    summary:
      'Nakuru’s iconic Easter rugby festival drawing clubs from across Kenya alongside live after-parties that earned the city its Nak Vegas nickname.',
  },
  {
    id: 'evt-flamingo-walk',
    title: 'Rift Valley Birding & Flamingo Dawn Walk',
    dateLabel: 'Every Saturday · 06:30',
    venue: 'Lake Nakuru Main Gate & Makalia Trail',
    category: 'Nature',
    summary:
      'Guided sunrise photography and ornithology circuit covering pelicans, lesser flamingos, and woodland raptors.',
  },
  {
    id: 'evt-choma-jazz',
    title: 'Kenyatta Avenue Nyama Choma & Acoustic Night',
    dateLabel: 'Fridays · 18:30 – 23:30',
    venue: 'Taidy’s Terrace & CBD Dining Strip',
    category: 'Music & Food',
    summary:
      'Open-air Rift Valley grill showcase paired with live Kenyan Afro-fusion bands and local craft beverages.',
  },
  {
    id: 'evt-menengai-trail',
    title: 'Menengai Caldera Rim Sunrise Trek',
    dateLabel: 'First Sunday Monthly · 06:00',
    venue: 'Menengai Viewpoint Gate',
    category: 'Culture',
    summary:
      'Community highland hike descending into the 12 km volcanic caldera with local forest rangers and geological storytelling.',
  },
];

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    id: 'guide-getting-there',
    title: 'Getting to & Around Nakuru',
    subtitle: '2.5 hrs northwest of Nairobi via A104',
    points: [
      'Drive the scenic Nakuru–Nairobi A104 highway past the Great Rift Valley Escarpment viewpoint (160 km, approx. 2.5 hours).',
      'Within town, ride-hailing apps, metered taxis, and tuk-tuks easily connect CBD, Milimani, and Hyrax Hill.',
      'For Lake Nakuru National Park, hire a 4x4 safari cruiser or high-clearance SUV, especially during April–May and November rains.',
    ],
  },
  {
    id: 'guide-seasons',
    title: 'Best Time to Visit',
    subtitle: 'Highland climate at 1,850m elevation',
    points: [
      'Dry wildlife months (January–March & June–October) offer crisp mornings, clear Menengai Crater horizons, and easy game viewing.',
      'Evenings drop to 11–14°C thanks to the 1,850m altitude—pack a light fleece or jacket for sundowners and dawn drives.',
      'Flamingo numbers fluctuate naturally with soda lake water levels; Lake Elementaita often hosts large flocks when Nakuru rises.',
    ],
  },
  {
    id: 'guide-park-tips',
    title: 'Park Entry & Local Etiquette',
    subtitle: 'Cashless gates & M-Pesa readiness',
    points: [
      'Kenya Wildlife Service (KWS) gates operate strictly cashless via eCitizen (M-Pesa or card). Generate your QR permit before arriving.',
      'Carry your physical National ID or Passport to qualify for East African Citizen or Resident park rates.',
      'Restaurants and lounges in CBD accept M-Pesa widely; keep small cash notes for KFS caldera guides and roadside fruit stalls.',
    ],
  },
];
