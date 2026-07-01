const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true,
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1.'],
        default: 1,
      }
    }
  ],
  totalPrice: {
    type: Number,
    required: true,
  },
  customerDetails: {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
  },
  status: {
    type: String,
    enum: ['Pending', 'Preparing', 'Delivered', 'Cancelled'],
    default: 'Pending',
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
