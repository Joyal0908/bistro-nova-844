import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MenuItemCard from '../components/MenuItemCard';
import CategoryTabs from '../components/CategoryTabs';
import AddItemModal from '../components/AddItemModal';
import EditItemModal from '../components/EditItemModal';
import PriceManager from '../components/PriceManager';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showPriceManager, setShowPriceManager] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Burgers', 'Pizza', 'Salads', 'Sides', 'Beverages', 'Desserts'];

  // TODO: Connect to the backend API when ready.
  // const fetchMenuItems = async () => {
  //   try {
  //     const response = await fetch('/api/menu/items');
  //     const data = await response.json();
  //     setMenuItems(data.items);
  //   } catch (error) {
  //     console.error("Error fetching menu items:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Using mock data for now
  useEffect(() => {
    const mockMenuItems = [
      { id: 1, name: 'Classic Burger', category: 'Burgers', price: 12.99, description: 'Juicy beef patty with lettuce and tomato', available: true, image: '🍔' },
      { id: 2, name: 'Margherita Pizza', category: 'Pizza', price: 14.99, description: 'Fresh mozzarella and basil', available: true, image: '🍕' },
      { id: 3, name: 'Caesar Salad', category: 'Salads', price: 8.99, description: 'Crisp romaine with parmesan', available: true, image: '🥗' },
      { id: 4, name: 'French Fries', category: 'Sides', price: 4.99, description: 'Golden crispy fries', available: true, image: '🍟' },
      { id: 5, name: 'Coca Cola', category: 'Beverages', price: 2.99, description: 'Chilled soft drink', available: true, image: '🥤' },
      { id: 6, name: 'Chocolate Cake', category: 'Desserts', price: 6.99, description: 'Rich chocolate layer cake', available: false, image: '🍰' },
      { id: 7, name: 'Grilled Chicken', category: 'Salads', price: 15.99, description: 'Grilled chicken breast with vegetables', available: true, image: '🍗' },
      { id: 8, name: 'Pepperoni Pizza', category: 'Pizza', price: 16.99, description: 'Pepperoni with extra cheese', available: true, image: '🍕' }
    ];
    
    setTimeout(() => {
      setMenuItems(mockMenuItems);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);
  
  const handleAddItem = (newItem) => {
    // TODO: Connect to backend API
    setMenuItems([...menuItems, { ...newItem, id: Date.now() }]);
    setShowAddModal(false);
  };
  
  const handleEditItem = (updatedItem) => {
    // TODO: Connect to backend API
    setMenuItems(menuItems.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    ));
    setShowEditModal(false);
    setEditingItem(null);
  };
  
  const handleDeleteItem = (id) => {
    // TODO: Connect to backend API
    setMenuItems(menuItems.filter(item => item.id !== id));
  };
  
  const toggleAvailability = (id) => {
    // TODO: Connect to backend API
    setMenuItems(menuItems.map(item => 
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };
  
  const handleBulkPriceUpdate = (updates) => {
    // TODO: Connect to backend API
    setMenuItems(menuItems.map(item => {
      const update = updates.find(u => u.id === item.id);
      return update ? { ...item, price: update.newPrice } : item;
    }));
    setShowPriceManager(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Menu Management</h1>
            <p className="text-gray-600">Manage your restaurant menu items and pricing</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setShowPriceManager(true)}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              Bulk Price Update
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
            >
              Add New Item
            </button>
          </div>
        </div>
        
        <div className="mb-6">
          <CategoryTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            itemCounts={categories.map(cat => 
              cat === 'All' ? menuItems.length : menuItems.filter(item => item.category === cat).length
            )}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <MenuItemCard
              key={item.id}
              item={item}
              onEdit={() => {
                setEditingItem(item);
                setShowEditModal(true);
              }}
              onDelete={() => handleDeleteItem(item.id)}
              onToggleAvailability={() => toggleAvailability(item.id)}
            />
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No items found in this category</p>
          </div>
        )}
      </main>
      
      {showAddModal && (
        <AddItemModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddItem}
          categories={categories.filter(cat => cat !== 'All')}
        />
      )}
      
      {showEditModal && editingItem && (
        <EditItemModal
          item={editingItem}
          onClose={() => {
            setShowEditModal(false);
            setEditingItem(null);
          }}
          onEdit={handleEditItem}
          categories={categories.filter(cat => cat !== 'All')}
        />
      )}
      
      {showPriceManager && (
        <PriceManager
          items={menuItems}
          onClose={() => setShowPriceManager(false)}
          onUpdate={handleBulkPriceUpdate}
        />
      )}
      
      <Footer />
    </div>
  );
};

export default MenuManagement;