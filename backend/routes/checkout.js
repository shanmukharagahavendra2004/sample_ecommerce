import express from 'express';
import CheckoutReceipt from '../models/CheckoutReceipt.js';
import CartItem from '../models/CartItem.js';
import Product from '../models/Product.js';

const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const { customer = {}, cartItems } = req.body;

    let itemsToProcess = cartItems && cartItems.length ? cartItems : null;

    if (!itemsToProcess) {
      const cart = await CartItem.find().populate('product');
      itemsToProcess = cart.map(ci => ({
        productId: ci.product._id.toString(),
        name: ci.product.name,
        price: ci.product.price,
        qty: ci.qty
      }));
    } else {
      const expanded = [];
      for (const it of itemsToProcess) {
        const p = await Product.findById(it.productId);
        if (!p) return res.status(400).json({ error: `Product ${it.productId} not found` });
        expanded.push({
          productId: p._id.toString(),
          name: p.name,
          price: p.price,
          qty: it.qty && it.qty > 0 ? it.qty : 1
        });
      }
      itemsToProcess = expanded;
    }

    const total = itemsToProcess.reduce((s, it) => s + it.price * it.qty, 0);

    const receipt = new CheckoutReceipt({
      items: itemsToProcess,
      total,
      customer
    });
    await receipt.save();

    
    await CartItem.deleteMany({});

    res.json({
      receiptId: receipt._id,
      total,
      timestamp: receipt.createdAt,
      items: itemsToProcess
    });
  } catch (err) {
    console.error('POST /api/checkout error:', err);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

export default router;
