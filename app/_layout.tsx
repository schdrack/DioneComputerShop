import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Animated,
  Easing,
  ImageBackground,
  Modal,
  Alert,
  Linking
} from 'react-native';
import { Ionicons, AntDesign } from '@expo/vector-icons';

// Screen dimensions
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Responsive layout
const isTablet = screenWidth >= 768;
const cardWidth = isTablet ? (screenWidth - 60) / 4 : (screenWidth - 30) / 2;
const imageHeight = isTablet ? 140 : 120;

// 🖥️ Image Slider Data
const sliderImages = [
  'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
];

// Background images
const backgroundImages = {
  home: 'https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  shop: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  cart: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  contact: 'https://images.pexels.com/photos/33999/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
};

// 🛍️ Products with realistic category-based images
const products = [
  // Laptops
  { 
    id: 'l1', 
    name: 'Gaming Laptop Pro', 
    price: 'FRW 2,499,000', 
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Laptops', 
    rating: 4.8, 
    specs: 'Intel i9, 32GB RAM, RTX 3080',
    description: 'High-performance gaming laptop with advanced cooling system and RGB keyboard lighting.'
  },
  { 
    id: 'l2', 
    name: 'Ultrabook Elite', 
    price: 'FRW 1,899,000', 
    image: 'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Laptops', 
    rating: 4.7, 
    specs: 'Intel i7, 16GB RAM, 1TB SSD',
    description: 'Premium ultrabook with long battery life and lightweight design for professionals.'
  },
  { 
    id: 'l3', 
    name: 'Business Notebook', 
    price: 'FRW 1,299,000', 
    image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Laptops', 
    rating: 4.5, 
    specs: 'Intel i5, 8GB RAM, 512GB SSD',
    description: 'Reliable business laptop with security features and durable construction.'
  },
  { 
    id: 'l4', 
    name: 'Student Laptop', 
    price: 'FRW 899,000', 
    image: 'https://images.pexels.com/photos/1266982/pexels-photo-1266982.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Laptops', 
    rating: 4.3, 
    specs: 'Ryzen 5, 8GB RAM, 256GB SSD',
    description: 'Affordable laptop perfect for students with all essential features.'
  },
  { 
    id: 'l5', 
    name: 'Convertible 2-in-1', 
    price: 'FRW 1,599,000', 
    image: 'https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Laptops', 
    rating: 4.6, 
    specs: 'Intel i7, 16GB RAM, Touchscreen',
    description: 'Versatile 2-in-1 laptop with touchscreen and stylus support.'
  },
  
  // Monitors
  { 
    id: 'm1', 
    name: '32" 4K Monitor', 
    price: 'FRW 599,000', 
    image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Monitors', 
    rating: 4.7, 
    specs: '3840x2160, HDR, 144Hz',
    description: 'Professional 4K monitor with HDR support and color accuracy.'
  },
  { 
    id: 'm2', 
    name: '27" QHD Gaming', 
    price: 'FRW 499,000', 
    image: 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Monitors', 
    rating: 4.8, 
    specs: '2560x1440, 165Hz, 1ms',
    description: 'High-refresh gaming monitor with adaptive sync technology.'
  },
  { 
    id: 'm3', 
    name: 'Ultrawide 34"', 
    price: 'FRW 899,000', 
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Monitors', 
    rating: 4.6, 
    specs: '3440x1440, 120Hz, Curved',
    description: 'Immersive curved ultrawide monitor for multitasking and gaming.'
  },
  { 
    id: 'm4', 
    name: '24" Full HD', 
    price: 'FRW 299,000', 
    image: 'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Monitors', 
    rating: 4.3, 
    specs: '1920x1080, 75Hz, IPS',
    description: 'Affordable Full HD monitor with IPS panel for better viewing angles.'
  },
  
  // Accessories
  { 
    id: 'a1', 
    name: 'Mechanical Keyboard', 
    price: 'FRW 129,000', 
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Accessories', 
    rating: 4.7, 
    specs: 'RGB, Blue Switches',
    description: 'Premium mechanical keyboard with customizable RGB lighting.'
  },
  { 
    id: 'a2', 
    name: 'Ergonomic Mouse', 
    price: 'FRW 89,000', 
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Accessories', 
    rating: 4.5, 
    specs: 'Wireless, Vertical Design',
    description: 'Ergonomic vertical mouse to reduce wrist strain during long use.'
  },
  { 
    id: 'a3', 
    name: 'Gaming Mouse Pad', 
    price: 'FRW 59,000', 
    image: 'https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Accessories', 
    rating: 4.4, 
    specs: 'XL, Cloth Surface',
    description: 'Extra large gaming mouse pad with non-slip base.'
  },
  
  // Audio
  { 
    id: 'au1', 
    name: 'Studio Headphones', 
    price: 'FRW 349,000', 
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Audio', 
    rating: 4.8, 
    specs: 'Open-back, 3D Sound',
    description: 'Professional studio headphones with accurate sound reproduction.'
  },
  { 
    id: 'au2', 
    name: 'Wireless Earbuds', 
    price: 'FRW 199,000', 
    image: 'https://images.pexels.com/photos/1181243/pexels-photo-1181243.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Audio', 
    rating: 4.6, 
    specs: 'ANC, 30hr, Fast Charge',
    description: 'Wireless earbuds with active noise cancellation and long battery life.'
  },
  
  // Storage
  { 
    id: 's1', 
    name: 'SSD 1TB NVMe', 
    price: 'FRW 129,000', 
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Storage', 
    rating: 4.9, 
    specs: 'PCIe 4.0, 5000MB/s',
    description: 'High-speed NVMe SSD for lightning-fast system performance.'
  },
  { 
    id: 's2', 
    name: 'External HDD 2TB', 
    price: 'FRW 89,000', 
    image: 'https://images.pexels.com/photos/2760242/pexels-photo-2760242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
    category: 'Storage', 
    rating: 4.5, 
    specs: 'USB 3.0, Portable',
    description: 'Portable external hard drive with large 2TB capacity.'
  },
];

