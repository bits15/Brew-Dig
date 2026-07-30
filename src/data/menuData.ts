import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'excavator-espresso',
    name: 'The Excavator Espresso Shot',
    category: 'coffee',
    price: 4.50,
    description: 'Double shot of dark roasted house blend coffee with caramel undertones, strong enough to dig deep.',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=600',
    popular: true,
    dietary: ['Vegan', 'Gluten-Free'],
    customizations: {
      temperature: ['Hot', 'Iced'],
      syrups: ['Caramel (+ $0.75)', 'Vanilla (+ $0.75)', 'Hazelnut (+ $0.75)']
    }
  },
  {
    id: 'backhoe-brew-latte',
    name: 'Backhoe Salted Caramel Latte',
    category: 'coffee',
    price: 6.25,
    description: 'Velvety steamed milk over rich espresso, infused with house-made salted caramel sauce.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb2manMFB3LhrW8qpGGcI3fHCdU6aD4wqm01VCnwWX4Y6MwenWVUfcxiXbc2svfWOYxFY2uRKd1gyFbt0LCHmUyRl1e3EqDFyI03EPOe-a4b7WsCKK65SENSpmH0Xt8MM3E4Cc9xRxiBDHkXwbw_YuYFeplbcUoQ17JQYEXMBJE-azQid-ddOKmBZGHKh50N_WyphEBAGip1IU_uNOOPR4owYFGSXTmWUfNRFZTe6EN-SXcxZXwW2gODpu_46lWo-KIQ',
    popular: true,
    customizations: {
      milk: ['Whole Milk', 'Oat Milk (+ $0.80)', 'Almond Milk (+ $0.80)', 'Skim Milk'],
      temperature: ['Hot', 'Iced']
    }
  },
  {
    id: 'hydraulic-mocha',
    name: 'Hydraulic Dark Chocolate Mocha',
    category: 'coffee',
    price: 6.50,
    description: 'Rich Belgian dark cocoa blend mixed with double espresso and creamy frothed milk.',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600',
    customizations: {
      milk: ['Whole Milk', 'Oat Milk (+ $0.80)', 'Almond Milk (+ $0.80)'],
      temperature: ['Hot', 'Iced']
    }
  },
  {
    id: 'builder-cappuccino',
    name: 'Master Builder Cappuccino',
    category: 'coffee',
    price: 5.50,
    description: 'Classic equal balance of rich espresso, steamed milk, and thick velvety foam dusted with cocoa powder.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600',
    customizations: {
      milk: ['Whole Milk', 'Oat Milk (+ $0.80)', 'Almond Milk (+ $0.80)'],
      temperature: ['Hot']
    }
  },

  // DESSERTS
  {
    id: 'gravel-crumb-cake',
    name: 'Gravel Crumb Chocolate Fudge Cake',
    category: 'desserts',
    price: 7.50,
    description: 'Moist multi-layer dark chocolate fudge cake topped with crushed oreo "gravel" and golden caramel drip.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxm0LLitJgqKflynEONPXCuqTs5GkngDfwExLvKJW3BOwadUagAe4G0K13mhCSGCsS6WHCfaGA-uusiLidLs3AhDG48qZgKZHpXTDcsXkpLUlwlKedxFulLGbFXLS4-YCjLvBnIfpxXi8XEsDZivLPwrexzeaTfZT-ziG_4pz7D-J8dURBuN5dXu4L0oimDPHIhHLVOSn9cAphby76wvQoLmZOzuSfroDEQit0oQbVvqVOJTBY3zQEOKbgb84kB7LiJg',
    popular: true,
    dietary: ['Vegetarian']
  },
  {
    id: 'sand-dune-cheesecake',
    name: 'Sand Dune Biscoff Cheesecake',
    category: 'desserts',
    price: 8.00,
    description: 'Creamy New York style cheesecake on a crunchy cookie crumb base, topped with Biscoff drizzle.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'bulldozer-brownie-sundae',
    name: 'Bulldozer Warm Brownie Sundae',
    category: 'desserts',
    price: 8.50,
    description: 'Warm fudgy chocolate brownie topped with Madagascar vanilla ice cream and hot chocolate fudge.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600'
  },

  // BITES & MEALS
  {
    id: 'heavy-duty-burger',
    name: 'Heavy Duty Angus Beef Burger',
    category: 'bites',
    price: 14.50,
    description: '100% Angus beef patty, melted cheddar, crisp lettuce, tomato, caramelized onions, and house Brew sauce on brioche.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlPICVXUaB2j0RLRd969QCTL6KLoJtS3j1_jEvc_v7AWcij28X7EkmKMKIZkEmEWN5eEwq0qv8pGCZniivatZ0YRbiOQAtbGUDN-oSamiAf9Gf6BoF-MY5TjXgOxMRHgAVaZXQIA0cRHtihBuyqq330FupNqKmK2WpkzIRV5EMkcI98oSq3W8jSJWWFLwZ-4GVWN7ERGk1pZtredacYDCH7fNsVk7M4Ca59IGqqPG6mCuz5yK8jZJdpV16NHqP73LMBw',
    popular: true,
    customizations: {
      sides: ['Golden Waffle Fries Included', 'Onion Rings (+ $2.00)', 'Side Caesar Salad (+ $2.00)']
    }
  },
  {
    id: 'trench-chicken-tenders',
    name: 'Crispy Trench Chicken Tenders',
    category: 'bites',
    price: 12.00,
    description: 'Hand-breaded buttermilk chicken tenders served with honey mustard and seasoned wedge fries.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'site-foreman-panini',
    name: 'Site Foreman Smoked Turkey Panini',
    category: 'bites',
    price: 11.50,
    description: 'Smoked turkey breast, melted Swiss cheese, avocado spread, and roasted peppers grilled on sourdough.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600'
  },

  // CHILLED DRINKS
  {
    id: 'nitro-sand-blaster',
    name: 'Nitro Cold Brew Sand Blaster',
    category: 'drinks',
    price: 6.75,
    description: 'Slow-steeped nitrogen infused cold brew coffee with a velvety cascade topped with sweet cream float.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyTVyyImBhlzmtRmHJCDZp8zvFXd74ySZmKtsc_FyIhdYlhvgkDGVw2S-jccfxSEleH4Lt_SgD6dGdfpzZkw2aacIVY7vWA4-u1QbidbTK-JHk4HuB55JGMCr53e-v-6WK2--HSVRr64fGhB5fP7XC0l580mpVUTUsaD4__ER7FOCZTVO2Xt-bMyoePf-4OBnMsXZYRFxbcbxdwYM7JG2KuBzoCkVganCyfqp6X_BWvGuVxabER55QK92sDRBYsk0cjQ',
    popular: true
  },
  {
    id: 'power-up-matcha',
    name: 'Gaming Zone Matcha Power-Up',
    category: 'drinks',
    price: 6.50,
    description: 'Premium Ceremonial Grade Japanese Matcha whisked with oat milk and subtle vanilla blossom sweetener over ice.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600',
    dietary: ['Vegan', 'Gluten-Free']
  },
  {
    id: 'turbo-fruit-smoothie',
    name: 'Turbocharger Berry Mango Smoothie',
    category: 'drinks',
    price: 7.00,
    description: 'Blend of real mangoes, wild strawberries, passionfruit nectar, and coconut water.',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=600',
    dietary: ['Vegan', 'Gluten-Free']
  },

  // KIDS
  {
    id: 'junior-operator-hot-cocoa',
    name: 'Junior Operator Marshmallow Cocoa',
    category: 'kids',
    price: 4.00,
    description: 'Warm cocoa topped with mini marshmallow "boulders" served in a souvenir mini construction mug.',
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mini-digger-nuggets',
    name: 'Mini Digger Chicken Nuggets & Fries',
    category: 'kids',
    price: 8.50,
    description: 'Crispy chicken nuggets, golden fries, and a juice box in a toy excavator bucket.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600'
  }
];
