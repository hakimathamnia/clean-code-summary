// Chapter 2 – Meaningful Names
// Author: Hakim Athamnia (github.com/hakimathamnia)
// Same behaviour, two versions: only the names change.

// ---------------------------------------------------------------
// BEFORE: short, cryptic names -> the reader has to guess
// ---------------------------------------------------------------
const l = [
  { n: "Laptop", p: 1200, q: 2, s: 1 },
  { n: "Mouse", p: 25, q: 0, s: 0 },
  { n: "Screen", p: 300, q: 1, s: 1 },
];

function calc(x) {
  let t = 0;
  for (let i = 0; i < x.length; i++) {
    if (x[i].s === 1) {
      t += x[i].p * x[i].q * 1.19;
    }
  }
  return t;
}

// ---------------------------------------------------------------
// AFTER: names reveal intention, constants are searchable
// ---------------------------------------------------------------
const VAT_RATE = 0.19;
const STATUS_IN_STOCK = 1;

const cartItems = [
  { name: "Laptop", unitPrice: 1200, quantity: 2, stockStatus: STATUS_IN_STOCK },
  { name: "Mouse", unitPrice: 25, quantity: 0, stockStatus: 0 },
  { name: "Screen", unitPrice: 300, quantity: 1, stockStatus: STATUS_IN_STOCK },
];

const isInStock = (item) => item.stockStatus === STATUS_IN_STOCK;

const priceIncludingVat = ({ unitPrice, quantity }) =>
  unitPrice * quantity * (1 + VAT_RATE);

function calculateCartTotalIncludingVat(items) {
  return items
    .filter(isInStock)
    .reduce((total, item) => total + priceIncludingVat(item), 0);
}

// ---------------------------------------------------------------
console.log("Chapter 2 - Meaningful Names");
console.log("Before:", calc(l).toFixed(2));
console.log("After :", calculateCartTotalIncludingVat(cartItems).toFixed(2));