// Categories
const categories = ['All', 'Laptops', 'Monitors', 'Accessories', 'Audio', 'Storage'];

export default function App() {
  const [cart, setCart] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [sliderIndex, setSliderIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [contactInfo, setContactInfo] = useState({ name: '', email: '', message: '' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [checkoutInfo, setCheckoutInfo] = useState({
    fullName: '',
    phone: '',
    address: '',
    paymentMethod: 'mtn_momo'
  });
  const [momoStatus, setMomoStatus] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalVisible, setIsProductModalVisible] = useState(false);

  // Animations
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(screenWidth))[0];
  const scaleAnim = useState(new Animated.Value(1))[0];
  const menuAnim = useState(new Animated.Value(-screenWidth))[0];

  // Initialize animations
  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }).start();
  }, []);

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(slideAnim, {
        toValue: -screenWidth,
        duration: 500,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start(() => {
        setSliderIndex((prev) => (prev + 1) % sliderImages.length);
        slideAnim.setValue(screenWidth);
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          easing: Easing.ease,
          useNativeDriver: true,
        }).start();
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Menu open/close
  useEffect(() => {
    if (isMenuOpen) {
      Animated.timing(menuAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(menuAnim, {
        toValue: -screenWidth,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isMenuOpen]);

  // Filter products
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()) &&
    (selectedCategory === 'All' || item.category === selectedCategory)
  );

  // Add to cart
  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      // Use functional update to prevent race conditions
      setCart(prevCart => [...prevCart, product]);
      
      // Animation
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.1, duration: 100, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
      ]).start();
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter((item) => item.id !== id));
  };

  // Toggle favorite
  const toggleFavorite = (id) => {
    setFavorites(prevFavorites => 
      prevFavorites.includes(id) 
        ? prevFavorites.filter(item => item !== id) 
        : [...prevFavorites, id]
    );
  };

  // Calculate total
  const totalPrice = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('FRW ', '').replace(/,/g, ''));
    return sum + price;
  }, 0);

  // Contact handlers
  const handleContactChange = (name, value) => {
    setContactInfo(prev => ({ ...prev, [name]: value }));
  };

  const submitContactForm = () => {
    if (!contactInfo.name || !contactInfo.email || !contactInfo.message) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    
    Alert.alert(
      'Message Sent!', 
      `Thank you ${contactInfo.name}! We'll contact you soon at ${contactInfo.email}.`,
      [{ text: 'OK', onPress: () => setContactInfo({ name: '', email: '', message: '' }) }]
    );
  };

  const callUs = () => Linking.openURL('tel:0791767725');
  const emailUs = () => Linking.openURL('mailto:info@dionecomputers.com');
  const openMap = () => Linking.openURL('https://maps.google.com/?q=Dione+Computer+Shop,Musanze,Rwanda');

  // Checkout handlers
  const handleCheckoutChange = (name, value) => {
    setCheckoutInfo(prev => ({ ...prev, [name]: value }));
  };

  // Simulate MTN MOMO API integration
  const initiateMomoPayment = async () => {
    // Validate input
    if (!checkoutInfo.fullName || !checkoutInfo.phone || !checkoutInfo.address) {
      Alert.alert('Error', 'Please fill in all delivery details');
      return;
    }

    if (!/^(078|079)\d{7}$/.test(checkoutInfo.phone)) {
      Alert.alert('Error', 'Please enter a valid MTN number (078 or 079)');
      return;
    }

    setMomoStatus('initiating');

    try {
      // Simulate API call to MTN MOMO
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would call the MTN API here
      // const response = await fetch('https://api.mtn.com/collect', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     amount: totalPrice,
      //     currency: 'RWF',
      //     externalId: `order_${Date.now()}`,
      //     payer: { phoneNumber: checkoutInfo.phone },
      //     payeeNote: `Payment for Dione Computer Shop order`,
      //     payerMessage: `Purchase from Dione Computer Shop`
      //   })
      // });
      
      // For demo purposes, simulate success
      setMomoStatus('pending');
      
      Alert.alert(
        'MTN Mobile Money', 
        `We've sent a payment request to ${checkoutInfo.phone}. Please enter your MTN Mobile Money PIN to complete the transaction of FRW ${totalPrice.toLocaleString()}.`,
        [
          {
            text: 'I\'ve Paid',
            onPress: async () => {
              setMomoStatus('processing');
              
              // Simulate payment verification
              await new Promise(resolve => setTimeout(resolve, 3000));
              
              setMomoStatus('completed');
              Alert.alert(
                'Payment Successful!',
                `Thank you ${checkoutInfo.fullName}! Your order of FRW ${totalPrice.toLocaleString()} has been confirmed. We'll contact you at ${checkoutInfo.phone} for delivery arrangements.`,
                [
                  {
                    text: 'Continue Shopping',
                    onPress: () => {
                      setCart([]);
                      setCheckoutInfo({ fullName: '', phone: '', address: '', paymentMethod: 'mtn_momo' });
                      setMomoStatus(null);
                      setActiveTab('home');
                    }
                  }
                ]
              );
            }
          },
          {
            text: 'Cancel',
            onPress: () => {
              setMomoStatus(null);
            }
          }
        ]
      );
    } catch (error) {
      setMomoStatus(null);
      Alert.alert('Payment Failed', 'There was an error processing your payment. Please try again.');
    }
  };

  // Product preview modal
  const ProductModal = () => (
    <Modal
      visible={isProductModalVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setIsProductModalVisible(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {selectedProduct && (
            <>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{selectedProduct.name}</Text>
                <TouchableOpacity onPress={() => setIsProductModalVisible(false)}>
                  <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>
              
              <Image 
                source={{ uri: selectedProduct.image }} 
                style={styles.modalImage} 
                resizeMode="cover"
              />
              
              <View style={styles.modalInfo}>
                <Text style={styles.modalPrice}>{selectedProduct.price}</Text>
                <Text style={styles.modalSpecs}><Text style={styles.bold}>Specs:</Text> {selectedProduct.specs}</Text>
                <Text style={styles.modalSpecs}><Text style={styles.bold}>Rating:</Text> {selectedProduct.rating}/5</Text>
                <Text style={styles.modalDescription}>{selectedProduct.description}</Text>
              </View>
              
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={styles.modalAddButton} 
                  onPress={() => {
                    addToCart(selectedProduct);
                    setIsProductModalVisible(false);
                  }}
                >
                  <Text style={styles.modalAddButtonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );

  // Render product
  const renderProduct = ({ item }) => {
    const scale = scaleAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });

    return (
      <Animated.View style={[styles.card, { width: cardWidth, transform: [{ scale }] }]}>
        {/* Add to Cart Button on Top */}
        <View style={styles.addCartTop}>
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={() => addToCart(item)}
          >
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => {
          setSelectedProduct(item);
          setIsProductModalVisible(true);
        }}>
          <Image 
            source={{ uri: item.image }} 
            style={[styles.image, { height: imageHeight }]} 
            resizeMode="cover" 
          />
          <View style={styles.productInfo}>
            <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
            <Text style={styles.specs} numberOfLines={1}>{item.specs}</Text>
            <View style={styles.ratingContainer}>
              <AntDesign name="star" size={14} color="#FFD700" />
              <Text style={styles.rating}>{item.rating}</Text>
            </View>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.cardFooter}>
          <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
            <Ionicons 
              name={favorites.includes(item.id) ? "heart" : "heart-outline"} 
              size={20} 
              color={favorites.includes(item.id) ? "red" : "#888"} 
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  // Render cart item
  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.cartImage} resizeMode="cover" />
      <View style={styles.cartDetails}>
        <Text style={styles.cartName}>{item.name}</Text>
        <Text style={styles.cartPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity onPress={() => removeFromCart(item.id)}>
        <Ionicons name="trash-outline" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );

  // Slider
  const renderSliderItem = ({ item }) => (
    <Animated.Image
      source={{ uri: item }}
      style={[styles.sliderImage, { transform: [{ translateX: slideAnim }] }]}
      resizeMode="cover"
    />
  );

  // Category chip
  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryChip, selectedCategory === item && styles.selectedCategory]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text style={[styles.categoryText, selectedCategory === item && styles.selectedCategoryText]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  // Menu Component
  const MenuBar = () => (
    <Animated.View style={[styles.menuContainer, { transform: [{ translateX: menuAnim }] }]}>
      <View style={styles.menuHeader}>
        <Text style={styles.menuTitle}>Dione Computer Shop</Text>
        <TouchableOpacity onPress={() => setIsMenuOpen(false)}>
          <Ionicons name="close" size={24} color="#007BFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.menuItems}>
        {[
          { name: 'Home', icon: 'home', tab: 'home' },
          { name: 'Shop', icon: 'search', tab: 'shop' },
          { name: 'Cart', icon: 'cart', tab: 'cart' },
          { name: 'Contact', icon: 'call', tab: 'contact' },
        ].map((item) => (
          <TouchableOpacity
            key={item.tab}
            style={[styles.menuItem, activeTab === item.tab && styles.activeMenuItem]}
            onPress={() => {
              setActiveTab(item.tab);
              setIsMenuOpen(false);
            }}
          >
            <Ionicons name={item.icon} size={20} color={activeTab === item.tab ? '#007BFF' : '#333'} />
            <Text style={[styles.menuItemText, { color: activeTab === item.tab ? '#007BFF' : '#333' }]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  );

  return (
    <ImageBackground source={{ uri: backgroundImages[activeTab] }} style={styles.backgroundImage} blurRadius={0}>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <TouchableOpacity onPress={() => setIsMenuOpen(true)}>
            <Ionicons name="menu" size={26} color="#007BFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {activeTab === 'home' ? '🖥️ Dione Computer Shop' : 
             activeTab === 'shop' ? '🛍️ Shop' : 
             activeTab === 'cart' ? '🛒 Cart' : 
             activeTab === 'checkout' ? '💳 Checkout' : '📞 Contact'}
          </Text>
          {activeTab !== 'checkout' && (
            <TouchableOpacity onPress={() => setActiveTab('cart')} style={styles.cartIconContainer}>
              <Ionicons name="cart" size={26} color="#007BFF" />
              {cart.length > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cart.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
        </Animated.View>

        {/* Menu */}
        {isMenuOpen && <MenuBar />}

        {/* Content */}
        <View style={styles.content}>
          {activeTab === 'home' && (
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Slider */}
              <View style={styles.sliderContainer}>
                <FlatList
                  data={sliderImages}
                  renderItem={renderSliderItem}
                  keyExtractor={(item) => item}
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled={false}
                  initialScrollIndex={sliderIndex}
                  getItemLayout={(data, index) => ({
                    length: screenWidth,
                    offset: screenWidth * index,
                    index,
                  })}
                />
                <View style={styles.indicatorContainer}>
                  {sliderImages.map((_, i) => (
                    <View key={i} style={[styles.indicator, i === sliderIndex && styles.activeIndicator]} />
                  ))}
                </View>
              </View>

              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>Welcome to Dione Computer Shop!</Text>
                <Text style={styles.welcomeText}>Premium computers, accessories, and tech solutions in Musanze, Rwanda.</Text>
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.actionButton} onPress={() => setActiveTab('shop')}>
                  <Text style={styles.actionButtonText}>🛍️ Browse Products</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => setActiveTab('contact')}>
                  <Text style={styles.actionButtonText}>📞 Contact Us</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}

          {activeTab === 'shop' && (
            <>
              {/* Search */}
              <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#888" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search products..."
                  value={searchText}
                  onChangeText={setSearchText}
                  placeholderTextColor="#888"
                />
                {searchText ? (
                  <TouchableOpacity onPress={() => setSearchText('')}>
                    <Ionicons name="close" size={20} color="#888" />
                  </TouchableOpacity>
                ) : null}
              </View>

              {/* Categories */}
              <FlatList
                data={categories}
                renderItem={renderCategory}
                keyExtractor={(item) => item}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryContainer}
              />

              {/* Products */}
              <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id}
                numColumns={isTablet ? 4 : 2}
                renderItem={renderProduct}
                contentContainerStyle={styles.productList}
                ListEmptyComponent={<Text style={styles.emptyText}>No products found</Text>}
              />
            </>
          )}

          {activeTab === 'cart' && (
            <View style={styles.cartScreen}>
              <Text style={styles.cartTitle}>Your Cart ({cart.length})</Text>
              {cart.length === 0 ? (
                <Text style={styles.emptyCart}>Your cart is empty</Text>
              ) : (
                <>
                  <FlatList data={cart} renderItem={renderCartItem} showsVerticalScrollIndicator={false} />
                  <View style={styles.totalContainer}>
                    <Text style={styles.totalText}>Total:</Text>
                    <Text style={styles.totalPrice}>FRW {totalPrice.toLocaleString()}</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.checkoutButton} 
                    onPress={() => setActiveTab('checkout')}
                  >
                    <Text style={styles.checkoutButtonText}>💳 Checkout</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}

          {activeTab === 'checkout' && (
            <ScrollView style={styles.checkoutContainer} showsVerticalScrollIndicator={false}>
              <Text style={styles.checkoutTitle}>Checkout</Text>
              
              <View style={styles.deliveryInfo}>
                <Text style={styles.sectionTitle}>Delivery Information</Text>
                
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  value={checkoutInfo.fullName}
                  onChangeText={(text) => handleCheckoutChange('fullName', text)}
                  placeholderTextColor="#888"
                />
                
                <TextInput
                  style={styles.input}
                  placeholder="Phone Number (078 or 079)"
                  value={checkoutInfo.phone}
                  onChangeText={(text) => handleCheckoutChange('phone', text)}
                  keyboardType="phone-pad"
                  placeholderTextColor="#888"
                />
                
                <TextInput
                  style={[styles.input, styles.addressInput]}
                  placeholder="Delivery Address"
                  value={checkoutInfo.address}
                  onChangeText={(text) => handleCheckoutChange('address', text)}
                  multiline
                  numberOfLines={3}
                  placeholderTextColor="#888"
                />
              </View>

              <View style={styles.paymentMethod}>
                <Text style={styles.sectionTitle}>Payment Method</Text>
                
                <View style={styles.momoOption}>
                  <Ionicons name="phone-portrait" size={24} color="#006600" />
                  <Text style={styles.momoOptionText}>MTN Mobile Money</Text>
                  <Ionicons name="checkmark-circle" size={24} color="#006600" />
                </View>
                
                <Text style={styles.momoInfo}>
                  You'll receive a payment prompt on your MTN number. Enter your PIN to complete the transaction.
                </Text>
              </View>

              <View style={styles.orderSummary}>
                <Text style={styles.sectionTitle}>Order Summary</Text>
                
                {cart.map(item => (
                  <View key={item.id} style={styles.orderItem}>
                    <Text style={styles.orderItemName}>{item.name}</Text>
                    <Text style={styles.orderItemPrice}>{item.price}</Text>
                  </View>
                ))}
                
                <View style={styles.orderTotal}>
                  <Text style={styles.orderTotalLabel}>Total:</Text>
                  <Text style={styles.orderTotalAmount}>FRW {totalPrice.toLocaleString()}</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.payButton} 
                onPress={initiateMomoPayment}
              >
                <Text style={styles.payButtonText}>Pay with MTN MOMO</Text>
              </TouchableOpacity>
            </ScrollView>
          )}

          {activeTab === 'contact' && (
            <ScrollView style={styles.contactContainer} showsVerticalScrollIndicator={false}>
              <Text style={styles.contactTitle}>Contact Dione Computer Shop</Text>
              
              <View style={styles.contactInfoContainer}>
                <TouchableOpacity style={styles.contactMethod} onPress={callUs}>
                  <Ionicons name="call" size={24} color="#007BFF" />
                  <Text style={styles.contactMethodText}>Call Us: 0791767725</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.contactMethod} onPress={emailUs}>
                  <Ionicons name="mail" size={24} color="#007BFF" />
                  <Text style={styles.contactMethodText}>Email: info@dionecomputers.com</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.contactMethod} onPress={openMap}>
                  <Ionicons name="map" size={24} color="#007BFF" />
                  <Text style={styles.contactMethodText}>Location: Musanze, Rwanda</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.contactForm}>
                <Text style={styles.formTitle}>Send Us a Message</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Your Name"
                  value={contactInfo.name}
                  onChangeText={(text) => handleContactChange('name', text)}
                  placeholderTextColor="#888"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Your Email"
                  value={contactInfo.email}
                  onChangeText={(text) => handleContactChange('email', text)}
                  keyboardType="email-address"
                  placeholderTextColor="#888"
                />
                <TextInput
                  style={[styles.input, styles.messageInput]}
                  placeholder="Your Message"
                  value={contactInfo.message}
                  onChangeText={(text) => handleContactChange('message', text)}
                  multiline
                  numberOfLines={4}
                  placeholderTextColor="#888"
                />
                <TouchableOpacity style={styles.submitButton} onPress={submitContactForm}>
                  <Text style={styles.submitButtonText}>Send Message</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.socialMedia}>
                <Text style={styles.socialTitle}>Follow Us</Text>
                <View style={styles.socialIcons}>
                  <TouchableOpacity style={styles.socialIcon}><Ionicons name="logo-facebook" size={30} color="#3b5998" /></TouchableOpacity>
                  <TouchableOpacity style={styles.socialIcon}><Ionicons name="logo-twitter" size={30} color="#1DA1F2" /></TouchableOpacity>
                  <TouchableOpacity style={styles.socialIcon}><Ionicons name="logo-instagram" size={30} color="#E1306C" /></TouchableOpacity>
                  <TouchableOpacity style={styles.socialIcon}><Ionicons name="logo-linkedin" size={30} color="#0077B5" /></TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          {['home', 'shop', 'cart', 'contact'].map((tab) => (
            <TouchableOpacity key={tab} style={styles.tab} onPress={() => setActiveTab(tab)}>
              <Ionicons
                name={tab === 'home' ? 'home' : tab === 'shop' ? 'search' : tab === 'cart' ? 'cart' : 'call'}
                size={24}
                color={activeTab === tab ? '#007BFF' : '#888'}
              />
              <Text style={[styles.tabLabel, { color: activeTab === tab ? '#007BFF' : '#888' }]}>
                {tab === 'contact' ? 'Contact' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Product Modal */}
        <ProductModal />
      </SafeAreaView>
    </ImageBackground>
  );
}

// ✅ Complete Responsive Styles
const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundImage: { flex: 1, resizeMode: 'cover' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    elevation: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: isTablet ? 24 : 20,
    fontWeight: 'bold',
    color: '#333',
  },
  cartIconContainer: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: isTablet ? 20 : 5,
  },

  // Menu
  menuContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: screenWidth * 0.8,
    backgroundColor: '#fff',
    zIndex: 10,
    elevation: 5,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  menuItems: {
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  activeMenuItem: {
    backgroundColor: '#e6f7ff',
  },
  menuItemText: {
    fontSize: 16,
    marginLeft: 12,
  },

  // Slider
  sliderContainer: {
    height: isTablet ? 300 : 200,
    marginVertical: 10,
    borderRadius: 15,
    overflow: 'hidden',
    position: 'relative',
  },
  sliderImage: {
    width: isTablet ? screenWidth - 40 : screenWidth - 20,
    height: isTablet ? 300 : 200,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 10,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
    margin: 4,
  },
  activeIndicator: {
    backgroundColor: '#fff',
    width: 12,
  },

  // Welcome
  welcomeSection: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: isTablet ? 20 : 10,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
  },
  welcomeTitle: {
    fontSize: isTablet ? 24 : 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: isTablet ? 16 : 14,
    color: '#666',
    textAlign: 'center',
  },

  // Buttons
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: isTablet ? 20 : 10,
    marginBottom: 15,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
    padding: isTablet ? 20 : 15,
    backgroundColor: '#007BFF',
    borderRadius: 10,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: isTablet ? 18 : 16,
    fontWeight: '600',
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginHorizontal: isTablet ? 20 : 10,
    marginVertical: 10,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#333',
  },

  // Categories
  categoryContainer: {
    paddingHorizontal: isTablet ? 20 : 10,
    paddingVertical: 5,
  },
  categoryChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 20,
    marginRight: 10,
  },
  selectedCategory: {
    backgroundColor: '#007BFF',
  },
  categoryText: {
    color: '#333',
    fontSize: 14,
  },
  selectedCategoryText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  // Product
  productList: {
    paddingHorizontal: isTablet ? 20 : 5,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: isTablet ? 10 : 8,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  addCartTop: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
    backgroundColor: 'rgba(0,123,255,0.9)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  addButton: {
    backgroundColor: '#007BFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  image: {
    width: '100%',
    borderRadius: 10,
    marginBottom: 10,
  },
  productInfo: {
    marginBottom: 10,
  },
  name: {
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
    color: '#555',
  },
  specs: {
    fontSize: isTablet ? 12 : 11,
    color: '#888',
    marginTop: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rating: {
    fontSize: isTablet ? 14 : 12,
    color: '#888',
    marginLeft: 5,
  },
  price: {
    fontSize: isTablet ? 16 : 15,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 5,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 5,
  },

  // Cart
  cartScreen: {
    flex: 1,
    padding: 16,
  },
  cartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  emptyCart: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 40,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
  },
  cartImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  cartDetails: {
    flex: 1,
    marginLeft: 12,
  },
  cartName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  cartPrice: {
    fontSize: 15,
    color: '#27ae60',
    marginTop: 4,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    marginTop: 10,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  checkoutButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Checkout
  checkoutContainer: {
    flex: 1,
    padding: 16,
  },
  checkoutTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  deliveryInfo: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  addressInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  paymentMethod: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  momoOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f7ff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  momoOptionText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  momoInfo: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  orderSummary: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  orderItemName: {
    fontSize: 14,
    color: '#555',
    flex: 1,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#27ae60',
  },
  orderTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: '#333',
  },
  orderTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  orderTotalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  payButton: {
    backgroundColor: '#006600',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Product Modal
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    maxHeight: screenHeight * 0.9,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  modalInfo: {
    marginBottom: 20,
  },
  modalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 10,
  },
  modalSpecs: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  bold: {
    fontWeight: 'bold',
  },
  modalDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginTop: 10,
  },
  modalActions: {
    marginTop: 20,
  },
  modalAddButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalAddButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Contact
  contactContainer: {
    flex: 1,
    padding: 16,
  },
  contactTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  contactInfoContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  contactMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  contactMethodText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  contactForm: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  messageInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  socialMedia: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  socialTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  socialIcon: {
    padding: 10,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingVertical: 10,
    elevation: 5,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
});