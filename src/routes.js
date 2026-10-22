export const pages = [
  { id: 'home', path: '/', file: 'index.html', title: 'Home', label: 'Home', description: 'Golden pocket pies. Familiar Filipino flavors.' },
  { id: 'menu', path: '/menu/', file: 'menu.html', title: 'Menu', label: 'Menu', description: 'Explore custard, creamy spinach, and chowfan pocket pies.' },
  { id: 'about', path: '/about/', file: 'about.html', title: 'Our story', label: 'Our story', description: 'Get to know Pinoy Style Pan and its Filipino-inspired pocket pies.' },
  { id: 'locations', path: '/locations/', file: 'locations.html', title: 'Locations', label: 'Locations', description: 'Find existing Pinoy Style Pan location listings in Cavite.' },
  { id: 'contact', path: '/contact/', file: 'contact.html', title: 'Contact', label: 'Contact', description: 'Contact information and answers about the Pinoy Style Pan catalog.' },
  { id: 'bag', path: '/bag/', file: 'add-to-cart.html', title: 'Your bag', label: 'Bag', description: 'Plan your pocket pie selection and download a bag summary.' },
];

export function resolvePage(pathname) {
  const page = pages.find(page => pathname === page.path || pathname === `/${page.file}` || (page.path !== '/' && pathname === page.path.slice(0, -1)));
  return page ? { page, redirect: pathname !== page.path } : null;
}
