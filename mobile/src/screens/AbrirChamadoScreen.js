import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import api from '../services/api';

export default function AbrirChamadoScreen({ navigation }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('outro');

  const handleEnviar = async () => {
    try {
      await api.post('/chamados', { titulo, descricao, categoria });
      navigation.navigate('Confirmacao');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>O que está acontecendo?</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Computador não liga"
        value={titulo}
        onChangeText={setTitulo}
      />
      <Text style={styles.label}>Descreva o problema</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Descreva com mais detalhes..."
        value={descricao}
        onChangeText={setDescricao}
        multiline
        numberOfLines={4}
      />
      <TouchableOpacity style={styles.botao} onPress={handleEnviar}>
        <Text style={styles.botaoTexto}>Enviar chamado</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#fff', flexGrow: 1 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 15, marginBottom: 20 },
  textarea: { height: 100, textAlignVertical: 'top' },
  botao: { backgroundColor: '#2563eb', padding: 16, borderRadius: 10, alignItems: 'center' },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
