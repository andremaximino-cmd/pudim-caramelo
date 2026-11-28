import React from 'react';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  // Passamos um navigation provisório só para testar a tela sem dar erro ao clicar no botão
  const fakeNavigation = {
    navigate: (tela) => alert(`Indo para a tela: ${tela}`),
  };

  return <HomeScreen navigation={fakeNavigation} />;
}