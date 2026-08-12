import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const API = 'https://www.themealdb.com/api/json/v1/1';

export default function DetalhesScreen({ route }) {
  const { id } = route.params;

  const [receita, setReceita] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [favorito, setFavorito] = useState(false);

  useEffect(() => {
    buscarDetalhes();
  }, []);

  async function buscarDetalhes() {
    try {
      setCarregando(true);
      setErro('');

      const resposta = await fetch(
        `${API}/lookup.php?i=${id}`
      );

      if (!resposta.ok) {
        throw new Error();
      }

      const dados = await resposta.json();

      if (!dados.meals) {
        throw new Error();
      }

      setReceita(dados.meals[0]);
    } catch (error) {
      setErro('Não foi possível carregar os detalhes.');
    } finally {
      setCarregando(false);
    }
  }

  function pegarIngredientes() {
    if (!receita) return [];

    const ingredientes = [];

    for (let i = 1; i <= 20; i++) {
      const ingrediente = receita[`strIngredient${i}`];
      const medida = receita[`strMeasure${i}`];

      if (ingrediente && ingrediente.trim() !== '') {
        ingredientes.push({
          ingrediente,
          medida,
        });
      }
    }

    return ingredientes;
  }

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2E7D32" />

        <Text style={styles.loadingText}>
          Carregando receita...
        </Text>
      </View>
    );
  }

  if (erro !== '') {
    return (
      <View style={styles.loading}>
        <Text style={styles.erro}>{erro}</Text>

        <TouchableOpacity
          style={styles.tentar}
          onPress={buscarDetalhes}
        >
          <Text style={styles.tentarTexto}>
            Tentar novamente
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const ingredientes = pegarIngredientes();

  return (
    <ScrollView style={styles.container}>
      
      <Image
        source={{ uri: receita.strMealThumb }}
        style={styles.imagem}
      />

      <View style={styles.conteudo}>

        <Text style={styles.nome}>
          {receita.strMeal}
        </Text>

        <TouchableOpacity
          style={styles.favorito}
          onPress={() => setFavorito(!favorito)}
        >
          <Text style={styles.favoritoTexto}>
            {favorito ? '⭐ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
          </Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.info}>
            🍽️ Categoria: {receita.strCategory || 'Não informada'}
          </Text>

          <Text style={styles.info}>
            🌎 Nacionalidade: {receita.strArea || 'Não informada'}
          </Text>
        </View>

        <Text style={styles.titulo}>
          🧂 Ingredientes
        </Text>

        {ingredientes.map((item, index) => (
          <View key={index} style={styles.ingrediente}>
            <Text style={styles.bolinha}>•</Text>

            <Text style={styles.ingredienteTexto}>
              {item.medida} {item.ingrediente}
            </Text>
          </View>
        ))}

        <Text style={styles.titulo}>
          👨‍🍳 Modo de preparo
        </Text>

        <Text style={styles.preparo}>
          {receita.strInstructions}
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },

  imagem: {
    width: '100%',
    height: 280,
  },

  conteudo: {
    padding: 18,
  },

  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 15,
  },

  favorito: {
    backgroundColor: '#2E7D32',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 18,
  },

  favoritoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  infoBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  info: {
    fontSize: 16,
    color: '#444',
    marginBottom: 7,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 10,
    marginBottom: 12,
  },

  ingrediente: {
    flexDirection: 'row',
    marginBottom: 8,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
  },

  bolinha: {
    fontSize: 18,
    marginRight: 8,
    color: '#2E7D32',
  },

  ingredienteTexto: {
    fontSize: 16,
    flex: 1,
    color: '#333',
  },

  preparo: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    lineHeight: 25,
    color: '#333',
    marginBottom: 30,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },

  erro: {
    color: '#c62828',
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 15,
  },

  tentar: {
    backgroundColor: '#2E7D32',
    padding: 12,
    borderRadius: 8,
  },

  tentarTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});