import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ReceitaCard({ receita, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: receita.strMealThumb }}
        style={styles.imagem}
      />

      <View style={styles.info}>
        <Text style={styles.nome} numberOfLines={2}>
          {receita.strMeal}
        </Text>

        <Text style={styles.categoria}>
          Categoria: {receita.strCategory || 'Não informada'}
        </Text>

        <Text style={styles.pais}>
          País: {receita.strArea || 'Não informado'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 15,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
  },

  imagem: {
    width: '100%',
    height: 200,
  },

  info: {
    padding: 12,
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
  },

  categoria: {
    fontSize: 15,
    color: '#555',
    marginBottom: 4,
  },

  pais: {
    fontSize: 15,
    color: '#555',
  },
});