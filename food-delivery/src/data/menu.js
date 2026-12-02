import naan from '../images/naan.jpg';
import biryani from '../images/biryani.jpg';
import mussels from '../images/mussels.jpg';
import truffle from '../images/feature.jpg';
import iceCream from '../images/ice-cream.jpg';
import donutsSprinkles from '../images/donuts-sprinkles.jpg';
import donutsFudge from '../images/donuts-fudge.jpg';

// Keep ids and prices in sync with Signup/menu.js (the server uses its own copy to price orders)
export const MENU = [
  {
    id: 'chili-cheese-naan',
    category: 'Mains',
    img: naan,
    alt: 'Chili cheese naan with melted cheddar on a wooden board',
    name: 'Chili Cheese Naan 2.0',
    desc: 'Naan dough stuffed with white cheddar, Serrano, chilies and Cilantro - cooked in the tandoor',
    price: 199,
  },
  {
    id: 'chicken-kebab-biryani',
    category: 'Mains',
    img: biryani,
    alt: 'Chicken kebab biryani in a copper bowl',
    name: 'Chicken Kebab Biryani',
    desc: 'Green chilly, 8 boneless chicken pieces, boiled egg, basil, Kebab pieces and Raitha',
    price: 349,
  },
  {
    id: 'coconut-curry-mussels',
    category: 'Mains',
    img: mussels,
    alt: 'Coconut curry mussels in a cast iron pot',
    name: 'Coconut Curry Mussels',
    desc: 'Coconut milk with Paprika, Turmeric, Plum Tomato, Onion and Cilantro',
    price: 249,
  },
  {
    id: 'truffle-alfredo',
    category: 'Mains',
    img: truffle,
    alt: 'Truffle alfredo pasta topped with gold flakes',
    name: 'Truffle Alfredo',
    desc: 'Truffle alfredo sauce topped with 24 carat gold dust - our food of the day',
    price: 599,
  },
  {
    id: 'caramel-wonder',
    category: 'Desserts',
    img: iceCream,
    alt: 'Vanilla ice cream sundae with caramel and chocolate',
    name: 'Caramel Wonder',
    desc: 'Vanilla ice cream covered with caramel and chocolate glaze topped with a coco stick',
    price: 359,
  },
  {
    id: 'doughlicious',
    category: 'Desserts',
    img: donutsSprinkles,
    alt: 'Glazed chocolate donuts with sprinkles',
    name: 'Doughlicious',
    desc: 'Belgian chocolate glazed donuts covered in icing with sprinkles on top',
    price: 255,
  },
  {
    id: 'dough-bunch',
    category: 'Desserts',
    img: donutsFudge,
    alt: 'Double fudge doughnuts with white chocolate and macadamia nuts',
    name: 'Dough Bunch',
    desc: 'Double fudge doughnuts filled with white chocolate pieces and macadamia nuts',
    price: 200,
  },
];

export const CATEGORIES = ['Mains', 'Desserts'];

export const MENU_BY_ID = MENU.reduce((byId, item) => {
  byId[item.id] = item;
  return byId;
}, {});

export const formatPrice = (amount) => `Rs.${amount}`;
