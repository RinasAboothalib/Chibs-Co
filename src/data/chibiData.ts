import blackRedCouple from '../assets/instagram/couple-black-red-florals.jpg';
import sacredPair from '../assets/instagram/sacred-heart-and-our-lady.jpg';
import sacredPairHome from '../assets/instagram/sacred-pair-home-display.jpg';
export interface CreationItem {
  id: string;
  name: string;
  category: 'couples' | 'weddings' | 'graduation' | 'families' | 'pets' | 'gifts';
  categoryLabel: string;
  description: string;
  image: string;
  badge?: string;
  suggestedPrompt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
  fit?: 'contain'; // show the whole photo instead of cropping to the card
}

export interface GiftMoment {
  id: string;
  title: string;
  description: string;
  popularFor: string;
  icon: string;
}

// Bundled image assets via Vite ES imports
import logoImg from '../assets/images/chibs_logo_badge_1790424045068.jpg';
import heroImg from '../assets/images/hero_sweet_chibis_1790422314987.jpg';
import couplesImg from '../assets/images/chibi_couples_family_1790422327832.jpg';
import artistStudioImg from '../assets/images/chibi_artist_studio_1790422338113.jpg';
import workspaceImg from '../assets/images/chibi_desk_workspace_1790422349719.jpg';
import giftBoxImg from '../assets/images/chibi_gift_arrangement_1790422361236.jpg';
import workshopImg from '../assets/images/chibi_creative_workshop_1790422377531.jpg';
import petCompanionImg from '../assets/images/chibi_pet_companion_1790422390860.jpg';
import familyPortraitImg from '../assets/images/chibi_family_portrait_1790422402697.jpg';

export const BRAND_CONTACTS = {
  name: 'CHIBS & CO.',
  tagline: 'Hand-painted wooden dolls, made with love.',
  instagramHandle: '@chibs_n.co',
  instagramUrl: 'https://www.instagram.com/chibs_n.co/',
  whatsappNumber: '+94 76 770 3581',
  whatsappRaw: '94767703581',
  whatsappUrl: 'https://wa.me/94767703581',
  email: 'chibicuegallery@gmail.com',
  emailUrl: 'mailto:chibicuegallery@gmail.com',
  callUrl: 'tel:+94767703581',
  logo: logoImg,
};

// Image assets generated for the brand
export const IMAGES = {
  logo: logoImg,
  hero: heroImg,
  couples: couplesImg,
  artistStudio: artistStudioImg,
  workspace: workspaceImg,
  giftBox: giftBoxImg,
  workshop: workshopImg,
  petCompanion: petCompanionImg,
  familyPortrait: familyPortraitImg,
};

