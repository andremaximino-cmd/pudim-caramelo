import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { PUDINS } from '../data/pudins';
import PudimCard from '../components/PudimCard';

export default function MenuScreen({ navigation, cart, addToCart }) {
  const [busca, setBusca] = useState('');

  // Filtra os pudins em tempo real conforme o usuário digita
  const pudinsFiltrados = PUDINS.filter((item) =>
    item.nome.toLowerCase().includes(busca.toLowerCase())
  );

  // Soma a quantidade total de itens no carrinho
  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);

  function handleAdicionar(pudim) {
    addToCart(pudim);
    Alert.alert('Adicionado!', `${pudim.nome} foi colocado no carrinho.`);
  }

  return (
    <View style={styles.container}>
      {/* Campo de pesquisa */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar sabor de pudim..."
          placeholderTextColor="#9E8267"
          value={busca}
          onChangeText={setBusca}
        />
      </View>

      {/* Lista de pudins */}
      <FlatList
        data={pudinsFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <PudimCard pudim={item} onAdd={handleAdicionar} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhum pudim encontrado para "{busca}".
          </Text>
        }
      />

      {/* Botão fixo para abrir o carrinho */}
      <TouchableOpacity
        style={styles.cartButton}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('Carrinho')}
      >
        <Text style={styles.cartButtonText}>
          Ver Carrinho ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8EE',
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0C39C',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#5C2D00',
  },
  listContent: {
    padding: 16,
    paddingBottom: 90,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6E5034',
    fontSize: 16,
    marginTop: 40,
  },
  cartButton: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#5C2D00',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});