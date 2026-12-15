import React, { useState } from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import CartScreen from './src/screens/CartScreen';
import OrderSummaryScreen from './src/screens/OrderSummaryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [cliente, setCliente] = useState({ nome: '', telefone: '' });
  const [cart, setCart] = useState([]);

  function addToCart(pudim) {
    setCart((prevCart) => {
      const itemExistente = prevCart.find((item) => item.id === pudim.id);
      if (itemExistente) {
        return prevCart.map((item) =>
          item.id === pudim.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prevCart, { ...pudim, quantidade: 1 }];
    });
  }

  function updateQuantity(id, delta) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Cadastro"
        screenOptions={{
          headerStyle: { backgroundColor: '#261710' },
          headerTintColor: '#FAF6F0',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
          },
        }}
      >
        <Stack.Screen name="Cadastro" options={{ title: 'Identificação' }}>
          {(props) => (
            <RegisterScreen {...props} setCliente={setCliente} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Inicio" options={{ title: 'Início' }}>
          {(props) => <HomeScreen {...props} cliente={cliente} />}
        </Stack.Screen>

        <Stack.Screen name="Cardapio" options={{ title: 'Cardápio' }}>
          {(props) => (
            <MenuScreen
              {...props}
              cart={cart}
              addToCart={addToCart}
              updateQuantity={updateQuantity}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Carrinho" options={{ title: 'Seu Carrinho' }}>
          {(props) => (
            <CartScreen
              {...props}
              cart={cart}
              cliente={cliente}
              updateQuantity={updateQuantity}
              clearCart={clearCart}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Comprovante"
          component={OrderSummaryScreen}
          options={{
            title: 'Resumo do Pedido',
            headerLeft: () => null,
            gestureEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}