// All the words, links and logos on the page live here. Edit this file only.
// A section with nothing in it is simply not shown (team, partners, app, legal).
window.SV_CONTENT = {
  // Where the "Order" buttons go. Change this one line when order.simplyveggie.co.in is ready.
  // The Order button goes to one of these. Pick with IS_PROD in .env (see README.md).
  orderUrls: {
    prod: 'https://order.sveggie.co.in',
    dev: 'https://dev.web.sveggie.co.in',
  },

  company: 'Simply Veggie',
  tagline: 'Your kitchen partner',
  legalName: 'Future Veggies India Private Limited',
  founded: '2024',

  hero: {
    eyebrow: 'B2B agri-tech · A unit of Future Veggies India Private Limited',
    title: 'Farm-fresh produce, <em>delivered to your kitchen.</em>',
    text: 'We connect local farms with restaurants, cafes, hotels and food-processing units, so chefs always have the best vegetables and fruits on hand.',
    chips: ['Next-day delivery', 'Postpaid & prepaid'],
  },

  orderCard: {
    title: 'The B2B produce portal built for <em>your business.</em>',
    text: 'Postpaid & prepaid billing, pack-size ordering, and next-day delivery.',
  },

  // Headline numbers shown under the hero
  stats: [
    { value: '6000+', label: 'Partner farms', tone: 'green' },
    { value: '1000+', label: 'Outlets', tone: 'orange' },
    { value: '800T+', label: 'MRR', tone: 'green' },
  ],

  // What we deliver (shown as tiles in the hero)
  categories: [
    { name: 'Indian vegetables', icon: '🥕' },
    { name: 'Exotics', icon: '🥦' },
    { name: 'Leafy', icon: '🥬' },
    { name: 'Hydroponic', icon: '🌱' },
    { name: 'Frozen', icon: '🫛' },
    { name: 'Fruits', icon: '🍋' },
  ],

  values: [
    { icon: '🌿', title: 'Freshness first', text: 'Freshness is key to culinary excellence, so every delivery is held to the highest standard.' },
    { icon: '🚜', title: 'Straight from the farm', text: 'Agri-tech sourcing brings farm-fresh ingredients directly to your kitchen.' },
    { icon: '♻️', title: 'Sustainable by choice', text: 'We prioritise eco-friendly practices and support local farmers.' },
    { icon: '🤝', title: 'Personal service', text: 'A dedicated team works closely with food professionals to meet their unique needs.' },
  ],

  steps: [
    { title: 'Sign in', text: 'Register your kitchen and log in on our ordering site.' },
    { title: 'Pick your produce', text: 'Browse vegetables and fruits by category and add what you need.' },
    { title: 'We deliver', text: 'Fresh produce reaches your kitchen, ready for service.' },
  ],

  // The kitchens we serve. Each has a logo in assets/clients/. To add one: copy the image there
  // and add a line { name, logo }. A client with no logo is shown as text.
  clients: [
    { name: "1522", logo: "assets/clients/1522.jpeg" },
    { name: "154 Breakfast Club", logo: "assets/clients/154-breakfast-club.jpeg" },
    { name: "Al-Daaz", logo: "assets/clients/al-daaz.jpeg" },
    { name: "Arbor Brewing Company", logo: "assets/clients/arbor-brewing-company.jpeg" },
    { name: "Beijing Bites", logo: "assets/clients/beijing-bites.jpeg" },
    { name: "Bologna", logo: "assets/clients/bologna.jpeg" },
    { name: "Chin Lung", logo: "assets/clients/chin-lung.jpeg" },
    { name: "Daily Sushi", logo: "assets/clients/daily-sushi.jpeg" },
    { name: "FreshMenu", logo: "assets/clients/freshmenu.jpeg" },
    { name: "Glen's Bakehouse", logo: "assets/clients/glen-s-bakehouse.jpeg" },
    { name: "Kapoor's Cafe", logo: "assets/clients/kapoor-s-cafe.jpeg" },
    { name: "Kapoor's Chaat Bhandaar", logo: "assets/clients/kapoor-s-chaat-bhandaar.jpeg" },
    { name: "Nasi and Mee", logo: "assets/clients/nasi-and-mee.jpeg" },
    { name: "Nusa", logo: "assets/clients/nusa.jpeg" },
    { name: "Parika", logo: "assets/clients/parika.jpeg" },
    { name: "Paris Panini", logo: "assets/clients/paris-panini.jpeg" },
    { name: "The Pizza Bakery", logo: "assets/clients/the-pizza-bakery.jpeg" },
    { name: "Salt", logo: "assets/clients/salt.jpeg" },
    { name: "Stories Bar & Kitchen", logo: "assets/clients/stories-bar-kitchen.jpeg" },
    { name: "The Bier Library", logo: "assets/clients/the-bier-library.jpeg" },
    { name: "The Golden Circle Brewing Co.", logo: "assets/clients/the-golden-circle-brewing-co.jpeg" },
    { name: "The Reservoire", logo: "assets/clients/the-reservoire.jpeg" },
    { name: "The Scene", logo: "assets/clients/the-scene.jpeg" },
    { name: "Toscano", logo: "assets/clients/toscano.jpeg" },
    { name: "Tuk Tuk Thai", logo: "assets/clients/tuk-tuk-thai.jpeg" }
  ],

  about: {
    title: 'Good food starts with good produce.',
    paragraphs: [
      'Simply Veggie is a B2B agri-tech startup, founded in 2024, and your trusted partner for fresh, high-quality vegetables and fruits in the food service industry. We are passionate about connecting local farms with restaurants, cafes, hotels and food-processing units.',
      'Our dedicated team works closely with food industry professionals, offering personalised service and reliable delivery, so every dish you create delights your customers. Together, let us build a sustainable future for the culinary world.',
    ],
  },

  // Fill these in and the sections appear. { name, role, photo: 'assets/team/name.jpg' }
  team: [
    { name: 'Manoj Gowda', role: 'Key person' },
    { name: 'Naveen Kumar', role: 'Key person' },
    { name: 'Syed', role: 'Key person' },
  ],
  // { name, logo: 'assets/partners/file.png', text: 'what the partnership is' }
  partners: [],

  // Customer app store links (shown in the footer). Leave one empty to hide that badge.
  // picker = the delivery partner app, shown as a small text link.
  app: {
    android: 'https://play.google.com/store/apps/details?id=com.simplyveggie.customer_app',
    ios: '',
    pickerAndroid: 'https://play.google.com/store/apps/details?id=com.simplyveggies.picker',
  },

  contact: {
    phone: '7204343686',
    email: 'customersupport@simplyveggie.co.in',
    address: '',
  },

  // Footer links, e.g. { label: 'Privacy Policy', href: '...' }
  legal: [],
};
