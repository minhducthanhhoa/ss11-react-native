import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const { cartItems, removeFromCart, clearCart, addToCart } = useCart();

  const increaseQuantity = (itemId: string) => {
    const item = cartItems.find((i) => i.id === itemId);
    if (item) {
      addToCart({ ...item, quantity: 1 }); // cộng thêm 1
    }
  };

  const decreaseQuantity = (itemId: string) => {
    const item = cartItems.find((i) => i.id === itemId);
    if (item) {
      if (item.quantity > 1) {
        addToCart({ ...item, quantity: -1 }); // trừ 1
      } else {
        removeFromCart(itemId);
      }
    }
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {cartItems.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                  <View style={styles.controls}>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => decreaseQuantity(item.id)}
                    >
                      <Text style={styles.qtyText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>{item.quantity}</Text>

                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => increaseQuantity(item.id)}
                    >
                      <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />

          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>

          <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
            <Text style={styles.clearText}>Clear Cart</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  empty: { textAlign: 'center', marginTop: 30, fontSize: 16, color: '#6B7280' },
  item: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  image: { width: 70, height: 70, borderRadius: 8, marginRight: 12 },
  info: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '600' },
  price: { color: '#4B5563', marginBottom: 6 },
  controls: { flexDirection: 'row', alignItems: 'center' },
  qtyButton: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { fontSize: 18, color: '#111827' },
  quantity: { marginHorizontal: 10, fontSize: 16, fontWeight: '600' },
  total: { fontSize: 18, fontWeight: '700', textAlign: 'right', marginTop: 8 },
  clearButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 16,
    alignItems: 'center',
  },
  clearText: { color: '#fff', fontWeight: '600' },
});
