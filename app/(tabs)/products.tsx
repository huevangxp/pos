import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image } from 'expo-image';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: 'all', name: 'ທັງໝົດ' },
  { id: 'coffee', name: 'ກາເຟ' },
  { id: 'tea', name: 'ຊານົມ' },
  { id: 'food', name: 'ອາຫານ' },
  { id: 'snack', name: 'ຂະໜົມ' },
];

const PRODUCTS = [
  { id: '1', name: 'Iced Latte', price: '35,000', category: 'coffee', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400' },
  { id: '2', name: 'Milk Green Tea', price: '30,000', category: 'tea', image: 'https://images.unsplash.com/photo-1544787210-2213d2429f77?w=400' },
  { id: '3', name: 'Crossiant Ham', price: '45,000', category: 'food', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: '4', name: 'Matcha Frappe', price: '38,000', category: 'tea', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400' },
  { id: '5', name: 'Brownie Cake', price: '25,000', category: 'snack', image: 'https://images.unsplash.com/photo-1564928271311-db0fd1d8820d?w=400' },
  { id: '6', name: 'Espresso', price: '15,000', category: 'coffee', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400' },
];

export default function ProductsScreen() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(p => 
    (activeCategory === 'all' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ຈັດການສິນຄ້າ</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#999" />
          <TextInput 
            style={styles.searchInput}
            placeholder="ຄົ້ນຫາຊື່ສິນຄ້າ..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={20} color="#134E48" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories Bar */}
      <View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.categoryList}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity 
              key={cat.id}
              style={[
                styles.categoryChip,
                activeCategory === cat.id && styles.categoryChipActive
              ]}
              onPress={() => setActiveCategory(cat.id)}
            >
              <Text style={[
                styles.categoryText,
                activeCategory === cat.id && styles.categoryTextActive
              ]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Grid Content */}
      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.productList}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Image 
              source={{ uri: item.image }}
              style={styles.productImage}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <View style={styles.priceContainer}>
                <Text style={styles.productPrice}>{item.price}</Text>
                <Text style={styles.currency}> ₭</Text>
              </View>
              <View style={styles.stockBadge}>
                <View style={styles.stockDot} />
                <Text style={styles.stockText}>ພ້ອມຂາຍ</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.addBtn}>
              <Ionicons name="add" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search" size={60} color="#D0D0D0" />
            <Text style={styles.emptyText}>ບໍ່ພົບລາຍການທີ່ຄົ້ນຫາ</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333',
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  filterBtn: {
    padding: 8,
    backgroundColor: '#E7F2F1',
    borderRadius: 10,
    marginLeft: 8,
  },
  categoryList: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  categoryChipActive: {
    backgroundColor: '#134E48',
    borderColor: '#134E48',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  categoryTextActive: {
    color: '#FFF',
  },
  productList: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  productCard: {
    flex: 1,
    margin: 8,
    backgroundColor: '#FFF',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#EEE',
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#134E48',
  },
  currency: {
    fontSize: 12,
    color: '#134E48',
    fontWeight: '600',
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6FFED',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  stockDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#52C41A',
    marginRight: 6,
  },
  stockText: {
    fontSize: 10,
    color: '#52C41A',
    fontWeight: '700',
  },
  addBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(19, 78, 72, 0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#999',
    fontWeight: '500',
  },
});
