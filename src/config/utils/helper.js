const fs = require('fs');
const path = require('path');

exports.processOrder = (items, products) => {
const itemsDetailed = items.map((it) => {
const product = products.find((p) => p.id === it.productId);
const price = product ? product.price : 0;
const quantity = Number(it.quantity) || 0;
return {
productId: it.productId,
name: product ? product.name : 'Unknown',
price,
quantity,
subtotal: price * quantity,
};
});

// total order
const total = itemsDetailed.reduce((acc, cur) => acc + cur.subtotal, 0);


return { items: itemsDetailed, total };
};