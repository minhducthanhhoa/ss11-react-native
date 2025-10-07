import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function Layout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="product-list" options={{ title: 'Product List' }} />
        <Stack.Screen name="product-detail" options={{ title: 'Product Detail' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart' }} />
      </Stack>
    </CartProvider>
  );
}
