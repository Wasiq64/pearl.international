export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  badge?: string;
}

export const products: Product[] = [
  // Electronics
  { id:"e1", name:'43" Smart LED TV', slug:"43-smart-led-tv", category:"electronics", brand:"Samsung", price:62999, originalPrice:74999, image:"/images/products/led-tv.jpg", images:["/images/products/led-tv.jpg"], description:"Full HD Smart LED TV with built-in Wi-Fi and streaming apps.", features:["Full HD 1080p","Built-in Wi-Fi","Smart TV Apps","2 HDMI Ports"], inStock:true, rating:4.5, reviewCount:28, badge:"Sale" },
  { id:"e2", name:"Wireless Bluetooth Earbuds", slug:"wireless-bluetooth-earbuds", category:"electronics", brand:"SoundMax", price:3499, originalPrice:4999, image:"/images/products/earbuds.jpg", images:["/images/products/earbuds.jpg"], description:"Premium wireless earbuds with noise cancellation.", features:["Noise Cancellation","24hr Battery","IPX5","Touch Controls"], inStock:true, rating:4.3, reviewCount:45, badge:"Hot" },
  { id:"e3", name:"Automatic Washing Machine 8kg", slug:"automatic-washing-machine-8kg", category:"electronics", brand:"Haier", price:48999, image:"/images/products/washing-machine.jpg", images:["/images/products/washing-machine.jpg"], description:"Front-load washing machine with inverter motor.", features:["8kg","Inverter Motor","15 Programs","Energy Efficient"], inStock:true, rating:4.6, reviewCount:19 },
  { id:"e4", name:"Split Air Conditioner 1.5 Ton", slug:"split-ac-1-5-ton", category:"electronics", brand:"Dawlance", price:89999, originalPrice:104999, image:"/images/products/ac.jpg", images:["/images/products/ac.jpg"], description:"Inverter split AC with turbo cooling.", features:["1.5 Ton","Inverter","Turbo Cool","Low Voltage"], inStock:true, rating:4.4, reviewCount:33, badge:"Sale" },
  { id:"e5", name:"Microwave Oven 30L", slug:"microwave-oven-30l", category:"electronics", brand:"Orient", price:21999, image:"/images/products/microwave.jpg", images:["/images/products/microwave.jpg"], description:"30L microwave with grill function.", features:["30L","Grill","Auto-cook","Digital Display"], inStock:true, rating:4.2, reviewCount:14 },
  { id:"e6", name:"Double Door Refrigerator 14 CFT", slug:"refrigerator-14-cft", category:"electronics", brand:"Haier", price:76999, originalPrice:84999, image:"/images/products/fridge.jpg", images:["/images/products/fridge.jpg"], description:"Energy-efficient double door refrigerator.", features:["14 CFT","Inverter","Metal Cooling","No Frost"], inStock:true, rating:4.7, reviewCount:41, badge:"New" },
  { id:"e7", name:"Electric Water Geyser 30L", slug:"electric-geyser-30l", category:"electronics", brand:"Nasgas", price:18500, image:"/images/products/geyser.jpg", images:["/images/products/geyser.jpg"], description:"30L electric geyser with auto thermostat.", features:["30L","Auto Thermostat","Safety Valve","Anti-rust"], inStock:true, rating:4.1, reviewCount:22 },
  { id:"e8", name:"Smartphone 128GB", slug:"smartphone-128gb", category:"electronics", brand:"Infinix", price:34999, originalPrice:39999, image:"/images/products/smartphone.jpg", images:["/images/products/smartphone.jpg"], description:"6.7-inch smartphone with 128GB storage.", features:["128GB","50MP Camera","5000mAh","6.7 inch"], inStock:true, rating:4.3, reviewCount:56, badge:"Hot" },

  // Disposable Items
  { id:"d1", name:"Paper Plates (Pack of 50)", slug:"paper-plates-50", category:"disposable-items", brand:"EcoPack", price:350, image:"/images/products/paper-plates.jpg", images:["/images/products/paper-plates.jpg"], description:"Biodegradable paper plates for parties.", features:["50 Pieces","Biodegradable","9 Inch","Microwave Safe"], inStock:true, rating:4.0, reviewCount:18 },
  { id:"d2", name:"Plastic Cutlery Set (100 Pcs)", slug:"plastic-cutlery-100", category:"disposable-items", brand:"QuickServe", price:450, image:"/images/products/cutlery-set.jpg", images:["/images/products/cutlery-set.jpg"], description:"Heavy-duty disposable cutlery set.", features:["100 Pieces","Heavy Duty","BPA Free","Assorted"], inStock:true, rating:4.1, reviewCount:12 },
  { id:"d3", name:"Paper Cups 8oz (Pack of 50)", slug:"paper-cups-50", category:"disposable-items", brand:"EcoPack", price:280, image:"/images/products/paper-cups.jpg", images:["/images/products/paper-cups.jpg"], description:"Insulated paper cups for hot and cold drinks.", features:["50 Pieces","8oz","Insulated","Leak Proof"], inStock:true, rating:4.2, reviewCount:9, badge:"New" },
  { id:"d4", name:"Tissue Rolls (Pack of 12)", slug:"tissue-rolls-12", category:"disposable-items", brand:"SoftTouch", price:650, image:"/images/products/tissue-rolls.jpg", images:["/images/products/tissue-rolls.jpg"], description:"Ultra-soft 2-ply tissue rolls.", features:["12 Rolls","2-Ply","200 Sheets/Roll","Ultra Soft"], inStock:true, rating:4.5, reviewCount:34 },
  { id:"d5", name:"Aluminum Foil Containers (25 Pcs)", slug:"foil-containers-25", category:"disposable-items", brand:"FoilPro", price:520, image:"/images/products/foil-containers.jpg", images:["/images/products/foil-containers.jpg"], description:"Heavy gauge aluminum containers with lids.", features:["25 Pieces","With Lids","Oven Safe","Heavy Gauge"], inStock:true, rating:4.3, reviewCount:15 },
  { id:"d6", name:"Garbage Bags (Roll of 30)", slug:"garbage-bags-30", category:"disposable-items", brand:"CleanWrap", price:250, image:"/images/products/garbage-bags.jpg", images:["/images/products/garbage-bags.jpg"], description:"Extra-strong drawstring garbage bags.", features:["30 Bags","Drawstring","30 Gallon","Extra Strong"], inStock:true, rating:4.0, reviewCount:21 },
  { id:"d7", name:"Paper Napkins (Pack of 100)", slug:"paper-napkins-100", category:"disposable-items", brand:"SoftTouch", price:180, image:"/images/products/napkins.jpg", images:["/images/products/napkins.jpg"], description:"Premium 2-ply paper napkins.", features:["100 Pieces","2-Ply","Embossed","Premium"], inStock:true, rating:4.1, reviewCount:8 },
  { id:"d8", name:"Cling Wrap 300m Roll", slug:"cling-wrap-300m", category:"disposable-items", brand:"FoilPro", price:390, image:"/images/products/cling-wrap.jpg", images:["/images/products/cling-wrap.jpg"], description:"Food-grade cling wrap, 300m jumbo roll.", features:["300m","Food Grade","Easy Cut","Microwave Safe"], inStock:true, rating:4.4, reviewCount:27, badge:"Hot" },

  // Stationery
  { id:"s1", name:"Ball Pen Set (Pack of 10)", slug:"ball-pen-set-10", category:"stationery", brand:"WritePro", price:320, image:"/images/products/pen-set.jpg", images:["/images/products/pen-set.jpg"], description:"Smooth-writing ball pens with comfort grip.", features:["10 Pens","Smooth Ink","Comfort Grip","Assorted"], inStock:true, rating:4.2, reviewCount:33 },
  { id:"s2", name:"A4 Spiral Notebook 200 Pages", slug:"a4-notebook-200", category:"stationery", brand:"NoteKing", price:450, image:"/images/products/notebook.jpg", images:["/images/products/notebook.jpg"], description:"Hard-cover A4 spiral notebook.", features:["A4","200 Pages","Hard Cover","Ruled"], inStock:true, rating:4.5, reviewCount:19, badge:"New" },
  { id:"s3", name:"Desk Organizer Multi-compartment", slug:"desk-organizer", category:"stationery", brand:"OfficeMate", price:1200, originalPrice:1500, image:"/images/products/desk-organizer.jpg", images:["/images/products/desk-organizer.jpg"], description:"Wooden desk organizer with 6 compartments.", features:["Wood","6 Compartments","Anti-slip","Premium"], inStock:true, rating:4.6, reviewCount:11, badge:"Sale" },
  { id:"s4", name:"File Folders A4 (Pack of 10)", slug:"file-folders-10", category:"stationery", brand:"OfficeMate", price:580, image:"/images/products/file-folders.jpg", images:["/images/products/file-folders.jpg"], description:"Durable plastic file folders with labels.", features:["10 Folders","A4","Label Pockets","Assorted"], inStock:true, rating:4.0, reviewCount:22 },
  { id:"s5", name:"Sticky Notes Neon (Pack of 5)", slug:"sticky-notes-5", category:"stationery", brand:"WritePro", price:250, image:"/images/products/sticky-notes.jpg", images:["/images/products/sticky-notes.jpg"], description:"Bright neon sticky notes for organizing.", features:["5 Pads","100 Sheets Each","Neon","Strong Adhesive"], inStock:true, rating:4.3, reviewCount:16 },
  { id:"s6", name:"Whiteboard Markers (Pack of 4)", slug:"whiteboard-markers-4", category:"stationery", brand:"WritePro", price:380, image:"/images/products/markers.jpg", images:["/images/products/markers.jpg"], description:"Non-toxic whiteboard markers.", features:["4 Markers","Non-Toxic","Easy Erase","Bright Colors"], inStock:true, rating:4.1, reviewCount:13 },
  { id:"s7", name:"Scientific Calculator FX-991", slug:"calculator-fx991", category:"stationery", brand:"CalcPro", price:2800, originalPrice:3200, image:"/images/products/calculator.jpg", images:["/images/products/calculator.jpg"], description:"Advanced scientific calculator with 417 functions.", features:["417 Functions","Solar","Natural Display","Protective Case"], inStock:true, rating:4.7, reviewCount:38, badge:"Sale" },
  { id:"s8", name:"Sketch Pencil Set (12 Grades)", slug:"sketch-pencils-12", category:"stationery", brand:"ArtLine", price:750, image:"/images/products/pencil-set.jpg", images:["/images/products/pencil-set.jpg"], description:"Professional sketch pencils 6H to 6B.", features:["12 Pencils","6H to 6B","Tin Case","Break-resistant"], inStock:true, rating:4.4, reviewCount:25 },

  // Crockery
  { id:"c1", name:"Bone China Dinner Set 29 Pcs", slug:"dinner-set-29", category:"crockery", brand:"RoyalArte", price:8999, originalPrice:11999, image:"/images/products/dinner-set.jpg", images:["/images/products/dinner-set.jpg"], description:"Elegant 29-piece bone china dinner set.", features:["29 Pieces","Bone China","Gold Rim","Dishwasher Safe"], inStock:true, rating:4.8, reviewCount:42, badge:"Sale" },
  { id:"c2", name:"Tea Set Porcelain 14 Pcs", slug:"tea-set-14", category:"crockery", brand:"RoyalArte", price:4500, image:"/images/products/tea-set.jpg", images:["/images/products/tea-set.jpg"], description:"Fine porcelain tea set with teapot.", features:["14 Pieces","Porcelain","Floral","Gift Boxed"], inStock:true, rating:4.6, reviewCount:29, badge:"New" },
  { id:"c3", name:"Ceramic Coffee Mug Set (6 Pcs)", slug:"mug-set-6", category:"crockery", brand:"CupCraft", price:1800, image:"/images/products/mug-set.jpg", images:["/images/products/mug-set.jpg"], description:"Ceramic mugs with matte finish and wooden stand.", features:["6 Mugs","Matte Finish","Wooden Stand","350ml"], inStock:true, rating:4.4, reviewCount:17 },
  { id:"c4", name:"Glass Bowl Set (6 Pcs)", slug:"bowl-set-6", category:"crockery", brand:"GlassLine", price:1500, image:"/images/products/bowl-set.jpg", images:["/images/products/bowl-set.jpg"], description:"Tempered glass bowls, heat-resistant.", features:["6 Bowls","Tempered","Heat Resistant","Stackable"], inStock:true, rating:4.2, reviewCount:14 },
  { id:"c5", name:"Melamine Serving Tray Set", slug:"serving-tray-set", category:"crockery", brand:"CupCraft", price:2200, originalPrice:2800, image:"/images/products/serving-tray.jpg", images:["/images/products/serving-tray.jpg"], description:"3-piece melamine serving trays.", features:["3 Trays","Melamine","Marble Finish","Lightweight"], inStock:true, rating:4.3, reviewCount:10, badge:"Sale" },
  { id:"c6", name:"SS Cutlery Set 24 Pcs", slug:"ss-cutlery-24", category:"crockery", brand:"SteelCraft", price:3500, image:"/images/products/steel-cutlery.jpg", images:["/images/products/steel-cutlery.jpg"], description:"Mirror-polished stainless steel cutlery.", features:["24 Pieces","Mirror Polish","Gift Box","Service for 6"], inStock:true, rating:4.5, reviewCount:31 },
  { id:"c7", name:"Ceramic Plate Set 12 Pcs", slug:"plate-set-12", category:"crockery", brand:"RoyalArte", price:3200, image:"/images/products/plate-set.jpg", images:["/images/products/plate-set.jpg"], description:"Handcrafted ceramic plates with reactive glaze.", features:["12 Pieces","Handcrafted","Reactive Glaze","Dinner+Side"], inStock:true, rating:4.6, reviewCount:20, badge:"Hot" },
  { id:"c8", name:"Water Jug & Glass Set", slug:"jug-glass-set", category:"crockery", brand:"GlassLine", price:1350, image:"/images/products/jug-set.jpg", images:["/images/products/jug-set.jpg"], description:"1.5L glass jug with 6 matching glasses.", features:["7 Pieces","1.5L Jug","Cut Glass","Dishwasher Safe"], inStock:true, rating:4.1, reviewCount:12 },
];

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge);
}
export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString("en-PK")}`;
}
