import mongoose from 'mongoose';

const CheckoutReceiptSchema = new mongoose.Schema({
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      qty: Number
    }
  ],
  total: Number,
  customer: {
    name: String,
    email: String
  },
  createdAt: { type: Date, default: Date.now }
});

const CheckoutReceipt = mongoose.model('CheckoutReceipt', CheckoutReceiptSchema);
export default CheckoutReceipt;
