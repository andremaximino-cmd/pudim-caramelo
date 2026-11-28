import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import CartScreen from './src/screens/CartScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [cart, setCart] = useState([]);

  // Adiciona um pudim ao carrinho (ou incrementa se já existir)
  function addToCart(pudim) {
    setCart((prevCart) => {
      const existente = prevCart.find((item) => item.id === pudim.id);
      if (existente) {
        return prevCart.map((item) =>
          item.id === pudim.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prevCart, { ...pudim, quantidade: 1 }];
    });
  }

  // Aumenta a quantidade de um item
  function increaseQty(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item
      )
    );
  }

  // Diminui a quantidade (remove se chegar a 0)
  function decreaseQty(id) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  // Limpa o carrinho após finalizar o pedido
  function clearCart() {
    setCart([]);
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Inicio"
        screenOptions={{
          headerStyle: { backgroundColor: '#5C2D00' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Inicio"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen name="Cardapio" options={{ title: 'Nosso Cardápio' }}>
          {(props) => (
            <MenuScreen {...props} cart={cart} addToCart={addToCart} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Carrinho" options={{ title: 'Meu Carrinho' }}>
          {(props) => (
            <CartScreen
              {...props}
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              clearCart={clearCart}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}