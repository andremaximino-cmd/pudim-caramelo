import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SERIF = Platform.OS === 'ios' ? 'Georgia' : 'serif';

function formatarTelefone(texto) {
  // Remove tudo que não for número e limita a 11 dígitos
  const numeros = texto.replace(/\D/g, '').slice(0, 11);

  if (numeros.length === 0) return '';
  if (numeros.length <= 2) return `(${numeros}`;
  if (numeros.length <= 7) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  }
  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

export default function RegisterScreen({ navigation, setCliente }) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  function handleTelefoneChange(texto) {
    setTelefone(formatarTelefone(texto));
  }

  function handleContinuar() {
    const apenasNumeros = telefone.replace(/\D/g, '');

    if (!nome.trim()) {
      Alert.alert(
        'Identificação necessária',
        'Por favor, informe seu nome para acessar o menu.'
      );
      return;
    }

    if (apenasNumeros.length < 11) {
      Alert.alert(
        'Telefone incompleto',
        'Digite os 11 dígitos do seu celular com DDD. Ex.: (83) 99999-9999'
      );
      return;
    }

    setCliente({
      nome: nome.trim(),
      telefone,
    });

    setNome('');
    setTelefone('');
    navigation.navigate('Inicio');
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.kicker}>ATELIER ARTESANAL</Text>
          <Text style={styles.title}>Pudim & Caramelo</Text>
          <View style={styles.goldDivider} />
          <Text style={styles.subtitle}>
            Identifique-se para uma experiência personalizada
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>NOME COMPLETO</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex.: André Silva"
            placeholderTextColor="#B0A295"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>TELEFONE / WHATSAPP</Text>
          <TextInput
            style={styles.input}
            placeholder="(83) 99999-9999"
            placeholderTextColor="#B0A295"
            keyboardType="phone-pad"
            maxLength={15}
            value={telefone}
            onChangeText={handleTelefoneChange}
          />

          <TouchableOpacity style={styles.button} onPress={handleContinuar}>
            <Text style={styles.buttonText}>ACESSAR O MENU</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    justifyContent: 'center',
    paddingHorizontal: 26,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  kicker: {
    fontSize: 11,
    letterSpacing: 3,
    color: '#9C5221',
    fontWeight: '700',
    marginBottom: 8,
  },
  title: {
    fontFamily: SERIF,
    fontSize: 32,
    fontWeight: 'bold',
    color: '#261710',
    letterSpacing: 0.5,
  },
  goldDivider: {
    width: 48,
    height: 2,
    backgroundColor: '#C59B47',
    marginVertical: 14,
  },
  subtitle: {
    fontSize: 14,
    color: '#6E5D4F',
    textAlign: 'center',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6DDD0',
    elevation: 3,
    shadowColor: '#261710',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#6E5D4F',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#FAF6F0',
    borderWidth: 1,
    borderColor: '#DDD2C2',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#261710',
  },
  button: {
    backgroundColor: '#261710',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 26,
    borderWidth: 1,
    borderColor: '#C59B47',
  },
  buttonText: {
    color: '#FAF6F0',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
  },
});