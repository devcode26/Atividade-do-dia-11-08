import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

const API = 'https://www.themealdb.com/api/json/v1/1';

export default function HomeScreen() {
  const [receitas, setReceitas] = useState<any[]>([]);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    buscarReceitas();
  }, []);

  async function buscarReceitas() {
    try {
      setCarregando(true);
      setErro('');

      const resposta = await fetch(`${API}/search.php?s=`);

      if (!resposta.ok) {
        throw new Error('Erro na API');
      }

      const dados = await resposta.json();

      setReceitas(dados.meals || []);
    } catch (error) {
      setErro('Não foi possível carregar as receitas.');
    } finally {
      setCarregando(false);
    }
  }

  const receitasFiltradas = receitas.filter((receita) =>
    receita.strMeal
      .toLowerCase()
      .includes(pesquisa.toLowerCase())
  );

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#2E7D32" />

        <Text style={styles.textoCarregando}>
          Carregando receitas...
        </Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.carregando}>
        <Text style={styles.erro}>{erro}</Text>

        <TouchableOpacity
          style={styles.botaoTentar}
          onPress={buscarReceitas}
        >
          <Text style={styles.textoBotao}>
            Tentar novamente
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>
          🍴 Receitas
        </Text>

        <Text style={styles.subtitulo}>
          Encontre receitas deliciosas
        </Text>
      </View>

      {/* PESQUISA */}
      <TextInput
        style={styles.pesquisa}
        placeholder="🔎 Pesquisar receita..."
        placeholderTextColor="#888"
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      {/* TÍTULO */}
      <Text style={styles.tituloSecao}>
        Receitas
      </Text>

      {/* LISTA */}
      <FlatList
        data={receitasFiltradas}
        keyExtractor={(item) => item.idMeal}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>

            <Image
              source={{
                uri: item.strMealThumb,
              }}
              style={styles.imagem}
            />

            <View style={styles.informacoes}>

              <Text style={styles.nome}>
                {item.strMeal}
              </Text>

              <View style={styles.linha}>
                <Text style={styles.categoria}>
                  🍽️ {item.strCategory}
                </Text>

                <Text style={styles.pais}>
                  🌎 {item.strArea}
                </Text>
              </View>

              <TouchableOpacity style={styles.botao}>
                <Text style={styles.textoBotao}>
                  Ver receita
                </Text>
              </TouchableOpacity>

            </View>

          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
  },

  cabecalho: {
    paddingTop: 25,
    paddingBottom: 20,
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  subtitulo: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },

  pesquisa: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 22,
  },

  tituloSecao: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 15,
  },

  lista: {
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 4,
  },

  imagem: {
    width: '100%',
    height: 200,
  },

  informacoes: {
    padding: 15,
  },

  nome: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 10,
  },

  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  categoria: {
    fontSize: 14,
    color: '#666666',
  },

  pais: {
    fontSize: 14,
    color: '#666666',
  },

  botao: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    borderRadius: 9,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },

  textoCarregando: {
    marginTop: 10,
    fontSize: 16,
    color: '#555555',
  },

  erro: {
    fontSize: 17,
    color: '#C62828',
    marginBottom: 15,
    textAlign: 'center',
  },

  botaoTentar: {
    backgroundColor: '#2E7D32',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 9,
  },

});