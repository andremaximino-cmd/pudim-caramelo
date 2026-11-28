import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Selo / Destaque visual */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>ARTESANAL & CREMOSO</Text>
      </View>

      {/* Imagem ilustrativa principal */}
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1590080874088-eec64895b423?auto=format&fit=crop&w=600&q=80',
        }}
        style={styles.logoImage}
      />

      {/* Nome do estabelecimento */}
      <Text style={styles.title}>Caramelo Real</Text>
      <Text style={styles.subtitle}>Pudineria & Delivery</Text>

      {/* Mensagem de boas-vindas */}
      <Text style={styles.welcomeText}>
        Bem-vindo! Escolha seu sabor favorito de pudim artesanal e receba fresquinho na sua casa.
      </Text>

      {/* Botão para acessar o cardápio */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Cardapio')}
      >
        <Text style={styles.buttonText}>Ver Cardápio Completo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8EE', // Fundo creme suave
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  badge: {
    backgroundColor: '#F3D5A5',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgeText: {
    color: '#7A3E00',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },
  logoImage: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 4,
    borderColor: '#C86D1F',
    marginBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#5C2D00',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#C86D1F',
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 16,
    color: '#6E5034',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: '#B85D19',
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});