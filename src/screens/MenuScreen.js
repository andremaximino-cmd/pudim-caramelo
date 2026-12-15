import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PUDINS } from '../data/pudins';
import PudimCard from '../components/PudimCard';

const CATEGORIAS = ['Todos', 'Clássicos', 'Especiais'];
const SERIF = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export default function MenuScreen({
  navigation,
  cart,
  addToCart,
  updateQuantity,
}) {
  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');

  const pudinsFiltrados = PUDINS.filter((pudim) => {
    const correspondeCategoria =
      categoriaSelecionada === 'Todos' || pudim.categoria === categoriaSelecionada;
    const correspondeBusca = pudim.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    return correspondeCategoria && correspondeBusca;
  });

  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);
  const valorTotal = cart.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Cabeçalho editorial do menu */}
      <View style={styles.menuHeader}>
        <Text style={styles.menuTitle}>Nossa Seleção</Text>
        <Text style={styles.menuSubtitle}>
          Escolha seus sabores favoritos preparados hoje
        </Text>
      </View>

      {/* Barra de busca refinada */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar no menu..."
          placeholderTextColor="#9E8E7E"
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

      {/* Abas de categoria estilo menu */}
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
                {categoria.toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Lista de pudins */}
      <FlatList
        data={pudinsFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const itemNoCarrinho = cart.find((c) => c.id === item.id);
          const quantidade = itemNoCarrinho ? itemNoCarrinho.quantidade : 0;

          return (
            <PudimCard
              pudim={item}
              quantidade={quantidade}
              onAdd={addToCart}
              onUpdateQuantity={updateQuantity}
            />
          );
        }}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Nenhuma opção encontrada para esta seleção.
          </Text>
        }
      />

      {/* Barra inferior flutuante de pedido */}
      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => navigation.navigate('Carrinho')}
      >
        <Text style={styles.cartButtonText}>
          VER PEDIDO ({totalItens} {totalItens === 1 ? 'ITEM' : 'ITENS'})
        </Text>
        {totalItens > 0 && (
          <Text style={styles.cartButtonPrice}>
            R$ {valorTotal.toFixed(2).replace('.', ',')}
          </Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F0',
  },
  menuHeader: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 4,
  },
  menuTitle: {
    fontFamily: SERIF,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#261710',
  },
  menuSubtitle: {
    fontSize: 13,
    color: '#6E5D4F',
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6DDD0',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 14,
    color: '#261710',
  },
  clearButton: {
    backgroundColor: '#EFE8DC',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  clearButtonText: {
    color: '#261710',
    fontSize: 11,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 14,
    marginBottom: 6,
    gap: 8,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD2C2',
  },
  categoryButtonActive: {
    backgroundColor: '#261710',
    borderColor: '#C59B47',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#6E5D4F',
  },
  categoryTextActive: {
    color: '#FAF6F0',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 95,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#6E5D4F',
  },
  cartButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#9C5221',
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#C59B47',
    elevation: 5,
    shadowColor: '#261710',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  cartButtonText: {
    color: '#FAF6F0',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  cartButtonPrice: {
    fontFamily: SERIF,
    color: '#FAF6F0',
    fontSize: 16,
    fontWeight: 'bold',
  },
});