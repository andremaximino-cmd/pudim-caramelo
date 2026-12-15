import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen({
  navigation,
  cart,
  cliente,
  updateQuantity,
  clearCart,
}) {
  const valorTotal = cart.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);

  function handleFinalizarPedido() {
    if (cart.length === 0) {
      Alert.alert(
        'Carrinho vazio',
        'Adicione pelo menos um pudim antes de finalizar o pedido.'
      );
      return;
    }

    const itensPedido = [...cart];
    const nomeCliente = cliente?.nome ? cliente.nome : 'Cliente';

    clearCart();

    navigation.navigate('Comprovante', {
      itens: itensPedido,
      valorTotal,
      totalItens,
      nomeCliente,
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      {cliente?.nome ? (
        <View style={styles.clientBanner}>
          <Text style={styles.clientText}>
            Pedido para: <Text style={styles.clientBold}>{cliente.nome}</Text>
          </Text>
        </View>
      ) : null}

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>Seu carrinho está vazio</Text>
            <Text style={styles.emptySubtitle}>
              Volte ao cardápio e escolha seus pudins favoritos!
            </Text>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate('Cardapio')}
            >
              <Text style={styles.backButtonText}>Ir para o Cardápio</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.nome}</Text>
              <Text style={styles.itemUnitPrice}>
                R$ {item.preco.toFixed(2).replace('.', ',')} cada
              </Text>
              <Text style={styles.itemSubtotal}>
                Subtotal: R${' '}
                {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
              </Text>
            </View>

            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => updateQuantity(item.id, -1)}
              >
                <Text style={styles.qtyButtonText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyText}>{item.quantidade}</Text>

              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => updateQuantity(item.id, 1)}
              >
                <Text style={styles.qtyButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {cart.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total de itens:</Text>
            <Text style={styles.summaryValue}>{totalItens}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Valor Total:</Text>
            <Text style={styles.totalValue}>
              R$ {valorTotal.toFixed(2).replace('.', ',')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={handleFinalizarPedido}
          >
            <Text style={styles.checkoutButtonText}>Finalizar Pedido</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  clientBanner: {
    backgroundColor: '#EFEBE9',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#D7CCC8',
  },
  clientText: {
    fontSize: 13,
    color: '#5D4037',
  },
  clientBold: {
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyEmoji: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5D4037',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#8D6E63',
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#8D4925',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E6D5C3',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  itemUnitPrice: {
    fontSize: 13,
    color: '#795548',
    marginTop: 2,
  },
  itemSubtotal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8D4925',
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D7CCC8',
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  qtyButton: {
    backgroundColor: '#8D4925',
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  qtyText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3E2723',
    marginHorizontal: 12,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E6D5C3',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#6D4C41',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3E2723',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D84315',
  },
  checkoutButton: {
    backgroundColor: '#D84315',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  checkoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});