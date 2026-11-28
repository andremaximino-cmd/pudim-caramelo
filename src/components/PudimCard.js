import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function PudimCard({ pudim, onAdd }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: pudim.imagem }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{pudim.nome}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {pudim.descricao}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>
            R$ {pudim.preco.toFixed(2).replace('.', ',')}
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.8}
            onPress={() => onAdd(pudim)}
          >
            <Text style={styles.addButtonText}>+ Adicionar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0DEC4',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: {
    width: '100%',
    height: 150,
  },
  info: {
    padding: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5C2D00',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6E5034',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  addButton: {
    backgroundColor: '#B85D19',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});