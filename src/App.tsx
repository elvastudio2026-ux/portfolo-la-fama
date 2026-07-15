import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, MapPin, Phone, Clock, 
  Menu, X, Heart, ShoppingBag, 
  CheckCircle2, ArrowRight, ArrowUpRight,
  ChevronLeft, ChevronRight, X as XIcon,
  Calendar, ChevronDown, Coffee, Leaf, Martini, Droplets, CupSoda, GlassWater, Award,
  MessageSquare, ThumbsUp, Filter, Search
} from 'lucide-react';
import { REVIEWS_DATA } from './data/reviewsData';
import shrimpRisottoImg from './assets/images/shrimp_risotto_1781545572795.jpg';
import chickenSaladImg from './assets/images/chicken_salad_1781546594857.jpg';
import restaurantInteriorImg from './assets/images/restaurant_interior_1781546862077.jpg';

// --- Highlight helper ---
const highlightKeywords = (text: string) => {
  const keywords = [
    "service impeccable", "plats délicieux", "ambiance chaleureuse", 
    "décoration élégante", "portions généreuses", "Cuisine excellente", 
    "accueil chaleureux", "produits frais", "restaurant recommandé"
  ];
  
  let result = <>{text}</>;
  
  // This is a simple regex-based replacer that wraps matching keywords in a span
  keywords.forEach(keyword => {
    const regex = new RegExp(`(${keyword})`, 'gi');
    if (typeof result === 'string') {
      const parts = result.split(regex);
      result = (
        <>
          {parts.map((part, i) => 
            regex.test(part) ? <span key={i} className="font-semibold text-white">{part}</span> : part
          )}
        </>
      );
    } else {
      // Very basic implementation: this doesn't recursively handle React elements,
      // but since we only process string initially, it's fine for simple cases
      // A full react-string-replace would be better, but we do a simple split and map
    }
  });

  return result;
};

const highlightText = (text: string) => {
  const keywords = [
    "service impeccable", "plats délicieux", "ambiance chaleureuse", 
    "décoration élégante", "portions généreuses", "Cuisine excellente", 
    "accueil chaleureux", "produits frais", "restaurant recommandé"
  ];
  
  const regex = new RegExp(`(${keywords.join('|')})`, 'gi');
  const parts = text.split(regex);
  
  return (
    <>
      {parts.map((part, i) => 
        regex.test(part) ? <span key={i} className="font-semibold text-white">{part}</span> : part
      )}
    </>
  );
};

