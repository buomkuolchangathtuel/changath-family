require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Member = require('../models/Member');
const Category = require('../models/Category');
const Announcement = require('../models/Announcement');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL || process.env.DATABASE_URI || 'mongodb://127.0.0.1:27017/changath_family';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      Admin.deleteMany(),
      Member.deleteMany(),
      Category.deleteMany(),
      Announcement.deleteMany(),
    ]);

    const admin = await Admin.create({
      name: 'family Administrator',
      email: 'admin@family.cg',
      phone: '+211900000001',
      password: 'admin123',
      role: 'SuperAdmin',
    });

    await Member.create([
      {
        name: 'Changath family Member',
        email: 'member@family.cg',
        phone: '+211900000002',
        changath: 'family',
        password: 'member123',
      },
      {
        name: 'Buom Kuol',
        email: 'buom@family.cg',
        phone: '+211900000003',
        family: 'changath',
        password: 'member123',
      },
    ]);

    const categories = await Category.insertMany([
      { name: 'Health', description: 'Health alerts, clinic schedules, and disease prevention' },
      { name: 'Agriculture', description: 'Farming advisories, weather, and crop information' },
      { name: 'Governance', description: 'Government announcements and local governance updates' },
      { name: 'Market', description: 'Market prices, trade opportunities, and business news' },
    ]);

    await Announcement.insertMany([
      {
        title: 'Cholera Prevention Health Alert',
        content:
          'All residents are advised to boil drinking water and report any symptoms of diarrhea immediately to the community health post. Free oral rehydration salts are available at the clinic.',
        category: 'Health',
        postedByAdmin: admin._id,
        datePosted: new Date(),
      },
      {
        title: 'Maize Planting Season Advisory',
        content:
          'The agricultural extension team recommends planting drought-resistant maize varieties this week before the rains intensify. Seeds are available at the cooperative store at subsidized prices.',
        category: 'Agriculture',
        postedByAdmin: admin._id,
        datePosted: new Date(Date.now() - 86400000),
      },
      {
        title: 'family Meeting on Water Project',
        content:
          'There will be a family meeting this Saturday at 10:00 AM at the family hall to discuss the new borehole water project funded by the local government.',
        category: 'Governance',
        postedByAdmin: admin._id,
        datePosted: new Date(Date.now() - 172800000),
      },
      {
        title: 'Weekly Market Price Update',
        content:
          'Current prices at changath market: Maize 150 SSP/kg, Sorghum 120 SSP/kg, Groundnuts 300 SSP/kg, Fresh fish 500 SSP/kg. Prices updated every Monday.',
        category: 'Market',
        postedByAdmin: admin._id,
        datePosted: new Date(Date.now() - 259200000),
      },
      {
        title: 'Malaria Net Distribution Programme',
        content:
          'NGO partners will distribute free insecticide-treated bed nets to all households starting next Monday. Please bring your household registration card.',
        category: 'Health',
        postedByAdmin: admin._id,
        datePosted: new Date(Date.now() - 345600000),
      },
    ]);

    console.log('\n✅ Database seeded successfully!\n');
    console.log('Admin login:');
    console.log('  Email:    admin@family.cg');
    console.log('  Password: admin123\n');
    console.log('Member login:');
    console.log('  Email:    member@family.cg');
    console.log('  Password: member123\n');
    console.log(`Categories created: ${categories.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
