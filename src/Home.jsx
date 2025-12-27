import React, { useState, useRef, useEffect } from 'react';
import Header from './customer/components/Header';
import ChatMessages from './customer/components/ChatMessages';
import InputArea from './customer/components/InputArea';
import CameraModal from './customer/components/CameraModal';
import HeaderB from "./customer/components/HeaderB";
import PromoBanner from "./customer/components/PromoBanner";
import SelectUser from "./login/SelectUser";
import Login from "./login/Login";
import Signup from "./login/Signup";

const MOCK_PRODUCTS = [
  { id: 1, name: 'Paracetamol 500mg', price: 25, category: 'Prescription Medicines' },
  { id: 2, name: 'Cough Syrup 100ml', price: 80, category: 'OTC Medicines' },
  { id: 3, name: 'Vitamin C Tablets', price: 150, category: 'OTC Medicines' },
  { id: 4, name: 'Digital Thermometer', price: 350, category: 'Health Devices' },
  { id: 5, name: 'Hand Sanitizer 500ml', price: 120, category: 'Personal Care' },
  { id: 6, name: 'Face Mask (Pack of 50)', price: 200, category: 'Personal Care' },
  { id: 7, name: 'Ayurvedic Chyawanprash', price: 280, category: 'Ayurvedic' },
  { id: 8, name: 'Baby Lotion 200ml', price: 180, category: 'Baby Care' },
  { id: 9, name: 'Blood Pressure Monitor', price: 1200, category: 'Health Devices' },
  { id: 10, name: 'Protein Powder 1kg', price: 1500, category: 'Personal Care' }
];

