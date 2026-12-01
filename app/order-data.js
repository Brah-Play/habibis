export const whatsappNumber = "15197254996";

export const menuItems = [
  { id: "jollof-chicken", name: "Jollof Rice & Chicken", image: "/jonch.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "jollof-fish", name: "Jollof Rice & Fish", image: "/jnf.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "assorted-waakye", name: "Assorted Waakye", image: "/w.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "rice-stew", name: "Rice & Stew", image: "/rice.jpg", category: "Rice & mains", description: "A familiar meal from our kitchen. Message us for serving details." },
  { id: "beans-plantain", name: "Beans & Fried Plantain", image: "/gb.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "banku-okro", name: "Banku & Okro", image: "/bno.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "banku-tilapia", name: "Banku & Pepper with Tilapia", image: "/bnp.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "fufu-chicken", name: "Fufu & Chicken", image: "/fnc.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "fufu-meat", name: "Fufu & Meat", image: "/fnm.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "rice-balls-peanut-soup", name: "Rice Balls with Peanut Soup", image: "/emo.jpg", category: "Soups & stews", description: "A comforting Ghanaian pairing. Message us for serving details." },
  { id: "palm-nut-soup", name: "Palm Nut Soup", image: "/pal.jpg", category: "Soups & stews", description: "A Ghanaian soup. Message us for serving and ingredient details." },
  { id: "tuo-zaafi", name: "Tuo Zaafi", image: "/tz.jpg", category: "Rice & mains", description: "A Ghanaian favorite. Message us for serving and ingredient details." },
  { id: "nkotomoire-stew", name: "Nkotomire Stew", image: "/nks.jpg", category: "Soups & stews", description: "A Ghanaian stew. Message us for serving and ingredient details." },
  { id: "kelewele", name: "Kelewele", image: "/kel.jpg", category: "Snacks & sides", description: "A Ghanaian snack. Message us for serving details." },
  { id: "kooko", name: "Kooko", image: "/kooko.jpg", category: "Breakfast & snacks", description: "A breakfast favorite. Message us for serving details." },
  { id: "kooko-pinkaaso", name: "Kooko & Pinkaaso", image: "/konp.jpg", category: "Breakfast & snacks", description: "A breakfast pairing. Message us for serving details." },
  { id: "kooko-koose", name: "Kooko & Koose", image: "/kok.jpg", category: "Breakfast & snacks", description: "A breakfast pairing. Message us for serving details." },
  { id: "koose", name: "Koose", image: "/koose.jpg", category: "Breakfast & snacks", description: "A Ghanaian snack. Message us for serving details." },
  { id: "maasa", name: "Maasa", image: "/maasa.jpg", category: "Breakfast & snacks", description: "A Ghanaian snack. Message us for serving details." },
  { id: "meat-pie", name: "Meat Pie", image: "/pie.jpg", category: "Breakfast & snacks", description: "A savory pastry. Message us for serving details." },
  { id: "chips", name: "Chips", image: "/chips.jpg", category: "Snacks & sides", description: "Message us for serving details." },
  { id: "shito", name: "Shito", image: "/shito.jpg", category: "Snacks & sides", description: "Message us for serving details." },
  { id: "pie-bofloat", name: "Pie & Bofloat", image: "/pnb.jpg", category: "Breakfast & snacks", description: "A snack pairing. Message us for serving details." },
  { id: "tomato-stew", name: "Tomato Stew", image: "/ste.jpg", category: "Soups & stews", description: "Message us for serving and ingredient details." },
];

// These tray prices are the amounts already displayed on the existing catering page.
export const cateringFoods = [
  { id: "catering-jollof", name: "Jollof Rice", image: "/JO.jpg" },
  { id: "catering-fried-rice", name: "Fried Rice", image: "/frd.jpg" },
  { id: "catering-waakye", name: "Waakye", image: "/waakye.jpg" },
  { id: "catering-kooko", name: "Kooko", image: "/kok.jpg" },
  { id: "catering-rice-stew", name: "Rice & Stew", image: "/rice.jpg" },
  { id: "catering-fufu", name: "Fufu", image: "/fnm.jpg" },
  { id: "catering-banku", name: "Banku", image: "/bnp.jpg" },
  { id: "catering-beans-plantain", name: "Beans & Fried Plantain", image: "/gb.jpg" },
  { id: "catering-tuo-zaafi", name: "Tuo Zaafi", image: "/BA.jpg" },
  { id: "catering-pastries", name: "Pastries", image: "/PI.jpg" },
  { id: "catering-rice-balls", name: "Rice Balls", image: "/emo.jpg" },
  { id: "catering-kelewele", name: "Kelewele", image: "/kelewele.jpg" },
];

export const trayOptions = [
  { id: "small-tray", name: "Small Tray", price: 50 },
  { id: "medium-tray", name: "Medium Tray", price: 80 },
  { id: "large-tray", name: "Large Tray", price: 140 },
  { id: "small-cooler", name: "Small Cooler", price: 300 },
  { id: "large-cooler", name: "Large Cooler", price: 500 },
];

export const formatPrice = (price) =>
  price == null ? "Ask for price" : `CA$${Number(price).toFixed(2)}`;
