export const products = [
  { id: 'custard', name: 'Custard Pie', price: 25, category: 'Sweet', image: 'custard-pie.jpg', description: 'Smooth vanilla custard tucked inside a golden, flaky pastry. A little sweetness for your day.' },
  { id: 'spinach', name: 'Creamy Spinach Pie', price: 30, category: 'Savory', image: 'creamy-spinach-pie.jpg', description: 'Spinach, cheese, and herbs in a buttery crust. Creamy comfort in every bite.' },
  { id: 'chowfan', name: 'Chowfan Pie', price: 45, category: 'Savory', image: 'chowfan-pie.jpg', description: 'Flavorful rice and savory meat wrapped in flaky pastry. Your familiar favorite, with a twist.' },
];
export const currency = value => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(value);