const CATEGORIES = [
  'All Categories',
  'Prescription Medicines',
  'OTC Medicines',
  'Health Devices',
  'Personal Care',
  'Ayurvedic',
  'Baby Care'
];

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! 👋 Welcome to MediCare Pharmacy. How can I help you today? You can search for medicines, browse categories, or ask me anything!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [showCamera, setShowCamera] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const recognitionRef = useRef(null);
const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const addMessage = (type, content, products = null, quickActions = false, image = null) => {
    const newMessage = {
      id: Date.now(),
      type,
      content,
      products,
      quickActions,
      image,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addBotResponse = (content, products = null, quickActions = false) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage('bot', content, products, quickActions);
    }, 1000);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    addMessage('user', input);
    const userInput = input.toLowerCase();
    setInput('');

    if (userInput.includes('search') || userInput.includes('find')) {
      const searchProducts = MOCK_PRODUCTS.slice(0, 3);
      addBotResponse('Here are some products I found for you:', searchProducts);
    } else if (userInput.includes('category') || userInput.includes('show') || userInput.includes('browse')) {
      const category = CATEGORIES.find(cat => userInput.includes(cat.toLowerCase()));
      if (category && category !== 'All Categories') {
        const filtered = MOCK_PRODUCTS.filter(p => p.category === category);
        addBotResponse(`Here are products in ${category}:`, filtered);
      } else {
        addBotResponse('Which category would you like to browse?', null, true);
      }
    } else if (userInput.includes('help')) {
      addBotResponse('I can help you with the following:', null, true);
    } else if (userInput.includes('track') || userInput.includes('order')) {
      addBotResponse('Your order #12345 is out for delivery and will arrive today by 6 PM. 📦');
    } else if (userInput.includes('add to cart')) {
      handleAddToCart(MOCK_PRODUCTS[0]);
    } else {
      addBotResponse('I\'m here to help you find medicines and health products. You can search for items, browse categories, or ask about your orders. How can I assist you?');
    }
  };

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleAddToCart = (product) => {
    setCartCount(prev => prev + 1);
    addBotResponse(`✅ ${product.name} has been added to your cart!`);
  };

  const handleCameraCapture = (imageData) => {
    addMessage('user', 'I captured an image of the medicine', null, false, imageData);
    addBotResponse('Thank you for sharing the image! I can see the medicine packaging. For accurate identification and pricing, please search for the medicine name or consult with our pharmacist. 📸');
    setShowCamera(false);
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    const filtered = selectedCategory === 'All Categories'
      ? MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      : MOCK_PRODUCTS.filter(p => 
          p.category === selectedCategory && 
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

    addMessage('user', `Search: ${searchQuery}`);
    
    if (filtered.length > 0) {
      addBotResponse(`Found ${filtered.length} product(s) matching "${searchQuery}":`, filtered);
    } else {
      addBotResponse(`Sorry, I couldn't find any products matching "${searchQuery}". Try different keywords or browse our categories.`);
    }
    
    setSearchQuery('');
  };

  const handleQuickAction = (action) => {
    switch(action) {
      case 'search':
        addMessage('user', 'Search Medicines');
        addBotResponse('What medicine or health product are you looking for? You can type the name or describe what you need.', MOCK_PRODUCTS.slice(0, 4));
        break;
      case 'browse':
        addMessage('user', 'Browse Categories');
        addBotResponse('Here are our main categories. Which one would you like to explore?', MOCK_PRODUCTS.filter(p => CATEGORIES.slice(1).includes(p.category)).slice(0, 6));
        break;
      case 'track':
        addMessage('user', 'Track Order');
        addBotResponse('Your order #12345 is currently out for delivery. Expected delivery: Today by 6:00 PM. Track: www.medicare.com/track/12345 📦✨');
        break;
      case 'contact':
        addMessage('user', 'Contact Support');
        addBotResponse('You can reach us at:\n📞 Phone: 1800-123-4567\n📧 Email: support@medicare.com\n💬 Live Chat: Available 24/7\n\nHow can we help you today?');
        break;
    }
  };

 return (
  <div className="relative h-screen bg-background overflow-hidden">

    {/* MAIN HEADER */}
    <Header 
      cartCount={cartCount}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
      showCategoryDropdown={showCategoryDropdown}
      setShowCategoryDropdown={setShowCategoryDropdown}
      categories={CATEGORIES}
      onSearch={handleSearch}
    />

    {/* SECONDARY NAVBAR (Medicine | Healthcare | Lab Tests | PLUS) */}
    <HeaderB />
    {/* PROMO BANNER */}
    <PromoBanner onAskClick={() => setIsChatOpen(true)} />

    {/* HOME CONTENT */}
    <div className={`relative transition-all duration-300 ${isChatOpen ? 'blur-sm pointer-events-none' : ''}`}>
      {/* 👉 PUT YOUR BANNERS / OFFERS / PRODUCT GRID HERE */}
    </div>

    {/* CHAT DRAWER */}
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-50 transform transition-transform duration-300
      ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 bg-primary text-white">
        <h2 className="font-semibold">MediCare Chat</h2>
        <button
          onClick={() => setIsChatOpen(false)}
          className="text-xl font-bold"
        >
          ✕
        </button>
      </div>

      {/* Chat Body */}
      <div className="flex flex-col h-[calc(100%-64px)]">
        <ChatMessages 
          messages={messages}
          isTyping={isTyping}
          onAddToCart={handleAddToCart}
          onQuickAction={handleQuickAction}
        />

        <InputArea 
          input={input}
          setInput={setInput}
          isListening={isListening}
          onSend={handleSend}
          onVoiceInput={handleVoiceInput}
          onCameraClick={() => setShowCamera(true)}
        />
      </div>
    </div>

    {/* FLOATING CHAT BUTTON */}
    {!isChatOpen && (
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 bg-primary text-white px-5 py-3 rounded-full shadow-xl hover:scale-105 transition-all z-40"
      >
        💬 Chat
      </button>
    )}

    {/* CAMERA MODAL */}
    {showCamera && (
      <CameraModal 
        onClose={() => setShowCamera(false)}
        onCapture={handleCameraCapture}
      />
    )}
  </div>
);


}