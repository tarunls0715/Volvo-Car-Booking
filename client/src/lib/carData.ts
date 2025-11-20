import { Car } from "@shared/schema";

// Import car images
import xc90Hero from "@assets/generated_images/volvo_xc90_hero_shot.png";
import xc60Catalog from "@assets/generated_images/volvo_xc60_catalog_view.png";
import s90Side from "@assets/generated_images/volvo_s90_side_view.png";
import ex90Rear from "@assets/generated_images/volvo_ex90_rear_view.png";
import interiorDash from "@assets/generated_images/volvo_luxury_interior_dashboard.png";
import seatDetail from "@assets/generated_images/volvo_front_seat_detail.png";
import infotainment from "@assets/generated_images/volvo_infotainment_screen_closeup.png";
import wheelDetail from "@assets/generated_images/volvo_wheel_detail_shot.png";

export const carData: Car[] = [
  {
    id: "xc90-recharge",
    name: "XC90 Recharge",
    tagline: "Our flagship SUV. Electrified.",
    type: "electric",
    price: 89950,
    image: xc90Hero,
    gallery: [xc90Hero, xc60Catalog, s90Side, wheelDetail],
    interiorImages: [interiorDash, seatDetail, infotainment],
    description: "The Volvo XC90 Recharge combines luxury, versatility and electrification in our most awarded SUV. With seating for seven and a plug-in hybrid powertrain, it's designed for families who refuse to compromise.",
    keyFeatures: [
      "Plug-in Hybrid Electric Vehicle (PHEV)",
      "7-Seater Luxury SUV",
      "455 HP Combined Power",
      "Advanced Pilot Assist",
      "Bowers & Wilkins Premium Sound",
      "Panoramic Sunroof"
    ],
    specifications: {
      performance: [
        { label: "Engine", value: "2.0L Turbo + Supercharged + Electric Motor" },
        { label: "Power Output", value: "455 HP" },
        { label: "0-60 mph", value: "5.3 seconds" },
        { label: "Electric Range", value: "35 miles" },
        { label: "Fuel Economy", value: "55 MPGe combined" }
      ],
      safety: [
        { label: "City Safety", value: "Collision Avoidance Technology" },
        { label: "Pilot Assist", value: "Semi-Autonomous Driving" },
        { label: "BLIS", value: "Blind Spot Information System" },
        { label: "Run-off Road Mitigation", value: "Standard" },
        { label: "Cross Traffic Alert", value: "With Auto Brake" }
      ],
      technology: [
        { label: "Infotainment", value: "9-inch Sensus Touchscreen" },
        { label: "Digital Display", value: "12.3-inch Driver Display" },
        { label: "Smartphone Integration", value: "Apple CarPlay & Android Auto" },
        { label: "Navigation", value: "Premium Navigation Pro" },
        { label: "Sound System", value: "Bowers & Wilkins 19-Speaker" }
      ],
      dimensions: [
        { label: "Length", value: "194.9 inches" },
        { label: "Width", value: "76.5 inches" },
        { label: "Height", value: "69.9 inches" },
        { label: "Wheelbase", value: "117.5 inches" },
        { label: "Cargo Capacity", value: "85.7 cu ft" }
      ]
    }
  },
  {
    id: "xc60-recharge",
    name: "XC60 Recharge",
    tagline: "Perfectly sized luxury.",
    type: "suv",
    price: 56950,
    image: xc60Catalog,
    gallery: [xc60Catalog, xc90Hero, ex90Rear, wheelDetail],
    interiorImages: [interiorDash, seatDetail, infotainment],
    description: "The Volvo XC60 Recharge is our most popular SUV, offering the perfect balance of size, luxury and performance. With refined Scandinavian design and advanced safety features, it's the ideal companion for modern life.",
    keyFeatures: [
      "Plug-in Hybrid Technology",
      "5-Seater Premium SUV",
      "415 HP Combined Output",
      "Advanced Air Suspension",
      "Harman Kardon Sound System",
      "Leather-Free Interior Options"
    ],
    specifications: {
      performance: [
        { label: "Engine", value: "2.0L Turbo + Supercharged + Electric" },
        { label: "Power Output", value: "415 HP" },
        { label: "0-60 mph", value: "4.9 seconds" },
        { label: "Electric Range", value: "32 miles" },
        { label: "Fuel Economy", value: "57 MPGe combined" }
      ],
      safety: [
        { label: "IntelliSafe", value: "Comprehensive Safety Suite" },
        { label: "Auto Emergency Braking", value: "With Pedestrian Detection" },
        { label: "Lane Keeping Aid", value: "Active Lane Centering" },
        { label: "Rear Collision Warning", value: "Standard" },
        { label: "Driver Alert Control", value: "Fatigue Detection" }
      ],
      technology: [
        { label: "Infotainment", value: "9-inch Vertical Touchscreen" },
        { label: "Digital Cockpit", value: "12.3-inch Instrument Cluster" },
        { label: "Voice Control", value: "Natural Voice Commands" },
        { label: "Wireless Charging", value: "Qi-Compatible" },
        { label: "4-Zone Climate", value: "Individual Temperature Control" }
      ],
      dimensions: [
        { label: "Length", value: "184.6 inches" },
        { label: "Width", value: "74.9 inches" },
        { label: "Height", value: "65.9 inches" },
        { label: "Wheelbase", value: "112.8 inches" },
        { label: "Cargo Capacity", value: "63.3 cu ft" }
      ]
    }
  },
  {
    id: "s90-sedan",
    name: "S90 Sedan",
    tagline: "Executive elegance redefined.",
    type: "sedan",
    price: 54950,
    image: s90Side,
    gallery: [s90Side, xc90Hero, xc60Catalog, wheelDetail],
    interiorImages: [interiorDash, seatDetail, infotainment],
    description: "The Volvo S90 represents the pinnacle of Scandinavian luxury sedan design. With flowing lines, premium materials and whisper-quiet cabin, it delivers a first-class experience for drivers and passengers alike.",
    keyFeatures: [
      "Luxury Executive Sedan",
      "Turbocharged Performance",
      "Air Suspension with Adaptive Damping",
      "Nappa Leather Interior",
      "Advanced Climate Control",
      "Heads-Up Display"
    ],
    specifications: {
      performance: [
        { label: "Engine", value: "2.0L Turbocharged I4" },
        { label: "Power Output", value: "316 HP" },
        { label: "0-60 mph", value: "5.8 seconds" },
        { label: "Top Speed", value: "130 mph (limited)" },
        { label: "Fuel Economy", value: "27 MPG combined" }
      ],
      safety: [
        { label: "City Safety", value: "Collision Prevention Suite" },
        { label: "Pilot Assist II", value: "Adaptive Cruise Control" },
        { label: "360° Camera", value: "Surround View Monitoring" },
        { label: "Park Assist", value: "Automatic Parking" },
        { label: "Road Sign Information", value: "Real-Time Display" }
      ],
      technology: [
        { label: "Infotainment", value: "9-inch Touchscreen" },
        { label: "Digital Display", value: "12.3-inch Active TFT" },
        { label: "Connectivity", value: "Apple CarPlay & Android Auto" },
        { label: "Premium Audio", value: "Bowers & Wilkins" },
        { label: "Volvo On Call", value: "Connected Services" }
      ],
      dimensions: [
        { label: "Length", value: "195.4 inches" },
        { label: "Width", value: "74.9 inches" },
        { label: "Height", value: "56.9 inches" },
        { label: "Wheelbase", value: "116.9 inches" },
        { label: "Trunk Capacity", value: "17.9 cu ft" }
      ]
    }
  },
  {
    id: "ex90-electric",
    name: "EX90 Electric",
    tagline: "The future of electric luxury.",
    type: "electric",
    price: 79950,
    image: ex90Rear,
    gallery: [ex90Rear, xc90Hero, xc60Catalog, wheelDetail],
    interiorImages: [interiorDash, seatDetail, infotainment],
    description: "The fully electric Volvo EX90 represents our vision for the future. With cutting-edge LiDAR technology, bi-directional charging and a luxurious Scandinavian interior, it's our safest and most technologically advanced SUV yet.",
    keyFeatures: [
      "Fully Electric SUV",
      "7-Seater Configuration",
      "LiDAR & AI Technology",
      "300+ Mile Range",
      "Bi-Directional Charging",
      "Sustainable Materials"
    ],
    specifications: {
      performance: [
        { label: "Motor", value: "Dual Electric Motors" },
        { label: "Power Output", value: "510 HP" },
        { label: "0-60 mph", value: "4.7 seconds" },
        { label: "Range", value: "310 miles (EPA est.)" },
        { label: "Charging", value: "10-80% in 30 min (DC fast)" }
      ],
      safety: [
        { label: "LiDAR Sensor", value: "Autonomous-Ready Technology" },
        { label: "DUS Sensors", value: "Driver Understanding System" },
        { label: "Collision Avoidance", value: "Next-Gen City Safety" },
        { label: "Door Opening Alert", value: "Prevents Cyclist Collisions" },
        { label: "Safety Shield", value: "360° Protection Zone" }
      ],
      technology: [
        { label: "Infotainment", value: "14.5-inch Centerscreen" },
        { label: "Digital Cockpit", value: "Full-Width Display" },
        { label: "Google Built-In", value: "Native Android Integration" },
        { label: "5G Connectivity", value: "Over-the-Air Updates" },
        { label: "Augmented Reality HUD", value: "Windshield Display" }
      ],
      dimensions: [
        { label: "Length", value: "201.0 inches" },
        { label: "Width", value: "77.6 inches" },
        { label: "Height", value: "70.7 inches" },
        { label: "Wheelbase", value: "122.4 inches" },
        { label: "Cargo Capacity", value: "90 cu ft" }
      ]
    }
  }
];

export const dealerships = [
  "Volvo Cars Manhattan",
  "Volvo Cars Beverly Hills",
  "Volvo Cars Chicago",
  "Volvo Cars Miami",
  "Volvo Cars Seattle"
];
