import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SERIF = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export default function HomeScreen({ navigation, cliente }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageRing}>
          <Image
            source={require('../../assets/pudins/tradicional.png')}
            style={styles.heroImage}
          />
        </View>

        {cliente?.nome ? (
          <Text style={styles.greeting}>Bem-vindo, {cliente.nome}</Text>
        ) : null}

        <Text style={styles.kicker}>ALTA CONFEITARIA</Text>
        <Text style={styles.title}>Pudim & Caramelo</Text>
        <View style={styles.goldDivider} />

        <Text style={styles.subtitle}>
          Receitas autorais preparadas artesanalmente, com textura aveludada e calda de caramelo âmbar.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Cardapio')}
        >
          <Text style={styles.buttonText}>EXPLORAR CARDÁPIO</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F0',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  imageRing: {
    padding: 6,
    borderRadius: 105,
    borderWidth: 1.5,
    borderColor: '#C59B47',
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
    elevation: 4,
    shadowColor: '#261710',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  heroImage: {
    width: 184,
    height: 184,
    borderRadius: 92,
  },
  greeting: {
    fontSize: 15,
    fontStyle: 'italic',
    fontFamily: SERIF,
    color: '#9C5221',
    marginBottom: 6,
  },
  kicker: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '700',
    color: '#8C7A6B',
    marginBottom: 4,
  },
  title: {
    fontFamily: SERIF,
    fontSize: 32,
    fontWeight: 'bold',
    color: '#261710',
    textAlign: 'center',
  },
  goldDivider: {
    width: 52,
    height: 2,
    backgroundColor: '#C59B47',
    marginVertical: 16,
  },
  subtitle: {
    fontSize: 15,
    color: '#6E5D4F',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 34,
  },
  button: {
    backgroundColor: '#261710',
    paddingVertical: 17,
    paddingHorizontal: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#C59B47',
    elevation: 3,
    shadowColor: '#261710',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  buttonText: {
    color: '#FAF6F0',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
});