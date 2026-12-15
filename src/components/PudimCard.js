import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

const SERIF = Platform.OS === 'ios' ? 'Georgia' : 'serif';

export default function PudimCard({
  pudim,
  quantidade = 0,
  onAdd,
  onUpdateQuantity,
}) {
  return (
    <View style={styles.card}>
      <Image source={pudim.imagem} style={styles.image} />

      <View style={styles.info}>
        <View>
          <Text style={styles.categoryTag}>{pudim.categoria?.toUpperCase()}</Text>
          <Text style={styles.name}>{pudim.nome}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {pudim.descricao}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>
            R$ {pudim.preco.toFixed(2).replace('.', ',')}
          </Text>

          {quantidade === 0 ? (
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => onAdd(pudim)}
            >
              <Text style={styles.addButtonText}>+ ADICIONAR</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => onUpdateQuantity(pudim.id, -1)}
              >
                <Text style={styles.qtyButtonText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyText}>{quantidade}</Text>

              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => onUpdateQuantity(pudim.id, 1)}
              >
                <Text style={styles.qtyButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E6DDD0',
    elevation: 2,
    shadowColor: '#261710',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  image: {
    width: 94,
    height: 102,
    borderRadius: 10,
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#EFE8DC',
  },
  info: {
    flex: 1,
    justifyContent: 'space-between',
  },
  categoryTag: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#C59B47',
    marginBottom: 2,
  },
  name: {
    fontFamily: SERIF,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#261710',
  },
  description: {
    fontSize: 12.5,
    color: '#6E5D4F',
    lineHeight: 17,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 0.5,
    borderTopColor: '#EFE8DC',
  },
  price: {
    fontFamily: SERIF,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9C5221',
  },
  addButton: {
    backgroundColor: '#261710',
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C59B47',
  },
  addButtonText: {
    color: '#FAF6F0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF6F0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C59B47',
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  qtyButton: {
    backgroundColor: '#261710',
    width: 25,
    height: 25,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: {
    color: '#FAF6F0',
    fontSize: 15,
    fontWeight: 'bold',
  },
  qtyText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#261710',
    marginHorizontal: 11,
  },
});