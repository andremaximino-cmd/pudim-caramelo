import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { PUDINS } from '../data/pudins';
import PudimCard from '../components/PudimCard';

const CATEGORIAS = ['Todos', 'Clássicos', 'Especiais'];

export default function MenuScreen({ navigation, cart, addToCart }) {
  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');

  // Filtra simultaneamente por categoria selecionada e pelo texto digitado
  const pudinsFiltrados = PUDINS.filter((pudim) => {
    const correspondeCategoria =
      categoriaSelecionada === 'Todos' || pudim.categoria === categoriaSelecionada;
    const correspondeBusca = pudim.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    return correspondeCategoria && correspondeBusca;
  });

  // Soma a quantidade total de itens no carrinho
  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Barra de busca com botão de limpar (Item 1) */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar sabor de pudim..."
          placeholderTextColor="#999"
          value={busca}
          onChangeText={setBusca}
        />
        {busca.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => setBusca('')}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Botões de filtro por categoria (Item 2) */}
      <View style={styles.categoriesContainer}>
        {CATEGORIAS.map((categoria) => {
          const ativa = categoriaSelecionada === categoria;
          return (
            <TouchableOpacity
              key={categoria}
              style={[
                styles.categoryButton,
                ativa && styles.categoryButtonActive,
              ]}
              onPress={() => setCategoriaSelecionada(categoria)}
            >
              <Text
                style={[
                  styles.categoryText,
                  ativa && styles.categoryTextActive,
                ]}
              >
                {categoria}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Lista de produtos filtrados */}
      <FlatList
        data={pudinsFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PudimCard pudim={item} onAdd={addToCart} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhum pudim encontrado para essa busca ou categoria.
          </Text>
        }
      />

      {/* Botão flutuante do carrinho */}
      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => navigation.navigate('Carrinho')}
      >
        <Text style={styles.cartButtonText}>
          Ver Carrinho ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6D5C3',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: '#3E2723',
  },
  clearButton: {
    backgroundColor: '#EFEBE9',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  clearButtonText: {
    color: '#5D4037',
    fontSize: 12,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    gap: 8,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D7CCC8',
  },
  categoryButtonActive: {
    backgroundColor: '#8D4925',
    borderColor: '#8D4925',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5D4037',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 90,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 15,
    color: '#8D6E63',
  },
  cartButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#D84315',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cartButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});