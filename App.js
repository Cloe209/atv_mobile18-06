import{ useEffect, useState  } from "react";

import { View, Text, FlatList, StyleSheet, Image } from "react-native";

import axios from "axios";

export default function App() {
  const [ Disney, setDisney ] = useState([]);

  async function fetchDisney() {
    try {
      const response = await axios.get("https://api.disneyapi.dev/character");
      setDisney(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      console.log("Erro ao buscar!")
    }
  }

  // Executa apenas uma vez ao montar o componente
  useEffect(() => {
    fetchDisney();
   }, [])

  return (
   <View style={styles.container}>
    <Text style={styles.text}>LISTA DISNEY!</Text>
    <FlatList 
    data={Disney}
    keyExtractor={(item) => String(item.id)}
    renderItem={({ item }) =>  (
      <View style={styles.card}>
      
        {/* <Image source={item.imagens} style={styles.imagens}></Image> */}
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.descricao}</Text>
        <Image
        source={{ uri: item.imageUrl }}
        style={{ width: 150, height: 150 }}
      />
        <Text style={styles.films}> {item.films}</Text>
        <Text style={styles.tvShows}> {item.tvShows}</Text>
        <Text style={styles.videoGames}> {item.videoGames}</Text>
        <Text style={styles.parkAttractions}> {item.parkAttractions}</Text>
        {/* <Image source={item.imagem} style={styles.img}></Image> */}
        </View>
    )}
    />
   </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    justifyContent: "center",
    alignItems: "center"
  },

  text: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#adc7faff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    height: 550,
    width: 385
  },

  name: {
    fontSize: 18,
    fontWeight: "bold"
  },

  films: {
    marginTop: 10,
    fontWeight: "bold",
    color: "green"
  },

  tvShows: {
    color: "blue"
  },

  videoGames: {
    color: "red"
  },

  parkAttractions: {
    color: "purple"
  }
})