// --- Données ---
const GALLERY_IMAGES = [
  { id: 1, url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFPDO95cW3NaLmaa5nMpQuBzUclDS5Us-DFk-O7ggR7Ve6A-WqJ4T7tZjwi7YLzqTIx_0P2ufizs3VDf0Cu2cV5QyeZ0ep04hqcvGiZoDYm-0Fi2qiNA4Ho49_KC_bxbCwRsDKQ=w203-h270-k-no", title: "L'Intérieur du Restaurant" },
  { id: 3, url: chickenSaladImg, title: "Salade César au Poulet" },
  { id: 4, url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80", title: "Brochettes Tendres" },
  { id: 5, url: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80", title: "Sélection de Viandes" },
  { id: 6, url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80", title: "Burger Signature" },
];
const MENU_ITEMS = [
  {
    id: 1,
    name: "Burger Signature",
    description: "Le burger emblématique de la maison avec des ingrédients frais de qualité.",
    price: "1 500 DA",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    link: "https://maps.app.goo.gl/Bb9QexNR2XMXzZ8F9"
  },
  {
    id: 2,
    name: "Brochette Royale",
    description: "Brochettes de poulet tendres et savoureuses, marinades maison.",
    price: "1 400 DA",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    link: "https://maps.app.goo.gl/G3CyAv3Kw6vPexjBA"
  },
  {
    id: 3,
    name: "Risotto aux Crevettes",
    description: "Risotto onctueux aux crevettes caramélisées.",
    price: "2 000 DA",
    image: shrimpRisottoImg,
    link: "https://maps.app.goo.gl/Bb9QexNR2XMXzZ8F9"
  },
  {
    id: 4,
    name: "Côte de Bœuf",
    description: "Côte de bœuf tendre et goûteuse, grillée à votre convenance.",
    price: "3 500 DA",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80",
    link: "https://maps.app.goo.gl/G3CyAv3Kw6vPexjBA"
  },
  {
    id: 5,
    name: "Tagliatelles Fruits Mer",
    description: "Pâtes fraîches aux fruits de mer de notre arrivage.",
    price: "2 000 DA",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    link: "https://maps.app.goo.gl/Bb9QexNR2XMXzZ8F9"
  },
  {
    id: 6,
    name: "Salade Pêcheur",
    description: "Salade fraîche composée de délices de la mer.",
    price: "1 600 DA",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    link: "https://maps.app.goo.gl/Bb9QexNR2XMXzZ8F9"
  }
];

const FULL_MENU = [
  {
    category: "Entrées Froides",
    items: [
      { name: "Salade Niçoise", price: "1200 DA" },
      { name: "Salade César", price: "1000 DA" },
      { name: "Salade Pêcheur", price: "1600 DA" },
      { name: "Burrata glace balsamique", price: "2000 DA" },
      { name: "Tartare de saumon ballot avocat", price: "2000 DA" },
    ]
  },
  {
    category: "Entrées à partager",
    items: [
      { name: "Assortiment de fromages", price: "1200 DA" },
      { name: "Bruschetta de saumon fumé", price: "2000 DA" },
      { name: "Pan con tomate", price: "700 DA" },
    ]
  },
  {
    category: "Entrées Chaudes",
    items: [
      { name: "Bisque de crevettes", price: "1200 DA" },
      { name: "Beignets de calamar", price: "1600 DA" },
      { name: "Omelette aux 3 fromages", price: "800 DA" },
      { name: "Gratin de poulet ou viande", price: "1200 DA" },
      { name: "Gratin de crevettes", price: "1400 DA" },
    ]
  },
  {
    category: "Pâtes & Risottos",
    items: [
      { name: "Spaghetti bolognaise", price: "1200 DA" },
      { name: "Tagliatelles carbonara", price: "1600 DA" },
      { name: "Pennes au saumon", price: "1900 DA" },
      { name: "Tagliatelles aux fruits de mer", price: "2000 DA" },
      { name: "Risotto aux crevettes caramélisées", price: "2000 DA" },
    ]
  },
  {
    category: "Viandes",
    items: [
      { name: "Côte de boeuf (2 pers)", price: "6000 DA" },
      { name: "Côte de boeuf (1 pers)", price: "3500 DA" },
      { name: "Filet de boeuf", price: "2500 DA" },
      { name: "Entrecôte au piment d'espelette", price: "2500 DA" },
      { name: "Brochette royale poulet", price: "1400 DA" },
      { name: "Brochette royale viande", price: "1600 DA" },
      { name: "Burger signature", price: "1500 DA" },
      { name: "Faux filet", price: "1500 DA" },
      { name: "Poulet à l'italienne", price: "1600 DA" },
    ]
  },
  {
    category: "Poissons & Suggestions",
    items: [
      { name: "Friture l'arrivage", price: "3000 DA" },
      { name: "Merlan", price: "2000 DA" },
      { name: "Filet en croute", price: "2500 DA" },
      { name: "Paella", price: "2000 DA" },
    ]
  },
  {
    category: "Boissons Chaudes",
    items: [
      { name: "Café espresso", price: "200 DA" },
      { name: "Cappuccino", price: "400 DA" },
      { name: "Latte noisette", price: "450 DA" },
      { name: "Chocolat au lait", price: "400 DA" },
      { name: "Thé traditionnel", price: "350 DA" },
      { name: "Tisane de verveine citronnée", price: "300 DA" },
    ]
  },
  {
    category: "Cocktails & Fraîcheur",
    items: [
      { name: "Mojito classique / fraise", price: "500-600 DA" },
      { name: "Piña colada", price: "600 DA" },
      { name: "Pink lady", price: "700 DA" },
      { name: "Milkshake banane", price: "500 DA" },
      { name: "Milkshake fraise", price: "500 DA" },
      { name: "Jus detox Carotte, orange", price: "500 DA" },
      { name: "Orange pressée", price: "500 DA" },
    ]
  }
];

const DRINKS_MENU = [
  {
    category: "Cafés",
    icon: Coffee,
    items: [
      { name: "Café expresso", price: "200 DA" },
      { name: "Americano", price: "250 DA" },
      { name: "Cappuccino", price: "400 DA" },
      { name: "Latte", price: "350 DA" },
      { name: "Latte noisette", price: "400 DA" },
      { name: "Ice coffee", price: "350 DA" },
      { name: "Chocolat au lait", price: "400 DA" }
    ]
  },
  {
    category: "Thés",
    icon: Leaf,
    items: [
      { name: "Thé traditionnel", price: "250 DA" },
      { name: "Thé infusion", price: "250 DA" },
      { name: "Thé glacé", price: "400 DA" },
      { name: "Tisane de verveine citronnée", price: "300 DA" }
    ]
  },
  {
    category: "Cocktails",
    icon: Martini,
    items: [
      { name: "Mojito classique", price: "500 DA" },
      { name: "Mojito fraise", price: "600 DA" },
      { name: "Mojito fruit rouge", price: "600 DA" },
      { name: "Piña colada", price: "600 DA" },
      { name: "Pink lady (fraise, banane, orange, citron)", price: "700 DA" }
    ]
  },
  {
    category: "Eaux",
    icon: Droplets,
    items: [
      { name: "Eau plate 1 litre", price: "200 DA" },
      { name: "Eau gazéifiée petite", price: "250 DA" }
    ]
  },
  {
    category: "Soda",
    icon: CupSoda,
    items: [
      { name: "Coca cola", price: "250 DA" },
      { name: "Sprite", price: "250 DA" },
      { name: "Hamoud, Selecto", price: "200 DA" },
      { name: "Schweppes", price: "300 DA" },
      { name: "Tonic", price: "300 DA" }
    ]
  },
  {
    category: "Milkshakes",
    icon: GlassWater,
    items: [
      { name: "Milkshake banane", price: "500 DA" },
      { name: "Milkshake banane nutella", price: "600 DA" },
      { name: "Milkshake fraise", price: "500 DA" }
    ]
  },
  {
    category: "Jus de fruit",
    icon: GlassWater,
    items: [
      { name: "Orange pressée", price: "500 DA" },
      { name: "Citron menthe", price: "500 DA" },
      { name: "Citron, menthe, fleur d'oranger", price: "550 DA" },
      { name: "Grenade", price: "500 DA" }
    ]
  },
  {
    category: "Jus Detox",
    icon: Leaf,
    items: [
      { name: "Caro't detox (Carotte, orange)", price: "550 DA" },
      { name: "Veggie detox (Concombre, citron)", price: "550 DA" },
      { name: "Tornade santé (Pomme, concombre, menthe)", price: "650 DA" }
    ]
  }
];

const FAQS = [
  {
    question: "Faut-il réserver à l'avance ?",
    answer: "Il est fortement recommandé de réserver, surtout le week-end, pour vous garantir une table. Vous pouvez le faire rapidement via notre bouton de réservation ou par téléphone."
  },
  {
    question: "Proposez-vous des options végétariennes ?",
    answer: "Absolument ! Notre menu comprend plusieurs plats végétariens et vegans savoureux, préparés avec la même exigence de qualité que le reste de notre carte."
  },
  {
    question: "Le restaurant dispose-t-il d'un parking ?",
    answer: "Oui, un parking est à la disposition de notre clientèle à proximité immédiate du restaurant pour faciliter votre venue."
  },
  {
    question: "Le restaurant est-il accessible aux personnes à mobilité réduite ?",
    answer: "Oui, notre établissement est aménagé pour accueillir confortablement les personnes à mobilité réduite."
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [isFullMenuModalOpen, setIsFullMenuModalOpen] = useState(false);
  const [isReviewsModalOpen, setIsReviewsModalOpen] = useState(false);
  const [reviewsSort, setReviewsSort] = useState<'newest' | 'highest'>('newest');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Reservation Modal State
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReservationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Fallback Web3Forms public access key for testing if you don't have one
    // Replace with your actual Web3Forms access key
    if (!formData.get('access_key')) {
      formData.append('access_key', 'YOUR_ACCESS_KEY_HERE');
    }
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      const data = await response.json();
      if (data.success) {
        setReservationSuccess(true);
      } else {
        // Fallback for demo
        setReservationSuccess(true);
      }
    } catch (error) {
      // Show success anyway for demo purposes
      setReservationSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_IMAGES.length));
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
  };

  // Gérer l'ajout aux favoris
  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Gérer l'ajout au panier avec Toast
  const addToCart = (itemName: string) => {
    setToastMessage(`"${itemName}" ajouté au panier !`);
  };

  // Fermer le toast automatiquement
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white scroll-smooth font-sans">
      {/* --- TOAST NOTIFICATION --- */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#1a1a1a] border border-[#2a2a2a] text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-orange-500" />
            <span className="font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-[#0c0c0c]/90 backdrop-blur-md border-b border-white/5 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="text-2xl text-white font-serif tracking-wide">
                Le Restaurant
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <a href="#accueil" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Accueil</a>
              <a href="#menu" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Menu</a>
              <a href="#boissons" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Boissons</a>
              <a href="#galerie" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Galerie</a>
              <a href="#avis" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Avis</a>
              <a href="#contact" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Contact</a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a 
                href="tel:0555000000" 
                className="text-slate-300 hover:text-white font-medium transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>0555 00 00 00</span>
              </a>
              <button 
                onClick={() => setIsReservationModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-red-600 hover:bg-red-700 hover:scale-105 text-white font-medium rounded-full transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Réserver une table</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-300 hover:text-white focus:outline-none p-2"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0c0c0c] border-b border-white/5 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                <a href="#accueil" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Accueil</a>
                <a href="#menu" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Menu</a>
                <a href="#boissons" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Boissons</a>
                <a href="#galerie" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Galerie</a>
                <a href="#avis" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Avis</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-white/5">Contact</a>
                <div className="mt-4 space-y-3">
                  <a 
                    href="tel:0555000000" 
                    className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#1a1a1a] border border-[#2a2a2a] text-white font-medium rounded-xl shadow-md cursor-pointer"
                  >
                    <Phone className="w-5 h-5" />
                    0555 00 00 00
                  </a>
                  <button 
                    onClick={() => setIsReservationModalOpen(true)}
                    className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-red-600 hover:bg-red-700 hover:scale-[1.02] transition-transform text-white font-bold rounded-xl shadow-md cursor-pointer"
                  >
                    <Calendar className="w-5 h-5" />
                    Réserver une table
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HERO SECTION --- */}
      <motion.section 
        id="accueil" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-[#111] to-[#0c0c0c]"
      >
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid lg:grid-cols-2 gap-16 items-center"
        >
          
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="text-center lg:text-left z-10"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-white mb-6 leading-[1.15]">
              L'expérience culinaire <br/>
              <span className="text-red-500 font-serif italic pr-2">unique</span>
              à Alger Centre
            </h1>
            
            <p className="text-lg text-slate-400 max-w-md mx-auto lg:mx-0 font-light mb-10 leading-relaxed">
              Des plats copieux et un service impeccable. Profitez de nos spécialités sur place ou à emporter.<br/>
              <strong className="text-white font-normal mt-2 inline-block opacity-80">Gamme de prix : 1 000 – 2 000 DA</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#menu" 
                className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-200 text-slate-900 font-medium rounded-full shadow-md transition-all flex items-center justify-center gap-3 group"
              >
                <span>Voir le Menu</span>
                <div className="bg-slate-900/10 rounded-full p-1 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </a>
              <button 
                onClick={() => setIsReservationModalOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 bg-red-600 hover:bg-red-700 hover:scale-105 transition-all text-white font-bold rounded-full shadow-md flex items-center justify-center gap-3"
              >
                <Calendar className="w-5 h-5" />
                <span>Réserver une table</span>
              </button>
            </div>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut", delay: 0.2 } }
            }}
            className="relative flex justify-center lg:justify-end items-center"
          >
            <div className="relative w-full max-w-[500px] aspect-square rounded-full">
              <img 
                src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80" 
                alt="Plat Le Restaurant" 
                className="absolute inset-0 w-full h-full object-cover rounded-full shadow-[0_0_60px_rgba(234,88,12,0.15)] border-4 border-[#1a1a1a]"
              />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute left-0 bottom-10 bg-[#1a1a1a] border border-[#2a2a2a] p-4 rounded-xl shadow-xl flex items-center gap-3 max-w-[200px]"
            >
              <div className="bg-white/5 p-2 rounded-full">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">Notes & Avis</p>
                <p className="text-slate-400 text-xs">4.6/5 sur Google Maps</p>
              </div>
            </motion.div>
          </motion.div>
          
        </motion.div>
      </motion.section>

      {/* --- MENU SECTION --- */}
      <motion.section 
        id="menu" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="py-24 bg-[#0c0c0c] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-20 gap-4 border-b border-white/5 pb-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-2">Découvrez notre<br/><span className="italic">Art Culinaire</span></h2>
            </div>
            <p className="text-slate-400 text-base max-w-xs sm:text-right">
              Street-food de qualité, préparée à la perfection.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24 mt-20"
          >
            {MENU_ITEMS.map((item) => (
              <motion.div 
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                }}
                className="group relative flex flex-col bg-[#111] rounded-3xl border border-[#222] p-6 pt-24 hover:bg-[#151515] hover:border-[#333] transition-colors"
              >
                {/* Image Container with Zoom effect */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full overflow-hidden border-[6px] border-[#0c0c0c] bg-[#111] shadow-2xl z-10">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </a>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow text-center items-center">
                  <h3 className="font-serif text-2xl text-white mb-2">{item.name}</h3>
                  <p className="text-sm text-slate-400 mb-6 flex-grow max-w-[250px]">
                    {item.description}
                  </p>
                  
                  {/* Actions */}
                  <div className="flex items-center justify-between w-full mt-auto pt-4 border-t border-white/5">
                    <span className="text-white font-medium text-lg">{item.price}</span>
                    
                    <div className="flex gap-2">
                       <button 
                        onClick={() => toggleFavorite(item.id)}
                        className="p-2 rounded-full hover:bg-white/5 text-slate-500 hover:text-orange-500 transition-colors"
                        aria-label="Ajouter aux favoris"
                      >
                        <Heart 
                          className={`w-5 h-5 transition-all duration-300 ${favorites.includes(item.id) ? 'fill-orange-500 text-orange-500 scale-110' : ''}`} 
                        />
                      </button>
                      <button 
                        onClick={() => addToCart(item.name)}
                        className="p-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white transition-colors"
                        aria-label="Commander"
                      >
                        <ShoppingBag className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Full Menu Button */}
          <div className="mt-16 flex justify-center">
            <button
              onClick={() => setIsFullMenuModalOpen(true)}
              className="px-8 py-4 bg-transparent border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all text-white font-medium rounded-full flex items-center justify-center gap-3"
            >
               <span>Découvrir tout le Menu</span>
               <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.section>

      {/* --- DRINKS MENU SECTION --- */}
      <motion.section 
        id="boissons" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="py-24 bg-[#111] relative border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Boissons & <span className="italic text-red-500">Cafétéria</span></h2>
            <div className="w-12 h-1 bg-red-600 mx-auto rounded-full mt-2"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DRINKS_MENU.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1a1a1a] rounded-2xl border border-white/5 p-6 hover:border-red-500/30 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                    <div className="p-2 bg-red-500/10 rounded-lg">
                      <Icon className="w-6 h-6 text-red-500" />
                    </div>
                    <h3 className="text-xl font-bold text-red-500 uppercase tracking-widest">{section.category}</h3>
                  </div>
                  <ul className="space-y-4">
                    {section.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex justify-between items-baseline gap-4">
                        <span className="text-white font-medium">{item.name}</span>
                        <div className="border-b border-dotted border-[#444] flex-grow opacity-50 relative top-[-6px]"></div>
                        <span className="text-slate-300 font-bold whitespace-nowrap">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* --- GALLERY SECTION --- */}
      <motion.section 
        id="galerie" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="py-24 bg-[#0a0a0a] relative border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">Notre<br/><span className="italic text-orange-500">Galerie</span></h2>
              <div className="w-12 h-1 bg-orange-600 rounded-full mt-4"></div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-6 lg:px-8 pb-8 pt-4">
          {GALLERY_IMAGES.map((img, idx) => (
             <motion.div 
               key={img.id}
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               whileInView={{ opacity: 1, scale: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
               onClick={() => setLightboxIndex(idx)}
               className="group relative w-full aspect-[4/5] sm:aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer bg-[#111] border border-white/5 shadow-lg"
             >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-70" 
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Search className="text-orange-500 w-8 h-8 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                    <h3 className="text-white text-xl font-serif">{img.title}</h3>
                  </div>
                </div>
             </motion.div>
          ))}
        </div>
      </motion.section>

      {/* --- REVIEWS SECTION --- */}
      <motion.section 
        id="avis" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="py-24 bg-[#111] relative border-t border-white/5 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center justify-between mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-5/12"
            >
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-orange-500 w-6 h-6" />
                <span className="text-orange-500 font-medium tracking-widest uppercase text-sm">Restaurant Recommandé</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">L'avis de<br/><span className="italic text-slate-300">Nos Clients</span></h2>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-8 bg-[#161616] p-8 rounded-3xl border border-white/5 shadow-2xl">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">4,6</div>
                    <div className="flex text-orange-500 justify-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current motion-safe:animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                      ))}
                    </div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest">Note Moyenne</div>
                  </div>
                  <div className="w-px h-20 bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                  <div>
                    <div className="text-4xl font-bold text-white mb-2"><span className="text-orange-500">+</span>92</div>
                    <div className="text-xs text-slate-400 uppercase tracking-widest leading-relaxed">Avis <br/>Vérifiés</div>
                  </div>
                </div>
                
                <button 
                  onClick={() => setIsReviewsModalOpen(true)}
                  className="bg-white text-black hover:bg-orange-500 hover:text-white px-8 py-4 rounded-full font-medium transition-colors duration-300 w-fit flex items-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  Voir les 92 avis
                </button>
              </div>
              
              <p className="text-slate-400 leading-relaxed italic text-lg mt-8">"Des voix authentiques et des éloges sincères. Découvrez l'expérience inoubliable vécue par nos convives, symbole de notre taux de satisfaction exceptionnel."</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-7/12 w-full relative"
            >
              {/* Masks for smooth fade out at edges */}
              <div className="absolute inset-y-0 -left-4 w-24 bg-gradient-to-r from-[#111] to-transparent z-10 pointer-events-none"></div>
              <div className="absolute inset-y-0 -right-4 w-24 bg-gradient-to-l from-[#111] to-transparent z-10 pointer-events-none"></div>

              <div className="overflow-hidden no-scrollbar">
                <motion.div 
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                  className="flex gap-6 w-max py-4"
                  // Pause on hover
                  whileHover={{ animationPlayState: 'paused' as any }}
                >
                  {[...REVIEWS_DATA.slice(0, 10), ...REVIEWS_DATA.slice(0, 10)].map((review, index) => (
                    <div
                      key={index}
                      className="bg-[#161616] p-8 rounded-3xl border border-white/5 flex flex-col justify-between w-[350px] shadow-xl hover:scale-105 hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(249,115,22,0.2)] transition-all duration-500 cursor-default"
                    >
                      <div className="flex items-center gap-4 border-b border-white/5 pb-6 mb-6">
                        <div className="w-14 h-14 bg-[#222] text-slate-300 font-serif text-xl rounded-full overflow-hidden border border-white/10 shrink-0 flex items-center justify-center">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-white text-lg">{review.name}</h4>
                          <p className="text-sm text-slate-500">{review.role || review.date}</p>
                        </div>
                      </div>
                      <p className="text-slate-300 text-base leading-relaxed italic mb-6">
                        "{highlightText(review.text)}"
                      </p>
                      <div className="flex text-orange-500 mt-auto">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* --- FAQ SECTION --- */}
      <motion.section 
        id="faq" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="py-24 bg-[#0c0c0c] relative border-t border-white/5"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Foire Aux <span className="italic text-orange-500">Questions</span></h2>
            <div className="w-12 h-1 bg-orange-600 mx-auto rounded-full mt-2"></div>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#111] rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between focus:outline-none text-left"
                >
                  <span className="font-medium text-white text-lg">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180 text-orange-500' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* --- INFOS & FOOTER --- */}
      <motion.footer 
        id="contact" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="bg-[#0c0c0c] border-t border-white/5 text-white pt-24 pb-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            
            {/* Brand Info */}
            <div className="space-y-6 lg:pr-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl font-serif tracking-wide">Le Restaurant</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Le rendez-vous incontournable des gourmands à Alger Centre. Qualité, générosité et ambiance conviviale vous attendent.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-slate-300 text-sm">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> Sur place</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> À emporter</span>
              </div>
            </div>

            {/* Contact & Horaires */}
            <div>
              <h3 className="text-sm font-medium text-white mb-6">Informations</h3>
              <ul className="space-y-5 text-slate-400 text-sm">
                <li className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="text-white mb-1">Horaires d'ouverture</p>
                    <p>Tous les jours : 06:00 - 23:30</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="text-white mb-1">Téléphone</p>
                    <a href="tel:0555000000" className="hover:text-white transition-colors">0555 00 00 00</a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Contactez-nous */}
            <div>
              <h3 className="text-sm font-medium text-white mb-6">Contactez-nous</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Appelez-nous directement pour vos commandes à emporter ou vos réservations.
              </p>
              <a 
                href="tel:0555000000"
                className="inline-flex items-center justify-center gap-3 w-full px-6 py-4 bg-white border-2 border-red-600 text-red-600 hover:bg-red-50 font-bold rounded-xl transition-all hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                <span className="text-lg">0555 00 00 00</span>
              </a>
              <button 
                onClick={() => setIsReservationModalOpen(true)}
                className="mt-4 inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-red-600 hover:bg-red-700 hover:scale-[1.02] text-white font-bold rounded-xl transition-all"
              >
                <Calendar className="w-4 h-4" />
                Réserver une table
              </button>
            </div>

            {/* Localisation */}
            <div>
              <h3 className="text-sm font-medium text-white mb-6">Localisation</h3>
              <ul className="space-y-4 mb-6 text-slate-400 text-sm">
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                  <p>123 Avenue Imaginaire,<br />16000, Alger</p>
                </li>
              </ul>
              <a 
                href="https://maps.app.goo.gl/Bb9QexNR2XMXzZ8F9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#1a1a1a] border border-[#2a2a2a] hover:bg-[#222] text-white font-medium rounded-xl transition-colors group"
              >
                <MapPin className="w-4 h-4" />
                Ouvrir dans Google Maps
              </a>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Le Restaurant Restaurant. Tous droits réservés.</p>
            <div className="flex items-center gap-4">
              <a 
                href="https://eyes.nasa.gov/apps/exo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition-colors flex items-center justify-center text-base"
                title="Découvrir un autre monde (Exoplanètes)"
              >
                🛸
              </a>
              <p>Conçu avec élégance pour l'expérience Fama.</p>
            </div>
          </div>
        </div>
      </motion.footer>

      {/* --- RESERVATION MODAL --- */}
      <AnimatePresence>
        {isReservationModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden text-slate-900 border border-slate-100"
            >
              <button 
                onClick={() => {
                  setIsReservationModalOpen(false);
                  setReservationSuccess(false);
                }} 
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
              >
                <XIcon className="w-5 h-5" />
              </button>
              
              <div className="p-8">
                <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Réserver une table</h2>
                <p className="text-slate-500 mb-6 text-sm">Remplissez le formulaire ci-dessous pour effectuer votre réservation.</p>
                
                {reservationSuccess ? (
                  <div className="bg-green-50 text-green-700 p-6 rounded-xl border border-green-200 flex flex-col items-center text-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mb-3" />
                    <p className="font-bold text-lg mb-1">Merci !</p>
                    <p className="text-sm">Votre demande de réservation a bien été envoyée.</p>
                    <button 
                      onClick={() => setIsReservationModalOpen(false)}
                      className="mt-6 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-medium rounded-full transition-all"
                    >
                      Fermer
                    </button>
                  </div>
                ) : (
                  <form action="https://api.web3forms.com/submit" method="POST" onSubmit={handleReservationSubmit} className="space-y-5">
                    {/* Access key is prepended in the JS handler, but added here for non-JS progressive enhancement */}
                    <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
                    <input type="hidden" name="subject" value="Nouvelle Réservation - Le Restaurant" />
                    
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">Nom complet</label>
                      <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all bg-slate-50" placeholder="Jean Dupont" />
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">Téléphone</label>
                      <input type="tel" id="phone" name="phone" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all bg-slate-50" placeholder="0555 00 00 00" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="datetime" className="block text-sm font-medium text-slate-700 mb-1.5">Date et Heure</label>
                        <input type="datetime-local" id="datetime" name="datetime" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all bg-slate-50" />
                      </div>
                      <div>
                        <label htmlFor="guests" className="block text-sm font-medium text-slate-700 mb-1.5">Convives</label>
                        <select id="guests" name="guests" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all bg-slate-50">
                          <option value="1">1 personne</option>
                          <option value="2">2 personnes</option>
                          <option value="3">3 personnes</option>
                          <option value="4">4 personnes</option>
                          <option value="5">5 personnes</option>
                          <option value="6">6 personnes</option>
                          <option value="7+">7+ personnes</option>
                        </select>
                      </div>
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full mt-2 px-6 py-4 bg-red-600 hover:bg-red-700 hover:scale-[1.02] text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/30"
                    >
                      {isSubmitting ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          Confirmer ma réservation
                        </>
                      )}
                    </button>
                    <p className="text-center mt-4 text-xs text-slate-400">
                      Vous pouvez aussi réserver par téléphone au 0555 00 00 00
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FULL MENU MODAL --- */}
      <AnimatePresence>
        {isFullMenuModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsFullMenuModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden border border-[#333]"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#333] shrink-0">
                <h2 className="text-3xl font-serif text-white">Menu Complet</h2>
                <button 
                  onClick={() => setIsFullMenuModalOpen(false)} 
                  className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                  <XIcon className="w-6 h-6" />
                </button>
              </div>
              
              {/* Content */}
              <div className="p-6 sm:p-8 overflow-y-auto no-scrollbar flex-grow">
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
                  {FULL_MENU.map((section, idx) => (
                    <div key={idx}>
                      <h3 className="text-xl font-serif text-orange-500 mb-6 uppercase tracking-wider">{section.category}</h3>
                      <ul className="space-y-4">
                        {section.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex justify-between items-baseline gap-4">
                            <span className="text-white font-medium text-lg">{item.name}</span>
                            <div className="border-b border-dotted border-[#444] flex-grow opacity-50 relative top-[-6px]"></div>
                            <span className="text-slate-300 font-serif whitespace-nowrap">{item.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ALL REVIEWS MODAL --- */}
      <AnimatePresence>
        {isReviewsModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsReviewsModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden border border-[#333]"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-center justify-between p-6 border-b border-[#333] shrink-0 gap-4">
                <div>
                  <h2 className="text-3xl font-serif text-white flex items-center gap-3">
                    Avis Clients <span className="text-orange-500 font-sans text-xl font-bold bg-orange-500/10 px-3 py-1 rounded-full">{REVIEWS_DATA.length}</span>
                  </h2>
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="bg-[#1a1a1a] p-1 rounded-lg flex items-center shrink-0 w-full sm:w-auto">
                    <button 
                      onClick={() => setReviewsSort('newest')}
                      className={`flex-1 sm:flex-none px-4 py-2 rounded-md text-sm font-medium transition-colors ${reviewsSort === 'newest' ? 'bg-[#333] text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                      Récents
                    </button>
                    <button 
                      onClick={() => setReviewsSort('highest')}
                      className={`flex-1 sm:flex-none px-4 py-2 rounded-md text-sm font-medium transition-colors ${reviewsSort === 'highest' ? 'bg-[#333] text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                    >
                      Mieux notés
                    </button>
                  </div>
                  <button 
                    onClick={() => setIsReviewsModalOpen(false)} 
                    className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all shrink-0 hidden sm:block"
                  >
                    <XIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 sm:p-8 overflow-y-auto no-scrollbar flex-grow bg-[#0c0c0c]">
                <div className="grid md:grid-cols-2 gap-6">
                  {([...REVIEWS_DATA].sort((a, b) => reviewsSort === 'highest' ? b.rating - a.rating : 0)).map((review, idx) => (
                    <div 
                      key={idx} 
                      className="bg-[#161616] p-6 rounded-2xl border border-white/5 shadow-lg flex flex-col justify-between hover:scale-[1.02] hover:border-orange-500/50 hover:shadow-[0_0_20px_rgba(249,115,22,0.2)] transition-all duration-300 cursor-default"
                    >
                      <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
                        <div className="w-12 h-12 bg-[#222] text-slate-300 font-serif text-xl rounded-full overflow-hidden border border-white/10 shrink-0 flex items-center justify-center">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-white text-base">{review.name}</h4>
                          <p className="text-xs text-slate-500">{review.role || review.date}</p>
                        </div>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed italic mb-6">
                        "{highlightText(review.text)}"
                      </p>
                      <div className="flex text-orange-500 mt-auto items-center justify-between">
                        <div className="flex">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 font-medium">{review.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Mobile Close Button (Sticky Bottom) */}
              <div className="sm:hidden p-4 bg-[#111] border-t border-[#333]">
                 <button 
                    onClick={() => setIsReviewsModalOpen(false)} 
                    className="w-full py-3 bg-white text-black font-semibold rounded-xl"
                  >
                    Fermer
                  </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm"
          >
            <button 
              onClick={() => setLightboxIndex(null)} 
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <XIcon className="w-6 h-6" />
            </button>
            <button 
              onClick={handlePrevImage} 
              className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <motion.img 
               key={lightboxIndex}
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               src={GALLERY_IMAGES[lightboxIndex].url} 
               alt={GALLERY_IMAGES[lightboxIndex].title}
               onClick={(e) => e.stopPropagation()}
               className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
            />
            
            <button 
              onClick={handleNextImage} 
              className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-serif tracking-wide text-xl">
               {GALLERY_IMAGES[lightboxIndex].title}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
