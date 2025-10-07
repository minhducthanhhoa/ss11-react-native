import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  if (!product) return <Text>Product not found.</Text>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => addToCart({ ...product, quantity: 1 })}
      >
        <Text style={styles.addText}>Add to Cart</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 16 },
  image: { width: '100%', height: 250, borderRadius: 12, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  price: { fontSize: 18, color: '#2563EB', marginBottom: 8 },
  description: { fontSize: 15, color: '#374151', marginBottom: 20 },
  addButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addText: { color: '#fff', fontWeight: '600' },
  backButton: { marginTop: 16, alignItems: 'center' },
  backText: { color: '#6B7280' },
});
