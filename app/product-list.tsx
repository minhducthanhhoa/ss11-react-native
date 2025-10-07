import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';

export default function ProductListScreen() {
  const router = useRouter();
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Products</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push({ pathname: '/product-detail', params: { id: item.id } })}
            onAddToCart={() => addToCart({ ...item, quantity: 1 })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 12 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  row: { justifyContent: 'space-between' },
});
