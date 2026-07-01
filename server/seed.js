const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');
require('dotenv').config();

const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/coffee_shop';

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected successfully!');

    // Read message.txt
    const messagePath = path.join(__dirname, 'message.txt');
    if (!fs.existsSync(messagePath)) {
      throw new Error(`message.txt not found at ${messagePath}`);
    }

    let content = fs.readFileSync(messagePath, 'utf8');

    // Clean up content so it can be evaluated as JS module exports
    // Replace export const to standard object declarations
    content = content.replace(/export const (\w+)\s*=/g, 'const $1 =');
    content += '\nmodule.exports = { Coffee, IceCoffee, TeaMatcha, Cake };';

    // Temporary save as js file to require it
    const tempFile = path.join(__dirname, 'temp_data.js');
    fs.writeFileSync(tempFile, content);

    // Require parsed lists
    const { Coffee, IceCoffee, TeaMatcha, Cake } = require(tempFile);

    // Clean up temp file
    fs.unlinkSync(tempFile);

    // Clear existing products and orders
    await Product.deleteMany({});
    console.log('Cleared existing products.');
    await Order.deleteMany({});
    console.log('Cleared existing orders.');

    const allProducts = [];

    // Map and gather products
    const addProducts = (items, defaultCategory) => {
      items.forEach((item) => {
        allProducts.push({
          name: item.name.trim(),
          category: (item.category || defaultCategory).trim(),
          price: parseInt(item.price) || 0,
          image: item.image,
          description: item.description || '',
        });
      });
    };

    if (Coffee) addProducts(Coffee, 'coffee');
    if (IceCoffee) addProducts(IceCoffee, 'IceCoffee');
    if (TeaMatcha) addProducts(TeaMatcha, 'TeaMatcha');
    if (Cake) addProducts(Cake, 'Cake');

    // Insert Products
    await Product.insertMany(allProducts);
    console.log(`Successfully seeded ${allProducts.length} products!`);

    // Create default Admin user if none exists
    const adminUsername = 'admin';
    const adminPassword = 'admin';

    const existingAdmin = await User.findOne({ username: adminUsername });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await User.create({
        username: adminUsername,
        password: hashedPassword,
        role: 'admin',
      });
      console.log('----------------------------------------------------');
      console.log('Admin account created!');
      console.log(`Username: ${adminUsername}`);
      console.log(`Password: ${adminPassword}`);
      console.log('----------------------------------------------------');
    } else {
      console.log('Admin user already exists.');
    }

    console.log('Database seeding finished.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
