import express from 'express';
import CartItem from '../models/CartItem.js';
import Product from '../models/Product.js';

const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId) return res.status(400).json({ error: 'productId required' });

    
    const product = await Product.findById(productId);
    if (!product) return res.status(400).json({ error: 'Product not found' });

    
    let existing = await CartItem.findOne({ product: productId });
    if (existing) {
      existing.qty = qty && qty > 0 ? qty : existing.qty + 1;
      await existing.save();
      await existing.populate('product');
      return res.status(200).json(existing);
    }

    const item = new CartItem({ product: productId, qty: qty || 1 });
    await item.save();
    await item.populate('product');
    res.status(201).json(item);
  } catch (err) {
    console.error('POST /api/cart error:', err);
    res.status(500).json({ error: 'Could not add to cart' });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const removed = await CartItem.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Cart item not found' });
    res.json({ success: true, removed });
  } catch (err) {
    console.error('DELETE /api/cart/:id error:', err);
    res.status(500).json({ error: 'Could not remove item' });
  }
});


router.get('/', async (req, res) => {
  try {
    const items = await CartItem.find().populate('product');
    const total = items.reduce((s, it) => s + (it.product.price * it.qty), 0);
    res.json({ items, total });
  } catch (err) {
    console.error('GET /api/cart error:', err);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});


router.patch('/:id', async (req, res) => {
  try {
    const { qty } = req.body;
    if (!qty || qty < 1) return res.status(400).json({ error: 'qty must be >= 1' });

    const item = await CartItem.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Cart item not found' });

    item.qty = qty;
    await item.save();
    await item.populate('product');
    res.json(item);
  } catch (err) {
    console.error('PATCH /api/cart/:id error:', err);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

export default router;
