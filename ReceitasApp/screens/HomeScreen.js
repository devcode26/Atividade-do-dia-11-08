import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import ReceitaCard from '../components/ReceitaCard';

const API = 'https://www.themealdb.com/api/json/v1/1';

export default function HomeScreen({ navigation }) {
  const [receitas, setReceitas] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
  const [paisSelecionado, setPaisSelecionado] = useState('');

  const categorias = [
    'Todas',
    'Chicken',
    'Beef',
    'Dessert',
    'Pasta',
    'Seafood',
    'Vegetarian',
  ];

  const paises = [
    'Todos',
    'Italian',
    'Mexican',
    'American',
    'British',
    'French',
    'Indian',
  ];

  useEffect(() => {
    buscarReceitas();
  }, []);

  async function buscarReceitas() {
    try {
      setCarregando(true);
      setErro('');

      const resposta = await fetch(`${API}/search.php?s=`);

      if (!resposta.ok) {
        throw new Error('Erro ao conectar com a API.');
      }

      const dados = await resposta.json();

      setReceitas(dados.meals || []);
    } catch (error) {
      setErro('Não foi possível carregar as receitas.');
    } finally {
      setCarregando(false);
    }
  }

  async function pesquisarReceita(texto) {
    setPesquisa(texto);
    setCategoriaSelecionada('');
    setPaisSelecionado('');

    if (texto.trim() === '') {
      buscarReceitas();
      return;
    }

    try {
      setCarregando(true);
      setErro('');

      const resposta = await fetch(
        `${API}/search.php?s=${encodeURIComponent(texto)}`
      );

      if (!resposta.ok) {
        throw new Error();
      }

      const dados = await resposta.json();

      setReceitas(dados.meals || []);
    } catch (error) {
      setErro('Erro ao pesquisar receitas.');
    } finally {
      setCarregando(false);
    }
  }

  async function buscarPorCategoria(categoria) {
    if (categoria === 'Todas') {
      setCategoriaSelecionada('');
      buscarReceitas();
      return;
    }

    try {
      setCarregando(true);
      setPesquisa('');
      setPaisSelecionado('');
      setCategoriaSelecionada(categoria);
      setErro('');

      const resposta = await fetch(
        `${API}/filter.php?c=${categoria}`
      );

      if (!resposta.ok) {
        throw new Error();
      }

      const dados = await resposta.json();

      setReceitas(dados.meals || []);
    } catch (error) {
      setErro('Erro ao buscar por categoria.');
    } finally {
      setCarregando(false);
    }
  }

  async function buscarPorPais(pais) {
    if (pais === 'Todos') {
      setPaisSelecionado('');
      buscarReceitas();
      return;
    }

    try {
      setCarregando(true);
      setPesquisa('');
      setCategoriaSelecionada('');
      setPaisSelecionado(pais);
      setErro('');

      const resposta = await fetch(
        `${API}/filter.php?a=${pais}`
      );

      if (!resposta.ok) {
        throw new Error();
      }

      const dados = await resposta.json();

      setReceitas(dados.meals || []);
    } catch (error) {
      setErro('Erro ao buscar por país.');
    } finally {
      setCarregando(false);
    }
  }

  function abrirDetalhes(receita) {
    navigation.navigate('Detalhes', {
      id: receita.idMeal,
    });
  }

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2E7D32" />

        <Text style={styles.loadingText}>
          Carregando receitas...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="🔎 Pesquise uma receita..."
        value={pesquisa}
        onChangeText={pesquisarReceita}
      />

      <Text style={styles.tituloFiltro}>
        Categorias
      </Text>

      <FlatList
        horizontal
        data={categorias}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.filtros}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.botaoFiltro,
              categoriaSelecionada === item ||
              (item === 'Todas' && categoriaSelecionada === '')
                ? styles.botaoSelecionado
                : null,
            ]}
            onPress={() => buscarPorCategoria(item)}
          >
            <Text
              style={[
                styles.textoFiltro,
                categoriaSelecionada === item ||
                (item === 'Todas' && categoriaSelecionada === '')
                  ? styles.textoSelecionado
                  : null,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.tituloFiltro}>
        País
      </Text>

      <FlatList
        horizontal
        data={paises}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.filtros}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.botaoFiltro,
              paisSelecionado === item ||
              (item === 'Todos' && paisSelecionado === '')
                ? styles.botaoSelecionado
                : null,
            ]}
            onPress={() => buscarPorPais(item)}
          >
            <Text
              style={[
                styles.textoFiltro,
                paisSelecionado === item ||
                (item === 'Todos' && paisSelecionado === '')
                  ? styles.textoSelecionado
                  : null,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {erro !== '' ? (
        <View style={styles.erroContainer}>
          <Text style={styles.erro}>{erro}</Text>

          <TouchableOpacity
            style={styles.tentar}
            onPress={buscarReceitas}
          >
            <Text style={styles.tentarTexto}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>
      ) : receitas.length === 0 ? (
        <View style={styles.vazio}>
          <Text style={styles.vazioTexto}>
            Nenhuma receita encontrada.
          </Text>
        </View>
      ) : (
        <FlatList
          data={receitas}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <ReceitaCard
              receita={item}
              onPress={() => abrirDetalhes(item)}
            />
          )}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    padding: 15,
  },

  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },

  tituloFiltro: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#222',
  },

  filtros: {
    marginBottom: 12,
    maxHeight: 45,
  },

  botaoFiltro: {
    backgroundColor: '#fff',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  botaoSelecionado: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },

  textoFiltro: {
    color: '#333',
    fontWeight: '500',
  },

  textoSelecionado: {
    color: '#fff',
  },

  lista: {
    paddingTop: 5,
    paddingBottom: 20,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },

  erroContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  erro: {
    fontSize: 16,
    color: '#c62828',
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

  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  vazioTexto: {
    fontSize: 18,
    color: '#555',
  },
});