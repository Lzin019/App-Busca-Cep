import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';

export default function App() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarCep() {
    // Validação básica
    if (cep.length !== 8) {
      Alert.alert('CEP inválido', 'Digite exatamente 8 números.');
      return;
    }

    setEndereco(null);
    setLoading(true);

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        Alert.alert('CEP não encontrado');
        return;
      }

      setEndereco(dados);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível conectar. Verifique sua internet.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📍 Busca CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP (apenas números)"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
        maxLength={8}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarCep}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 24 }} />}

      {endereco && (
        <View style={styles.resultado}>
          <Text style={styles.item}>CEP: {endereco.cep}</Text>
          <Text style={styles.item}>Rua: {endereco.logradouro}</Text>
          <Text style={styles.item}>Bairro: {endereco.bairro}</Text>
          <Text style={styles.item}>Cidade: {endereco.localidade}</Text>
          <Text style={styles.item}>Estado: {endereco.uf}</Text>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#f0f4ff',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#1565C0',
  },
input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#1565C0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 32,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1565C0',
    gap: 8,
  },
  item: {
    fontSize: 16,
    color: '#333',
  },
});
// fim