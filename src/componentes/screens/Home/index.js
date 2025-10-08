import React, { useState, useEffect } from "react";
import { View, FlatList, StyleSheet, Text, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from "../../header";
import Searchbar from "../../searchbar";
import BannerFilmes from "../../bannerFilmes";
import CardMovies from "../../cardMovies";

export default function Home() {
  const [filmesCarrossel1, setFilmesCarrossel1] = useState([]);
  const [filmesCarrossel2, setFilmesCarrossel2] = useState([]);

  useEffect(() => {
    async function buscarFilmesCarrossel1() {
      const url = 'https://api.themoviedb.org/3/movie/now_playing?language=pt-BR&page=1';
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlODI0ZmI2OWE2ODdkZWUzZGViN2MxMTk2ZmQzZDg0MyIsIm5iZiI6MTc1OTA4OTM1OC4zODQsInN1YiI6IjY4ZDk5MmNlYjdmNzg2ZjRmMGI0MTdmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Lh18pnd05roEi3b2hCYKZJwsLcNj_d1ZW1fux6XvSIk'
        }
      };

      const response = await fetch(url, options);
      const data = await response.json();
      setFilmesCarrossel1(data.results);
    }

    buscarFilmesCarrossel1();
  }, []);

  useEffect(() => {
    async function buscarFilmesCarrossel2() {
      const url = 'https://api.themoviedb.org/3/movie/top_rated?language=pt-BR&page=1';
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlODI0ZmI2OWE2ODdkZWUzZGViN2MxMTk2ZmQzZDg0MyIsIm5iZiI6MTc1OTA4OTM1OC4zODQsInN1YiI6IjY4ZDk5MmNlYjdmNzg2ZjRmMGI0MTdmOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Lh18pnd05roEi3b2hCYKZJwsLcNj_d1ZW1fux6XvSIk'
        }
      };

      const response = await fetch(url, options);
      const data = await response.json();
      setFilmesCarrossel2(data.results);
    }

    buscarFilmesCarrossel2();
  }, []);

  const renderItem = ({ item }) => {
    const imageUrl = item.poster_path;
    return (
      <CardMovies
        titulo={item.title}
        img={imageUrl}
        nota={item.vote_average}
        descricao={item.overview}
      />
    );
  };

  const SectionTitle = ({ title, subtitle }) => (
    <View style={styles.sectionTitleContainer}>
      <LinearGradient
        colors={['#8B5CF6', '#00D4FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.sectionTitleGradient}
      >
        <Text style={styles.sectionTitle}>{title}</Text>
      </LinearGradient>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  );

  return (
    <LinearGradient
      colors={['#0F0C29', '#24243e', '#302b63', '#0F0C29']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <Searchbar />
        <BannerFilmes />

        <SectionTitle 
          title="🔥 Populares" 
          subtitle="Os filmes mais assistidos agora"
        />
        <FlatList
          data={filmesCarrossel1}
          horizontal={true}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.flatListContent}
          showsHorizontalScrollIndicator={false}
          style={styles.flatList}
        />

        <SectionTitle 
          title="⭐ Melhores Avaliados" 
          subtitle="Clássicos e obras-primas do cinema"
        />
        <FlatList
          data={filmesCarrossel2}
          horizontal={true}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.flatListContent}
          showsHorizontalScrollIndicator={false}
          style={styles.flatList}
        />
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  sectionTitleContainer: {
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitleGradient: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#B8BCC8',
    fontWeight: '500',
    marginLeft: 5,
  },
  flatList: {
    paddingLeft: 10,
  },
  flatListContent: {
    paddingHorizontal: 10,
  },
  bottomSpacing: {
    height: 50,
  }
});