export const CREATIONS_DATA: CreationItem[] = [
  {
    id: 'creation-wedding',
    name: 'Weddings & Cake Topper',
    category: 'weddings',
    categoryLabel: 'Weddings',
    description: 'Handcrafted bridal gown and groom suit details, lace patterns, floral bouquets, and an engraved wooden base for your wedding day and anniversary.',
    image: IMAGES.couples,
    badge: 'Heirloom Keepsake',
    suggestedPrompt: 'Hello Chibs & Co.! I would love to commission a custom Wedding Sweet Chibis cake topper and keepsake set.',
  },
  {
    id: 'creation-graduation',
    name: 'Graduation Keepsake Chibi',
    category: 'graduation',
    categoryLabel: 'Graduation',
    description: 'Celebrate academic achievements with hand-painted graduation gowns, university faculty sashes, mortarboard caps, and diploma scrolls on solid hardwood.',
    image: IMAGES.workspace,
    badge: 'Milestone Gift',
    suggestedPrompt: 'Hi Chibs & Co.! I want to order a Graduation Sweet Chibi with customized university cap and gown.',
  },
  {
    id: 'creation-couple',
    name: 'Custom Couple Chibis',
    category: 'couples',
    categoryLabel: 'Couples',
    description: 'Hand-painted characters created from your story. Capturing wedding outfits, anniversaries, or everyday moments.',
    image: IMAGES.hero,
    badge: 'Customizable',
    suggestedPrompt: 'Hello Chibs & Co.! I would love to order a Custom Couple Chibi set.',
  },
  {
    id: 'creation-family',
    name: 'Family Portrait Set',
    category: 'families',
    categoryLabel: 'Families',
    description: 'Cherish your whole family in miniature wooden form. Tailored hairstyles, outfits, and height hierarchy.',
    image: IMAGES.familyPortrait,
    badge: 'Customizable',
    suggestedPrompt: 'Hi Chibs & Co.! I am interested in a customized Family Chibi set.',
  },
  {
    id: 'creation-pet',
    name: 'Pet Companion Chibi',
    category: 'pets',
    categoryLabel: 'Pets',
    description: 'A tiny wooden version of your favourite companion. Hand-painted markings, collar colors, and joyful charm.',
    image: IMAGES.petCompanion,
    badge: 'Customizable',
    suggestedPrompt: 'Hello! I would love to get a custom painted Pet Chibi of my furry best friend.',
  },
  {
    id: 'creation-gift',
    name: 'Premium Gift Sets',
    category: 'gifts',
    categoryLabel: 'Gift Sets',
    description: 'Curate the perfect gift box for special occasions, with our premium gift boxes and add-ons',
    image: IMAGES.giftBox,
    badge: 'Gift Ready',
    suggestedPrompt: 'Hello Chibs & Co.! I would like to curate a premium gift box with custom Sweet Chibis and add-ons.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-couple-red',
    title: 'Matching Black & Red Couple',
    subtitle: 'Hand-painted florals, gold-rimmed glasses',
    category: 'Couples',
    image: blackRedCouple,
    aspect: 'portrait',
    fit: 'contain',
  },
  {
    id: 'gal-sacred',
    title: 'Sacred Heart & Our Lady',
    subtitle: 'Painted devotional pair with rosary detail',
    category: 'Devotional',
    image: sacredPair,
    aspect: 'portrait',
    fit: 'contain',
  },
  {
    id: 'gal-sacred-home',
    title: 'Devotional Pair at Home',
    subtitle: 'Styled on a wooden board for the season',
    category: 'Devotional',
    image: sacredPairHome,
    aspect: 'portrait',
    fit: 'contain',
  },
  {
    id: 'gal-1',
    title: 'The Sweet Chibi Collection',
    subtitle: 'Hand-painted wooden characters on solid oak',
    category: 'Studio Feature',
    image: IMAGES.hero,
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    title: 'Custom Couple Keepsake',
    subtitle: 'Bespoke wedding attire with floral embroidery patterns',
    category: 'Couples',
    image: IMAGES.couples,
    aspect: 'portrait',
  },
  {
    id: 'gal-3',
    title: 'Hand-Lettered & Painted Details',
    subtitle: 'Delicate fine brush strokes in the artisan studio',
    category: 'Behind The Scenes',
    image: IMAGES.artistStudio,
    aspect: 'portrait',
  },
  {
    id: 'gal-4',
    title: 'Four-Piece Family Set',
    subtitle: 'Crafted for a milestone anniversary celebration',
    category: 'Families',
    image: IMAGES.familyPortrait,
    aspect: 'landscape',
  },
  {
    id: 'gal-5',
    title: 'Desk Companion Chibis',
    subtitle: 'Adding organic warmth and smiles to creative workspaces',
    category: 'Workspace',
    image: IMAGES.workspace,
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    title: 'Furry Companions in Miniature',
    subtitle: 'Hand-painted dog and cat peg dolls with real fur markings',
    category: 'Pets',
    image: IMAGES.petCompanion,
    aspect: 'square',
  },
  {
    id: 'gal-7',
    title: 'Artisan Gift Presentation',
    subtitle: 'Eco-conscious packaging with botanical accents',
    category: 'Gift Packaging',
    image: IMAGES.giftBox,
    aspect: 'square',
  },
  {
    id: 'gal-8',
    title: 'Summer Creative Workshop',
    subtitle: 'Hands-on wooden doll painting sessions with joyful makers',
    category: 'Events & Workshops',
    image: IMAGES.workshop,
    aspect: 'landscape',
  },
  {
    id: 'gal-9',
    title: 'Handcrafted Artisan Seal',
    subtitle: 'The authentic maker mark pressed onto every keepsake creation',
    category: 'Authenticity',
    image: IMAGES.logo,
    aspect: 'square',
  },
];

