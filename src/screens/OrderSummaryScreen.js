import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SERIF = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export default function OrderSummaryScreen({ navigation, route }) {
  const {
    itens = [],
    valorTotal = 0,
    totalItens = 0,
    nomeCliente = 'Cliente',
  } = route.params || {};

  const numeroPedido = Math.floor(1000 + Math.random() * 9000);
  const dataHora = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  function handleNovoCliente() {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Cadastro' }],
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.successHeader}>
          <Text style={styles.kicker}>PEDIDO CONFIRMADO</Text>
          <Text style={styles.successTitle}>Obrigado, {nomeCliente}!</Text>
          <View style={styles.goldDivider} />
          <Text style={styles.successSubtitle}>
            Sua seleção artesanal já está sendo preparada com todo cuidado.
          </Text>
        </View>

        <View style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <Text style={styles.brandTitle}>PUDIM & CARAMELO</Text>
            <Text style={styles.ticketMeta}>
              Pedido #{numeroPedido} • Hoje às {dataHora}
            </Text>
            <Text style={styles.clientName}>Cliente: {nomeCliente}</Text>
          </View>

          <View style={styles.dividerWrapper}>
            <View style={styles.notchLeft} />
            <View style={styles.dashedLine} />
            <View style={styles.notchRight} />
          </View>

          <View style={styles.tableHeader}>
            <Text style={[styles.colHeader, { flex: 2 }]}>ITEM</Text>
            <Text style={[styles.colHeader, { flex: 1, textAlign: 'right' }]}>
              SUBTOTAL
            </Text>
          </View>

          {itens.map((item) => {
            const subtotal = item.preco * item.quantidade;
            return (
              <View key={item.id} style={styles.itemRow}>
                <View style={{ flex: 2, paddingRight: 8 }}>
                  <Text style={styles.itemName}>
                    {item.quantidade}x {item.nome}
                  </Text>
                  <Text style={styles.itemUnit}>
                    Unitário: R$ {item.preco.toFixed(2).replace('.', ',')}
                  </Text>
                </View>

                <Text style={styles.itemSubtotal}>
                  R$ {subtotal.toFixed(2).replace('.', ',')}
                </Text>
              </View>
            );
          })}

          <View style={styles.dividerWrapper}>
            <View style={styles.notchLeft} />
            <View style={styles.dashedLine} />
            <View style={styles.notchRight} />
          </View>

          <View style={styles.totalSection}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Quantidade de itens:</Text>
              <Text style={styles.summaryValue}>
                {totalItens} {totalItens === 1 ? 'unidade' : 'unidades'}
              </Text>
            </View>

            <View style={[styles.summaryRow, { marginTop: 10 }]}>
              <Text style={styles.totalLabel}>TOTAL PAGO</Text>
              <Text style={styles.totalValue}>
                R$ {valorTotal.toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </View>

          <View style={styles.ticketFooter}>
            <Text style={styles.barcode}>|||| ||| || |||| | ||| |||| ||</Text>
            <Text style={styles.footerNote}>COMPROVANTE DIGITAL</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.homeButton} onPress={handleNovoCliente}>
          <Text style={styles.homeButtonText}>NOVO ATENDIMENTO</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F0',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 36,
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: 22,
  },
  kicker: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '700',
    color: '#9C5221',
    marginBottom: 4,
  },
  successTitle: {
    fontFamily: SERIF,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#261710',
    textAlign: 'center',
  },
  goldDivider: {
    width: 44,
    height: 2,
    backgroundColor: '#C59B47',
    marginVertical: 10,
  },
  successSubtitle: {
    fontSize: 14,
    color: '#6E5D4F',
    textAlign: 'center',
    lineHeight: 20,
  },
  ticketCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6DDD0',
    paddingVertical: 22,
    elevation: 4,
    shadowColor: '#261710',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  ticketHeader: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  brandTitle: {
    fontFamily: SERIF,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#261710',
    letterSpacing: 1.5,
  },
  ticketMeta: {
    fontSize: 12,
    color: '#8C7A6B',
    marginTop: 4,
  },
  clientName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#261710',
    marginTop: 8,
  },
  dividerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  notchLeft: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FAF6F0',
    borderWidth: 1,
    borderColor: '#E6DDD0',
    marginLeft: -11,
  },
  notchRight: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FAF6F0',
    borderWidth: 1,
    borderColor: '#E6DDD0',
    marginRight: -11,
  },
  dashedLine: {
    flex: 1,
    height: 1,
    borderWidth: 1,
    borderColor: '#C59B47',
    borderStyle: 'dashed',
    marginHorizontal: 6,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  colHeader: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8C7A6B',
    letterSpacing: 1.2,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EFE8DC',
  },
  itemName: {
    fontFamily: SERIF,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#261710',
  },
  itemUnit: {
    fontSize: 12,
    color: '#6E5D4F',
    marginTop: 2,
  },
  itemSubtotal: {
    flex: 1,
    textAlign: 'right',
    fontFamily: SERIF,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#261710',
  },
  totalSection: {
    paddingHorizontal: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6E5D4F',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#261710',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#261710',
  },
  totalValue: {
    fontFamily: SERIF,
    fontSize: 21,
    fontWeight: 'bold',
    color: '#9C5221',
  },
  ticketFooter: {
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#EFE8DC',
  },
  barcode: {
    fontSize: 18,
    letterSpacing: 2,
    color: '#261710',
    fontWeight: 'bold',
  },
  footerNote: {
    fontSize: 10,
    letterSpacing: 1.5,
    color: '#8C7A6B',
    marginTop: 4,
  },
  homeButton: {
    backgroundColor: '#261710',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 22,
    borderWidth: 1,
    borderColor: '#C59B47',
  },
  homeButtonText: {
    color: '#FAF6F0',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
});