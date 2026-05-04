const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock Data
let products = [
  { id: '1', name: 'Wireless Headphones', price: 99.99, stock: 50, category: 'Electronics' },
  { id: '2', name: 'Mechanical Keyboard', price: 149.99, stock: 30, category: 'Accessories' },
  { id: '3', name: 'Smartwatch', price: 199.99, stock: 20, category: 'Wearables' }
];

let orders = [
  { id: '101', customerName: 'John Doe', total: 99.99, status: 'Shipped', date: '2026-05-01' },
  { id: '102', customerName: 'Jane Smith', total: 149.99, status: 'Pending', date: '2026-05-03' },
  { id: '103', customerName: 'Alice Johnson', total: 199.99, status: 'Delivered', date: '2026-05-04' }
];

let customers = [
  { id: 'c1', name: 'John Doe', email: 'john@example.com', totalOrders: 1 },
  { id: 'c2', name: 'Jane Smith', email: 'jane@example.com', totalOrders: 1 },
  { id: 'c3', name: 'Alice Johnson', email: 'alice@example.com', totalOrders: 1 }
];

// Dashboard Routes
app.get('/api/dashboard/stats', (req, res) => {
  // Dynamically calculate based on CURRENT orders and customers
  const totalSales = orders.reduce((acc, curr) => acc + curr.total, 0);
  
  res.json({
    totalSales,
    totalOrders: orders.length,
    totalCustomers: customers.length,
    // Provide some chart data based on total sales for realism
    revenue: [
      { name: 'Mon', value: totalSales * 0.1 },
      { name: 'Tue', value: totalSales * 0.2 },
      { name: 'Wed', value: totalSales * 0.15 },
      { name: 'Thu', value: totalSales * 0.25 },
      { name: 'Fri', value: totalSales * 0.1 },
      { name: 'Sat', value: totalSales * 0.05 },
      { name: 'Sun', value: totalSales * 0.15 },
    ]
  });
});

// Product Routes
app.get('/api/products', (req, res) => res.json(products));
app.post('/api/products', (req, res) => {
  const newProduct = { id: Date.now().toString(), ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(p => p.id !== req.params.id);
  res.json({ success: true });
});

// Order Routes
app.get('/api/orders', (req, res) => res.json(orders));
app.post('/api/orders', (req, res) => {
  const newOrder = { id: Date.now().toString(), date: new Date().toISOString().split('T')[0], ...req.body };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});
app.put('/api/orders/:id', (req, res) => {
  const index = orders.findIndex(o => o.id === req.params.id);
  if (index !== -1) {
    orders[index] = { ...orders[index], ...req.body };
    res.json(orders[index]);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});
app.delete('/api/orders/:id', (req, res) => {
  orders = orders.filter(o => o.id !== req.params.id);
  res.json({ success: true });
});

// Customer Routes
app.get('/api/customers', (req, res) => res.json(customers));
app.post('/api/customers', (req, res) => {
  const newCustomer = { id: 'c' + Date.now(), totalOrders: 0, ...req.body };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});
app.put('/api/customers/:id', (req, res) => {
  const index = customers.findIndex(c => c.id === req.params.id);
  if (index !== -1) {
    customers[index] = { ...customers[index], ...req.body };
    res.json(customers[index]);
  } else {
    res.status(404).json({ error: 'Customer not found' });
  }
});
app.delete('/api/customers/:id', (req, res) => {
  customers = customers.filter(c => c.id !== req.params.id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