export const GIFT_MOMENTS: GiftMoment[] = [
  {
    id: 'birthday',
    title: 'Birthday Surprise',
    description: 'Celebrate their unique style, hobbies, and favorite colors in a charming miniature wooden doll.',
    popularFor: 'Friends & Family',
    icon: 'Cake',
  },
  {
    id: 'anniversary',
    title: 'Anniversary Keepsake',
    description: 'Recreate a memorable anniversary trip outfit, proposal moment, or first date memory.',
    popularFor: 'Couples',
    icon: 'Heart',
  },
  {
    id: 'wedding',
    title: 'Wedding & Cake Topper',
    description: 'A timeless keepsake capturing the bride and groom attire, flowers, and smiles to treasure forever.',
    popularFor: 'Newlyweds',
    icon: 'Gem',
  },
  {
    id: 'friendship',
    title: 'Friendship Token',
    description: 'A sweet memento of your best friend to keep on their bookshelf or bedside table.',
    popularFor: 'Best Friends',
    icon: 'Users',
  },
  {
    id: 'pet-lovers',
    title: 'Pet Lovers',
    description: 'Commemorate beloved cats, dogs, or companion animals with lovingly matched markings.',
    popularFor: 'Animal Lovers',
    icon: 'PawPrint',
  },
  {
    id: 'graduation',
    title: 'Graduation Milestone',
    description: 'Celebrate degree completions and academic achievements with tailored gowns, mortarboard caps, and diploma scrolls.',
    popularFor: 'Graduates & Proud Families',
    icon: 'Trophy',
  },
  {
    id: 'special-moments',
    title: 'Milestone Celebrations',
    description: 'New chapters, engagements, housewarmings, or heartfelt thank-you gifts preserved forever on hardwood.',
    popularFor: 'Cherished Moments',
    icon: 'Gift',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 't-1',
    quote: 'Our Sweet Chibi wedding cake toppers were the highlight of our reception! The artist captured the lace pattern on my gown and Dinuka’s navy linen suit so accurately. They now sit on our bedroom dresser as our favorite keepsake.',
    author: 'Tharushi & Dinuka',
    occasion: 'Weddings & Cake Topper',
    location: 'Colombo, Sri Lanka',
  },
  {
    id: 't-2',
    quote: 'I commissioned a graduation Sweet Chibi for my daughter’s law degree convocation, complete with her university faculty hood and mortarboard. When she opened the kraft gift box, she literally burst into tears of joy. Outstanding craftsmanship!',
    author: 'Shenali Mendis',
    occasion: 'Graduation Keepsake',
    location: 'Custom Commission',
  },
  {
    id: 't-3',
    quote: 'We curated a premium gift box for our 5th wooden anniversary with couple chibis and our little beagle Milo. The botanical packaging, handwritten calligraphy card, and smooth painted wood felt deeply thoughtful and heirloom-grade.',
    author: 'Kaveesha & Liam',
    occasion: '5th Anniversary Gift Set',
    location: 'Overseas Delivery',
  },
  {
    id: 't-4',
    quote: 'A customized family set of 4 plus our two cats. The patience and care taken to capture my mom’s glasses and my dad’s favorite checkered shirt was unbelievable. We couldn’t be happier with our Sweet Chibis!',
    author: 'Ruwani Fernando',
    occasion: 'Family Portrait Set',
    location: 'Kandy, Sri Lanka',
  },
];
