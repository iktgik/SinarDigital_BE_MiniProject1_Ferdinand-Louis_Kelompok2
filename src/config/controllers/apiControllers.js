const fs = require('fs');
// helper to read data.json
const readData = () => {
try {
const raw = fs.readFileSync(dataPath, 'utf8');
return JSON.parse(raw);
} catch (err) {
return { products: [], orders: [] };
}
};

// helper to write data.json
const writeData = (data) => {
fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
};

exports.getProducts = (req, res, next) => {
try {
const data = readData();
res.json({ success: true, products: data.products });
} catch (err) {
next(err);
}
};

exports.getOrders = (req, res, next) => {
try {
const data = readData();
res.json({ success: true, orders: data.orders });
} catch (err) {
next(err);
}
};

exports.createOrder = (req, res, next) => {
try {
const data = readData();
const { customerName, email, items } = req.body; // items diharapkan array dari form (lihat public/form)

// processOrder adalah fungsi JS minimal yang menggunakan array methods
const processed = processOrder(items, data.products);

const newOrder = {
id: nanoid(8),
customerName,
email,
items: processed.items,
total: processed.total,
createdAt: new Date().toISOString(),
};

data.orders.push(newOrder);
writeData(data);

// Menampilkan data order di halaman lain: kita kembalikan lokasi order (client bisa redirect ke /orders)
res.status(201).json({ success: true, order: newOrder });
} catch (err) {
next(err);
}
};