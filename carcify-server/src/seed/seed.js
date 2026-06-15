/**
 * seed.js — Database seeder for the Carcify application.
 * Drops all collections in dependency order, then re-creates 2 users, 45 cars,
 * 16 customization options, 6 showrooms with capabilities, inventory records, and sample rentals.
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');

const User = require('../models/User.model');
const Car = require('../models/Car.model');
const Showroom = require('../models/Showroom.model');
const Inventory = require('../models/Inventory.model');
const Favorite = require('../models/Favorite.model');
const CustomizationOption = require('../models/CustomizationOption.model');
const CustomizationRequest = require('../models/CustomizationRequest.model');
const Rental = require('../models/Rental.model');

const usersData = require('./data/users.data');
const carsData = require('./data/cars.data');
const showroomsData = require('./data/showrooms.data');

const customizationOptions = [
  // Engine / Motor Variants
  { category: 'engine', name: 'High-Performance Exhaust System', description: 'Titanium sports exhaust for improved airflow and an aggressive note. Reduces weight by 7 kg.', compatibleBrands: ['ALL'], priceAdd: 3200 },
  { category: 'engine', name: 'Turbocharger Upgrade Kit', description: 'Upgraded turbocharger delivering 15-20% more boost pressure.', compatibleBrands: ['BMW', 'Audi', 'Porsche', 'Mercedes-Benz'], priceAdd: 7500 },
  { category: 'engine', name: 'V8 to V12 Engine Upgrade', description: 'Full engine transplant replacing V8 with a naturally aspirated V12.', compatibleBrands: ['BMW', 'Mercedes-Benz', 'Bentley'], priceAdd: 28000 },
  { category: 'engine', name: 'Electric Motor Conversion', description: 'Full electrification package converting your ICE to a high-performance EV with 400+ km range.', compatibleBrands: ['ALL'], priceAdd: 55000 },
  // Color & Interior
  { category: 'color_interior', name: 'Matte Black Full Vehicle Wrap', description: 'Premium 3M matte black vinyl wrap. Removable and paint-protective.', compatibleBrands: ['ALL'], priceAdd: 2800 },
  { category: 'color_interior', name: 'Custom Two-Tone Bespoke Paint', description: 'Factory-quality bespoke two-tone paint in any color combination. Hand-applied by master craftsmen.', compatibleBrands: ['ALL'], priceAdd: 5500 },
  { category: 'color_interior', name: 'Alcantara Interior Trim Package', description: 'Full interior re-trim in Alcantara suede on dashboard, door panels, headliner, and steering wheel.', compatibleBrands: ['BMW', 'Mercedes-Benz', 'Ferrari', 'Lamborghini', 'Porsche'], priceAdd: 4200 },
  { category: 'color_interior', name: 'Quilted Nappa Leather Seats', description: 'Diamond-quilted full Nappa leather upholstery with contrast stitching and piping.', compatibleBrands: ['Mercedes-Benz', 'Bentley', 'Rolls-Royce', 'BMW'], priceAdd: 6800 },
  // Performance
  { category: 'performance', name: 'Carbon Fibre Bodykit', description: 'Full carbon fibre aero kit: front splitter, side skirts, rear diffuser, boot spoiler.', compatibleBrands: ['BMW', 'Audi', 'Mercedes-Benz', 'Porsche'], priceAdd: 12000 },
  { category: 'performance', name: 'Track-Ready Aero Package', description: 'Racing-spec aerodynamics with adjustable GT wing, dive planes, and underbody diffuser.', compatibleBrands: ['Porsche', 'Ferrari', 'Lamborghini', 'McLaren'], priceAdd: 9500 },
  { category: 'performance', name: 'Sport Suspension Lowering Kit', description: 'Height-adjustable coilover suspension for improved handling and a sportier stance.', compatibleBrands: ['ALL'], priceAdd: 4800 },
  { category: 'performance', name: 'ECU Remap & Launch Control', description: 'Precision ECU calibration with launch control, flat-shift, and optimized fuel maps.', compatibleBrands: ['BMW', 'Porsche', 'Audi', 'Mercedes-Benz'], priceAdd: 1200 },
  // Wheels & Brakes
  { category: 'wheels_brakes', name: '21-Inch Forged Alloy Wheels', description: 'Lightweight forged alloys in a staggered setup for improved traction and stance.', compatibleBrands: ['ALL'], priceAdd: 5600 },
  { category: 'wheels_brakes', name: 'Carbon Ceramic Brake Kit', description: 'Full carbon ceramic composite brakes — fade-free with 60% weight reduction over steel.', compatibleBrands: ['Porsche', 'Ferrari', 'Lamborghini', 'BMW', 'McLaren'], priceAdd: 14500 },
  { category: 'wheels_brakes', name: 'Air Suspension Upgrade', description: 'Pneumatic self-leveling air suspension with adjustable ride height at the touch of a button.', compatibleBrands: ['Mercedes-Benz', 'Rolls-Royce', 'Bentley', 'BMW'], priceAdd: 8900 },
  { category: 'wheels_brakes', name: 'Brake Caliper Custom Paint', description: 'Powder-coated brake calipers in any color with a Carcify logo.', compatibleBrands: ['ALL'], priceAdd: 800 },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Drop collections in dependency order
    console.log('Clearing existing data...');
    await CustomizationRequest.deleteMany({});
    await Rental.deleteMany({});
    await Inventory.deleteMany({});
    await Favorite.deleteMany({});
    await CustomizationOption.deleteMany({});
    await Car.deleteMany({});
    await Showroom.deleteMany({});
    await User.deleteMany({});
    console.log('All collections cleared');

    // Seed users via model (triggers bcrypt password hash hook)
    console.log('Seeding users...');
    const users = [];
    for (const u of usersData) {
      users.push(await User.create(u));
    }
    console.log(`Created ${users.length} users`);

    // Seed 45 cars
    console.log('Seeding cars...');
    const cars = await Car.insertMany(carsData);
    console.log(`Created ${cars.length} cars`);

    // Seed customization options
    console.log('Seeding customization options...');
    const options = await CustomizationOption.insertMany(customizationOptions);
    console.log(`Created ${options.length} customization options`);

    // Build option lookup by name
    const optByName = {};
    options.forEach((o) => { optByName[o.name] = o._id; });

    // Seed showrooms with capability assignments
    console.log('Seeding showrooms...');
    const showroomCapabilities = [
      // Mumbai — Performance + Brakes specialist
      { optionNames: ['High-Performance Exhaust System', 'Turbocharger Upgrade Kit', 'Carbon Fibre Bodykit', 'Sport Suspension Lowering Kit', '21-Inch Forged Alloy Wheels', 'Carbon Ceramic Brake Kit', 'Brake Caliper Custom Paint', 'ECU Remap & Launch Control'] },
      // Delhi — Color & Interior specialist
      { optionNames: ['Matte Black Full Vehicle Wrap', 'Custom Two-Tone Bespoke Paint', 'Alcantara Interior Trim Package', 'Quilted Nappa Leather Seats', '21-Inch Forged Alloy Wheels', 'Brake Caliper Custom Paint'] },
      // Bangalore — Generalist (engine + performance)
      { optionNames: ['High-Performance Exhaust System', 'Turbocharger Upgrade Kit', 'Sport Suspension Lowering Kit', 'Carbon Fibre Bodykit', 'ECU Remap & Launch Control', 'Custom Two-Tone Bespoke Paint', '21-Inch Forged Alloy Wheels'] },
      // Hyderabad — EV & Modern Tech specialist
      { optionNames: ['Electric Motor Conversion', 'Air Suspension Upgrade', '21-Inch Forged Alloy Wheels', 'Matte Black Full Vehicle Wrap', 'Sport Suspension Lowering Kit'] },
      // Chennai — Ultra premium, supports ALL options
      { optionNames: options.map((o) => o.name) },
      // Pune — Wheels, brakes, and suspension
      { optionNames: ['21-Inch Forged Alloy Wheels', 'Carbon Ceramic Brake Kit', 'Air Suspension Upgrade', 'Brake Caliper Custom Paint', 'Sport Suspension Lowering Kit', 'High-Performance Exhaust System'] },
    ];

    const showroomsToInsert = showroomsData.map((s, i) => ({
      ...s,
      customizationCapabilities: showroomCapabilities[i].optionNames.map((n) => optByName[n]),
    }));
    const showrooms = await Showroom.insertMany(showroomsToInsert);
    console.log(`Created ${showrooms.length} showrooms`);

    // Seed inventory — spread 45 cars across 6 showrooms
    console.log('Seeding inventory...');
    const inventoryData = [
      // Mumbai — BMW, Mercedes, Porsche, Ferrari focus
      { carIdx: 0, showIdx: 0, stock: 2, available: true },   // BMW M5
      { carIdx: 1, showIdx: 0, stock: 1, available: true },   // BMW 7 Series
      { carIdx: 5, showIdx: 0, stock: 3, available: true },   // Mercedes S-Class
      { carIdx: 6, showIdx: 0, stock: 1, available: true },   // AMG GT 63
      { carIdx: 20, showIdx: 0, stock: 2, available: true },  // Porsche 911
      { carIdx: 10, showIdx: 0, stock: 0, available: false }, // Ferrari Roma (out of stock)
      { carIdx: 4, showIdx: 0, stock: 1, available: true },   // BMW i7

      // Delhi — Rolls-Royce, Bentley, Lamborghini specialist
      { carIdx: 30, showIdx: 1, stock: 1, available: true },  // Bentley Continental GT
      { carIdx: 35, showIdx: 1, stock: 1, available: true },  // Rolls-Royce Ghost
      { carIdx: 15, showIdx: 1, stock: 2, available: true },  // Lamborghini Huracán
      { carIdx: 16, showIdx: 1, stock: 1, available: true },  // Lamborghini Urus S
      { carIdx: 5, showIdx: 1, stock: 2, available: true },   // Mercedes S-Class
      { carIdx: 0, showIdx: 1, stock: 1, available: true },   // BMW M5
      { carIdx: 36, showIdx: 1, stock: 1, available: true },  // Rolls-Royce Phantom

      // Bangalore — Audi, Porsche, BMW focus
      { carIdx: 25, showIdx: 2, stock: 3, available: true },  // Audi RS7
      { carIdx: 20, showIdx: 2, stock: 2, available: true },  // Porsche 911
      { carIdx: 21, showIdx: 2, stock: 1, available: true },  // Taycan Turbo S
      { carIdx: 0, showIdx: 2, stock: 2, available: true },   // BMW M5
      { carIdx: 1, showIdx: 2, stock: 3, available: true },   // BMW 7 Series
      { carIdx: 26, showIdx: 2, stock: 1, available: true },  // Audi e-tron GT
      { carIdx: 22, showIdx: 2, stock: 1, available: true },  // Porsche 911 GT3

      // Hyderabad — Electric focus + McLaren
      { carIdx: 21, showIdx: 3, stock: 2, available: true },  // Taycan Turbo S
      { carIdx: 40, showIdx: 3, stock: 1, available: true },  // McLaren 720S
      { carIdx: 11, showIdx: 3, stock: 0, available: false }, // Ferrari SF90 (on order)
      { carIdx: 25, showIdx: 3, stock: 1, available: true },  // Audi RS7
      { carIdx: 7, showIdx: 3, stock: 1, available: true },   // Mercedes EQS
      { carIdx: 4, showIdx: 3, stock: 1, available: true },   // BMW i7
      { carIdx: 38, showIdx: 3, stock: 1, available: true },  // Rolls-Royce Spectre

      // Chennai — Full luxury lineup (ultra-premium)
      { carIdx: 10, showIdx: 4, stock: 2, available: true },  // Ferrari Roma
      { carIdx: 11, showIdx: 4, stock: 1, available: true },  // Ferrari SF90
      { carIdx: 35, showIdx: 4, stock: 1, available: true },  // Rolls-Royce Ghost
      { carIdx: 30, showIdx: 4, stock: 2, available: true },  // Bentley Continental GT
      { carIdx: 40, showIdx: 4, stock: 1, available: true },  // McLaren 720S
      { carIdx: 15, showIdx: 4, stock: 2, available: true },  // Lamborghini Huracán
      { carIdx: 17, showIdx: 4, stock: 1, available: true },  // Lamborghini Revuelto
      { carIdx: 12, showIdx: 4, stock: 1, available: true },  // Ferrari 296 GTB
      { carIdx: 43, showIdx: 4, stock: 1, available: true },  // McLaren GT

      // Pune — Mixed lineup
      { carIdx: 1, showIdx: 5, stock: 2, available: true },   // BMW 7 Series
      { carIdx: 5, showIdx: 5, stock: 1, available: true },   // Mercedes S-Class
      { carIdx: 20, showIdx: 5, stock: 3, available: true },  // Porsche 911
      { carIdx: 25, showIdx: 5, stock: 2, available: true },  // Audi RS7
      { carIdx: 16, showIdx: 5, stock: 1, available: true },  // Lamborghini Urus
      { carIdx: 2, showIdx: 5, stock: 1, available: true },   // BMW M3
      { carIdx: 9, showIdx: 5, stock: 1, available: true },   // Mercedes G63
    ];

    const inventoryDocs = inventoryData.map((item) => ({
      carId: cars[item.carIdx]._id,
      showroomId: showrooms[item.showIdx]._id,
      stock: item.stock,
      available: item.available,
      expectedDelivery: item.available ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    }));

    await Inventory.insertMany(inventoryDocs);
    console.log(`Created ${inventoryDocs.length} inventory records`);

    console.log('\n=== Seed Complete ===');
    console.log('Admin login:    admin@carcify.com / Admin@123');
    console.log('Customer login: john@example.com / John@123');
    console.log(`Total cars: ${cars.length}`);
    console.log('===================\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seed();
