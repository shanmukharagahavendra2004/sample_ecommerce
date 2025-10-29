import mongoose from 'mongoose';

const CartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, default: 1, min: 1 },
  addedAt: { type: Date, default: Date.now }
});

const CartItem = mongoose.model('CartItem', CartItemSchema);
export default CartItem;
