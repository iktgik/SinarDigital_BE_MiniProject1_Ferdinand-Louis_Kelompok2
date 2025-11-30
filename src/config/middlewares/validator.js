exports.validateOrder = (req, res, next) => {
const { customerName, email, items } = req.body;
if (!customerName || !email || !items) {
return res.status(400).json({ success: false, message: 'customerName, email, dan items tidak ditemukan, coba lagi wok' });
}

// items harus berupa array minimal 1 item
if (!Array.isArray(items) || items.length === 0) {
return res.status(400).json({ success: false, message: 'minimal input 1 item' });
}

// sederhana: tiap item harus punya productId dan quantity
for (const it of items) {
if (!it.productId || !it.quantity) {
return res.status(400).json({ success: false, message: 'setiap item harus mempunyai productId dan quantity' });
}
}

next();
};