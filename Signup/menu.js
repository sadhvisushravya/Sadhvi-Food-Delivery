// Prices are kept on the server so an order total can never be changed from the browser.
// Keep ids, names and prices in sync with food-delivery/src/data/menu.js.
const MENU = {
  'chili-cheese-naan': { name: 'Chili Cheese Naan 2.0', price: 199 },
  'chicken-kebab-biryani': { name: 'Chicken Kebab Biryani', price: 349 },
  'coconut-curry-mussels': { name: 'Coconut Curry Mussels', price: 249 },
  'truffle-alfredo': { name: 'Truffle Alfredo', price: 599 },
  'caramel-wonder': { name: 'Caramel Wonder', price: 359 },
  doughlicious: { name: 'Doughlicious', price: 255 },
  'dough-bunch': { name: 'Dough Bunch', price: 200 },
};

module.exports = MENU;
