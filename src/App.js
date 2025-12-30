import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, X, Settings, Store, Heart, Search, Filter } from 'lucide-react';

const EcommerceApp = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCart, setShowCart] = useState(false);
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['Femme', 'Homme', 'Enfant'];
  const productTypes = ['Vêtements', 'Chaussures', 'Montres'];

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'Femme',
    type: 'Vêtements',
    image: '',
    description: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const productsData = await window.storage.get('products');
      const cartData = await window.storage.get('cart');
      const whatsappData = await window.storage.get('whatsapp');
      
      if (productsData) setProducts(JSON.parse(productsData.value));
      if (cartData) setCart(JSON.parse(cartData.value));
      if (whatsappData) setWhatsappNumber(whatsappData.value);
    } catch (error) {
      const defaultProducts = [
        {
          id: 1,
          name: 'Robe Florale Élégante',
          price: 15000,
          category: 'Femme',
          type: 'Vêtements',
          image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
          description: 'Robe légère parfaite pour l\'été'
        },
        {
          id: 2,
          name: 'Ensemble Tailleur Femme',
          price: 25000,
          category: 'Femme',
          type: 'Vêtements',
          image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500',
          description: 'Élégant ensemble professionnel'
        },
        {
          id: 3,
          name: 'Escarpins à Talons',
          price: 12000,
          category: 'Femme',
          type: 'Chaussures',
          image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500',
          description: 'Chaussures élégantes pour soirées'
        },
        {
          id: 4,
          name: 'Montre Femme Dorée',
          price: 18000,
          category: 'Femme',
          type: 'Montres',
          image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500',
          description: 'Montre raffinée et sophistiquée'
        },
        {
          id: 5,
          name: 'Costume Homme 3 Pièces',
          price: 35000,
          category: 'Homme',
          type: 'Vêtements',
          image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500',
          description: 'Costume complet élégant'
        },
        {
          id: 6,
          name: 'Chemise Slim Fit',
          price: 8500,
          category: 'Homme',
          type: 'Vêtements',
          image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500',
          description: 'Chemise moderne coupe ajustée'
        },
        {
          id: 7,
          name: 'Chaussures Derby Homme',
          price: 22000,
          category: 'Homme',
          type: 'Chaussures',
          image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500',
          description: 'Chaussures en cuir véritable'
        },
        {
          id: 8,
          name: 'Montre Chronographe',
          price: 28000,
          category: 'Homme',
          type: 'Montres',
          image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500',
          description: 'Montre sportive et élégante'
        },
        {
          id: 9,
          name: 'T-shirt Coloré Enfant',
          price: 4500,
          category: 'Enfant',
          type: 'Vêtements',
          image: 'https://images.unsplash.com/photo-1503919436481-c9c27f79159f?w=500',
          description: 'T-shirt confortable pour enfants'
        },
        {
          id: 10,
          name: 'Robe Princesse Enfant',
          price: 9500,
          category: 'Enfant',
          type: 'Vêtements',
          image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500',
          description: 'Belle robe pour occasions spéciales'
        },
        {
          id: 11,
          name: 'Baskets Sport Enfant',
          price: 8000,
          category: 'Enfant',
          type: 'Chaussures',
          image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500',
          description: 'Chaussures légères et confortables'
        },
        {
          id: 12,
          name: 'Montre Digitale Enfant',
          price: 6500,
          category: 'Enfant',
          type: 'Montres',
          image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500',
          description: 'Montre colorée et résistante'
        }
      ];
      setProducts(defaultProducts);
      saveProducts(defaultProducts);
    }
  };

  const saveProducts = async (prods) => {
    try {
      await window.storage.set('products', JSON.stringify(prods));
    } catch (error) {
      console.error('Erreur sauvegarde produits:', error);
    }
  };

  const saveCart = async (cartData) => {
    try {
      await window.storage.set('cart', JSON.stringify(cartData));
    } catch (error) {
      console.error('Erreur sauvegarde panier:', error);
    }
  };

  const saveWhatsapp = async (number) => {
    try {
      await window.storage.set('whatsapp', number);
    } catch (error) {
      console.error('Erreur sauvegarde WhatsApp:', error);
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    
    setCart(newCart);
    saveCart(newCart);
  };

  const updateQuantity = (id, change) => {
    const newCart = cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0);
    
    setCart(newCart);
    saveCart(newCart);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    saveCart(newCart);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const sendToWhatsApp = () => {
    if (!whatsappNumber) {
      alert('Veuillez configurer le numéro WhatsApp dans l\'administration');
      return;
    }

    let message = '🛍️ *NOUVELLE COMMANDE*\n\n';
    cart.forEach(item => {
      message += `📦 ${item.name}\n`;
      message += `   Catégorie: ${item.category} - ${item.type}\n`;
      message += `   Prix unitaire: ${item.price.toLocaleString()} FCFA\n`;
      message += `   Quantité: ${item.quantity}\n`;
      message += `   Sous-total: ${(item.price * item.quantity).toLocaleString()} FCFA\n\n`;
    });
    message += `💰 *TOTAL: ${getTotalPrice().toLocaleString()} FCFA*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    setCart([]);
    saveCart([]);
    setShowCart(false);
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const product = {
      id: Date.now(),
      ...newProduct,
      price: parseFloat(newProduct.price)
    };

    const updatedProducts = [...products, product];
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
    
    setNewProduct({
      name: '',
      price: '',
      category: 'Femme',
      type: 'Vêtements',
      image: '',
      description: ''
    });
    setShowAdminForm(false);
  };

  const deleteProduct = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      const updatedProducts = products.filter(p => p.id !== id);
      setProducts(updatedProducts);
      saveProducts(updatedProducts);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-xl">
                <Store className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Fashion Store
                </h1>
                <p className="text-xs text-gray-500">Style & Élégance</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                className={`p-2 rounded-full transition-all duration-300 ${
                  isAdminMode ? 'bg-yellow-100 text-yellow-600' : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <Settings className="w-6 h-6" />
              </button>
              
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative p-2 hover:bg-purple-100 rounded-full transition-all duration-300 transform hover:scale-110"
              >
                <ShoppingCart className="w-6 h-6 text-purple-600" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mode Admin */}
      {isAdminMode && (
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border-l-4 border-yellow-500 p-4 mb-4 animate-in slide-in-from-top duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-yellow-700" />
                <p className="text-yellow-700 font-semibold">Mode Administration Activé</p>
              </div>
              <div className="flex space-x-2 flex-wrap gap-2">
                <input
                  type="text"
                  placeholder="Numéro WhatsApp (ex: 22670123456)"
                  value={whatsappNumber}
                  onChange={(e) => {
                    setWhatsappNumber(e.target.value);
                    saveWhatsapp(e.target.value);
                  }}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none transition"
                />
                <button
                  onClick={() => setShowAdminForm(!showAdminForm)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2 transform hover:scale-105"
                >
                  <Plus className="w-5 h-5" />
                  <span>Ajouter Produit</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulaire Ajout Produit */}
      {showAdminForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Nouveau Produit
              </h2>
              <button
                onClick={() => setShowAdminForm(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom du produit *</label>
                <input
                  type="text"
                  placeholder="Ex: Robe élégante"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 rounded-lg focus:border-purple-500 outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Prix (FCFA) *</label>
                <input
                  type="number"
                  placeholder="Ex: 15000"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  className="w-full px-4 py-3 border-2 rounded-lg focus:border-purple-500 outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie *</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  className="w-full px-4 py-3 border-2 rounded-lg focus:border-purple-500 outline-none transition"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type *</label>
                <select
                  value={newProduct.type}
                  onChange={(e) => setNewProduct({...newProduct, type: e.target.value})}
                  className="w-full px-4 py-3 border-2 rounded-lg focus:border-purple-500 outline-none transition"
                >
                  {productTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">URL de l'image</label>
                <input
                  type="text"
                  placeholder="https://example.com/image.jpg"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                  className="w-full px-4 py-3 border-2 rounded-lg focus:border-purple-500 outline-none transition"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Décrivez le produit..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full px-4 py-3 border-2 rounded-lg h-24 focus:border-purple-500 outline-none transition resize-none"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={addProduct}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Ajouter
                </button>
                <button
                  onClick={() => setShowAdminForm(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-semibold transition-all duration-300"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Panier */}
      {showCart && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Votre Panier
                </h2>
                <p className="text-gray-500 text-sm mt-1">{cart.length} article(s)</p>
              </div>
              <button
                onClick={() => setShowCart(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Votre panier est vide</p>
                <p className="text-gray-400 text-sm mt-2">Ajoutez des produits pour commencer</p>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-2xl hover:shadow-lg transition-all duration-300">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-xl shadow-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{item.category} • {item.type}</p>
                        <p className="text-purple-600 font-bold text-lg">{item.price.toLocaleString()} FCFA</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 bg-white rounded-lg hover:bg-gray-200 transition shadow"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-lg">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 bg-white rounded-lg hover:bg-gray-200 transition shadow"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition ml-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-700">Total:</span>
                      <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {getTotalPrice().toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={sendToWhatsApp}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 font-bold text-lg shadow-lg transform hover:scale-105"
                  >
                    📱 Commander sur WhatsApp
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Barre de recherche et filtres */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg mb-6">
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:border-purple-500 outline-none transition"
            />
          </div>
          
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              Tous les produits
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="text-gray-600 mb-4">
          {filteredProducts.length} produit(s) trouvé(s)
        </p>
      </div>

      {/* Grille Produits */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative pb-[100%] overflow-hidden group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {isAdminMode && (
                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition opacity-0 group-hover:opacity-100 shadow-lg"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
              
              <div className="p-5">
                <div className="mb-3">
                  <h3 className="font-bold text-lg mb-1 text-gray-800">{product.name}</h3>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-semibold">
                      {product.category}
                    </span>
                    <span className="bg-pink-100 text-pink-700 px-2 py-1 rounded-full font-semibold">
                      {product.type}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Prix</p>
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {product.price.toLocaleString()} FCFA
                    </span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2 transform hover:scale-110 shadow-lg"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span className="font-semibold">Acheter</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EcommerceApp;