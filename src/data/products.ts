export type ProductCategory = 'Uniforms' | 'Apparel' | 'Fabrics & Extras';

export interface ProductItem {
  id: number;
  slug: string;
  name: string;
  ghostText: string;
  category: ProductCategory;
  image: string;
  bg: string;
  panel: string;
  shortDescription: string;
  fullDescription: string;
  specs: string[];
  sectors: string[];
}

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Uniforms',
  'Apparel',
  'Fabrics & Extras',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 1,
    slug: 'school-uniforms',
    name: 'School Uniforms',
    ghostText: 'SCHOOL UNIFORMS',
    category: 'Uniforms',
    image: '/products/01-school-uniforms.png',
    bg: '#16325B',
    panel: '#1E4174',
    shortDescription:
      'Durable, breathable school shirts, pinafores, trousers, and ties tailored for all-day student comfort and wash-after-wash crispness.',
    fullDescription:
      'Crafted from colorfast cotton-poly blends that withstand daily classroom wear and frequent washing. We manufacture complete institutional sets—including shirts, skirts, pinafores, trousers, blazers, belts, and house ties—with custom school crest embroidery.',
    specs: ['Colorfast Twill & Poplin', 'Custom Crest Embroidery', 'Full Size Range', 'Bulk Ready'],
    sectors: ['Schools', 'Colleges'],
  },
  {
    id: 2,
    slug: 'corporate-shirts',
    name: 'Corporate Shirts',
    ghostText: 'CORPORATE SHIRTS',
    category: 'Uniforms',
    image: '/products/02-corporate-shirts.png',
    bg: '#244B7A',
    panel: '#2F5E96',
    shortDescription:
      'Sharp, tailored formal office shirts in breathable cotton poplin and easy-care blends—finished with crisp collars and subtle brand embroidery.',
    fullDescription:
      'Designed to give teams a cohesive, executive presence from front desk to boardroom. Our corporate shirts feature precision stitching, wrinkle-resistant finishes, custom sleeve and collar options, and clean monogram or logo embroidery.',
    specs: ['100% Cotton / PC Blends', 'Wrinkle-Resistant', 'Men & Women Cuts', 'Logo Embroidery'],
    sectors: ['Corporate Offices', 'Banks & Showrooms'],
  },
  {
    id: 3,
    slug: 'corporate-t-shirts',
    name: 'Corporate T-Shirts',
    ghostText: 'CORPORATE T-SHIRTS',
    category: 'Apparel',
    image: '/products/03-corporate-tshirts.png',
    bg: '#E86222',
    panel: '#F07B42',
    shortDescription:
      'Premium pique polo and round-neck team T-shirts with custom collar tipping, breathable knit fabric, and high-precision brand printing.',
    fullDescription:
      'Ideal for daily smart-casual uniforms, onboarding kits, trade shows, and corporate events. Choose from rich cotton pique, dry-fit polyester, or honeycomb knits customized with Pantone-matched trims, piping, embroidery, or DTF/screen prints.',
    specs: ['Cotton Pique & Dry-Fit', 'Custom Collar Tipping', '180–240 GSM', 'Print & Embroidery'],
    sectors: ['Corporate Teams', 'Events & Retail'],
  },
  {
    id: 4,
    slug: 'workwear-industrial-uniforms',
    name: 'Workwear & Industrial Uniforms',
    ghostText: 'WORKWEAR',
    category: 'Uniforms',
    image: '/products/04-workwear-industrial.png',
    bg: '#1B3A34',
    panel: '#264E46',
    shortDescription:
      'Heavy-duty high-visibility safety shirts, coveralls, and factory uniforms engineered with reinforced seams and reflective safety bands.',
    fullDescription:
      'Built for demanding shop floors, logistics hubs, and construction sites. Our industrial workwear combines tough cotton drill and fire/stain-resistant options with 3M-grade reflective taping, utility pockets, and triple-stitched durability.',
    specs: ['Hi-Vis Reflective Tape', 'Heavy-Duty Twill Drill', 'Reinforced Stitching', 'Safety Compliant'],
    sectors: ['Factories', 'Construction & Logistics'],
  },
  {
    id: 5,
    slug: 'hoodies-sweatshirts',
    name: 'Hoodies & Sweatshirts',
    ghostText: 'HOODIES',
    category: 'Apparel',
    image: '/products/05-hoodies-sweatshirts.png',
    bg: '#2E3B6E',
    panel: '#3B4C8A',
    shortDescription:
      'Plush brushed-fleece hoodies and crew-neck sweatshirts designed for campus wear, tech teams, and winter corporate branding.',
    fullDescription:
      'Warm, structured, and built to hold their shape after repeated washes. Manufactured in heavy 300–380 GSM cotton fleece with double-lined hoods, sturdy ribbing, kangaroo pockets, and custom chest or back branding.',
    specs: ['300–380 GSM Fleece', 'Pre-Shrunk Cotton', 'Double-Layer Hood', 'Custom Branding'],
    sectors: ['Colleges', 'Corporate & Tech Teams'],
  },
  {
    id: 6,
    slug: 'jackets-wind-cheaters',
    name: 'Jackets & Wind-Cheaters',
    ghostText: 'JACKETS',
    category: 'Apparel',
    image: '/products/06-jackets-windcheaters.png',
    bg: '#1F2D3D',
    panel: '#2C3F54',
    shortDescription:
      'Weather-ready softshell jackets and lightweight zip-up wind-cheaters with clean corporate silhouettes and water-repellent shells.',
    fullDescription:
      'Keep outdoor staff, field teams, and executives comfortable in wind and light rain without compromising brand identity. Available in padded, fleece-lined, and breathable mesh-lined variants with concealed pockets and custom zippers.',
    specs: ['Water-Repellent Shell', 'Wind-Resistant', 'Zippered Pockets', 'Breathable Lining'],
    sectors: ['Field Teams', 'Corporate & Logistics'],
  },
  {
    id: 7,
    slug: 'scrubs-healthcare-uniforms',
    name: 'Scrubs & Healthcare Uniforms',
    ghostText: 'HEALTHCARE',
    category: 'Uniforms',
    image: '/products/07-scrubs-healthcare.png',
    bg: '#0E6B8A',
    panel: '#1884A8',
    shortDescription:
      'Hygienic, breathable medical scrubs, lab coats, and nursing tunics with functional pockets and optional antimicrobial finishes.',
    fullDescription:
      'Engineered for long hospital shifts with four-way comfort, easy stain release, and soft skin-friendly weaves. We supply color-coded department scrubs, doctor coats, ward uniforms, and patient gowns with crisp institutional embroidery.',
    specs: ['Antimicrobial Option', 'Breathable Weave', 'Utility Pockets', 'Color-Coded Sets'],
    sectors: ['Hospitals', 'Clinics & Labs'],
  },
  {
    id: 8,
    slug: 'chef-hospitality-wear',
    name: 'Chef & Hospitality Wear',
    ghostText: 'CHEF WEAR',
    category: 'Uniforms',
    image: '/products/08-chef-hospitality.png',
    bg: '#8C3B2B',
    panel: '#A84B39',
    shortDescription:
      'Crisp double-breasted chef coats, aprons, housekeeping sets, and front-office attire crafted for luxury hotels and culinary kitchens.',
    fullDescription:
      'Heat-tolerant, stain-resistant, and tailored for effortless movement during peak service hours. From classic knotted-button chef coats and pleated toques to banquet waistcoats and spa attire, every piece elevates guest impressions.',
    specs: ['Heat-Tolerant Cotton', 'Stain-Release Finish', 'Double-Breasted Cut', 'Apron & Hat Sets'],
    sectors: ['Hotels', 'Restaurants & Catering'],
  },
  {
    id: 9,
    slug: 'caps-promotional-wear',
    name: 'Caps & Promotional Wear',
    ghostText: 'PROMO WEAR',
    category: 'Apparel',
    image: '/products/09-caps-promotional.png',
    bg: '#C86D2D',
    panel: '#DC8243',
    shortDescription:
      'Custom-embroidered baseball caps, canvas tote bags, and event merchandise built to amplify brand visibility at scale.',
    fullDescription:
      'Complete your promotional campaigns, product launches, and corporate gifting kits with coordinated caps, eco-friendly canvas totes, drawstring bags, and event wear—all Pantone-matched and branded with clean embroidery or printing.',
    specs: ['6-Panel Structured Caps', 'Heavy Canvas Totes', '3D & Flat Embroidery', 'Campaign Bulk Packs'],
    sectors: ['Events', 'Corporate & Retail'],
  },
  {
    id: 10,
    slug: 'ready-to-use-fabric',
    name: 'Ready to Use Fabric',
    ghostText: 'READY FABRIC',
    category: 'Fabrics & Extras',
    image: '/products/10-ready-to-use-fabric.png',
    bg: '#3B4D70',
    panel: '#4C628C',
    shortDescription:
      'Stocked bulk rolls of premium cotton, poly-viscose, twill, suiting, and shirting fabrics ready for immediate stitching and dispatch.',
    fullDescription:
      'Skip long mill lead times with our ready-stock uniform fabric library. Available in rich solids, checks, stripes, and custom corporate shades—ideal for garment units, institutions, and repeat uniform replenishment programs.',
    specs: ['Ready Bulk Stock', 'Shirting & Suiting', 'Shade Consistency', 'Fast Mill Dispatch'],
    sectors: ['Institutions', 'Tailors & Garment Units'],
  },
  {
    id: 11,
    slug: 'special-finish',
    name: 'Special Finish',
    ghostText: 'SPECIAL FINISH',
    category: 'Fabrics & Extras',
    image: '/products/11-special-finish.png',
    bg: '#0D2B4E',
    panel: '#173E6D',
    shortDescription:
      'Performance-treated textiles featuring water-repellent, stain-resistant, wrinkle-free, UV-protective, and antimicrobial finishes.',
    fullDescription:
      'Upgrade standard uniforms with engineered textile protection tailored to your environment. Our special finishing treatments extend garment lifespan, boost wearer hygiene and comfort, and reduce daily maintenance across high-usage teams.',
    specs: ['Water & Stain Repellent', 'Antimicrobial Shield', 'Easy-Iron Wrinkle Free', 'Lab-Tested Durability'],
    sectors: ['Healthcare', 'Hospitality & Industry'],
  },
  {
    id: 12,
    slug: 'customised-stationery',
    name: 'Customised Stationery',
    ghostText: 'STATIONERY',
    category: 'Fabrics & Extras',
    image: '/products/12-customised-stationery.png',
    bg: '#D95A2B',
    panel: '#E57147',
    shortDescription:
      'Branded diaries, lanyards, ID holders, presentation folders, and corporate pens crafted to complete your onboarding and event kits.',
    fullDescription:
      'Deliver a cohesive brand experience beyond apparel. We design and supply custom-branded leatherette notebooks, satin/woven lanyards, ID badges, welcome folders, and executive pens matching your uniform colors and logo.',
    specs: ['Branded Diaries & Pens', 'Woven ID Lanyards', 'Welcome Kit Bundling', 'Custom Logo Foil/Print'],
    sectors: ['Corporate Onboarding', 'Schools & Conferences'],
  },
];
