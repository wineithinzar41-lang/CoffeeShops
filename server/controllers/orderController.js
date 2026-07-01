const Order = require('../models/Order');
const Product = require('../models/Product');

// Place an order (Anonymous / Guest)
exports.placeOrder = async (req, res) => {
  try {
    const { items, customerDetails } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order items are required and must be an array.' });
    }

    if (!customerDetails || !customerDetails.name || !customerDetails.phone || !customerDetails.address) {
      return res.status(400).json({ message: 'Customer details (name, phone, address) are required.' });
    }

    // Resolve products and calculate prices dynamically to ensure security (don't trust frontend prices)
    let calculatedTotalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      if (!item.product || !item.quantity) {
        return res.status(400).json({ message: 'Each item must have a product ID and a quantity.' });
      }

      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product with ID ${item.product} not found.` });
      }

      calculatedTotalPrice += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        quantity: item.quantity
      });
    }

    // Capture the anonymous user's express-session ID
    const sessionId = req.sessionID;

    const newOrder = new Order({
      sessionId,
      items: orderItems,
      totalPrice: calculatedTotalPrice,
      customerDetails
    });

    await newOrder.save();

    res.status(201).json({
      message: 'Order placed successfully.',
      order: newOrder
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing order.', error: error.message });
  }
};

// Retrieve customer-specific orders based on session
exports.getMyOrders = async (req, res) => {
  try {
    const sessionId = req.sessionID;
    
    // Find all orders linked to this session, populate product information
    const orders = await Order.find({ sessionId })
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving your orders.', error: error.message });
  }
};

// Retrieve all orders (Admin Only)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.product')
      .sort({ createdAt: -1 });
      
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving all orders.', error: error.message });
  }
};

// Update order status (Admin Only)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ message: 'Status is required.' });
    }

    const validStatuses = ['Pending', 'Preparing', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('items.product');

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    res.json({
      message: 'Order status updated successfully.',
      order: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status.', error: error.message });
  }
};
