import React, { useEffect, useRef } from "react";
import { View, Text, Image, StyleSheet, ScrollView, Animated, Dimensions } from "react-native";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import Stars from 'react-native-stars';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

export default function Detalhes() {
  const route = useRoute();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = (rating / 2) % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Feather key={i} name="star" size={24} color="#FFD700" style={styles.star} />
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <Feather key="half" name="star" size={24} color="#FFD700" style={[styles.star, { opacity: 0.5 }]} />
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating / 2);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Feather key={`empty-${i}`} name="star" size={24} color="#666" style={styles.star} />
      );
    }
    
    return stars;
  };

  return (
    <LinearGradient
      colors={['#0F0C29', '#24243e', '#302b63']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Background Blur Image */}
        <View style={styles.backgroundImageContainer}>
          <Image 
            style={styles.backgroundImage} 
            source={{ uri: `https://image.tmdb.org/t/p/original${route.params.img}` }}
            blurRadius={20}
          />
          <LinearGradient
            colors={[
              'rgba(15, 12, 41, 0.3)',
              'rgba(36, 36, 62, 0.7)',
              'rgba(48, 43, 99, 0.9)',
              'rgba(15, 12, 41, 1)'
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.backgroundOverlay}
          />
        </View>

        {/* Main Content */}
        <Animated.View 
          style={[
            styles.contentContainer,
            {
              opacity: fadeAnim,
              transform: [
                { translateY: slideAnim },
                { scale: scaleAnim }
              ]
            }
          ]}
        >
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <View style={styles.card}>
              {/* Movie Poster */}
              <View style={styles.posterContainer}>
                <Image 
                  style={styles.image} 
                  source={{ uri: `https://image.tmdb.org/t/p/original${route.params.img}` }} 
                />
                <LinearGradient
                  colors={['transparent', 'rgba(139, 92, 246, 0.3)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.posterGlow}
                />
              </View>

              {/* Movie Info */}
              <View style={styles.infoContainer}>
                <Text style={styles.title}>{route.params.titulo}</Text>

                {/* Rating Section */}
                <View style={styles.ratingSection}>
                  <LinearGradient
                    colors={['#FFD700', '#FFA500']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.ratingGradient}
                  >
                    <View style={styles.ratingContainer}>
                      <View style={styles.starsContainer}>
                        {renderStars(route.params.nota)}
                      </View>
                      <Text style={styles.ratingText}>
                        {route.params.nota.toFixed(1)}/10
                      </Text>
                    </View>
                  </LinearGradient>
                </View>

                {/* Description */}
                <View style={styles.descriptionContainer}>
                  <LinearGradient
                    colors={['#8B5CF6', '#00D4FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.descriptionTitleGradient}
                  >
                    <Text style={styles.descriptionTitle}>📖 Sinopse</Text>
                  </LinearGradient>
                  
                  <Text style={styles.description}>{route.params.descricao}</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingVertical: 40,
  },
  backgroundImageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.6,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 100,
  },
  cardGradient: {
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    elevation: 25,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
  },
  card: {
    borderRadius: 25,
    padding: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
  },
  posterContainer: {
    alignSelf: 'center',
    marginBottom: 25,
    position: 'relative',
  },
  image: {
    width: 200,
    height: 300,
    borderRadius: 20,
    resizeMode: 'cover',
  },
  posterGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
  },
  infoContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  ratingSection: {
    marginBottom: 25,
  },
  ratingGradient: {
    borderRadius: 20,
    padding: 15,
  },
  ratingContainer: {
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  star: {
    marginHorizontal: 2,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  descriptionContainer: {
    width: '100%',
  },
  descriptionTitleGradient: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    marginBottom: 15,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  description: {
    fontSize: 25,
    color: '#B8BCC8',
    lineHeight: 24,
    textAlign: 'justify',
    fontWeight: '400',
  },
});
