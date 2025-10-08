import React, { useRef } from 'react';
import { TouchableOpacity, Text, Image, View, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import styles from './style.js';
import { useNavigation } from '@react-navigation/native';

export default function CardMovies({ titulo, img, nota, descricao }) {
    const navigation = useNavigation();
    const scaleValue = useRef(new Animated.Value(1)).current;
    const glowValue = useRef(new Animated.Value(0)).current;

    const handlePressIn = () => {
        Animated.parallel([
            Animated.timing(scaleValue, {
                toValue: 0.95,
                duration: 150,
                useNativeDriver: true,
            }),
            Animated.timing(glowValue, {
                toValue: 1,
                duration: 150,
                useNativeDriver: false,
            }),
        ]).start();
    };

    const handlePressOut = () => {
        Animated.parallel([
            Animated.timing(scaleValue, {
                toValue: 1,
                duration: 150,
                useNativeDriver: true,
            }),
            Animated.timing(glowValue, {
                toValue: 0,
                duration: 150,
                useNativeDriver: false,
            }),
        ]).start();
    };

    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating / 2);
        const hasHalfStar = (rating / 2) % 1 !== 0;
        
        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <Feather key={i} name="star" size={12} color="#FFD700" style={styles.star} />
            );
        }
        
        if (hasHalfStar) {
            stars.push(
                <Feather key="half" name="star" size={12} color="#FFD700" style={[styles.star, { opacity: 0.5 }]} />
            );
        }
        
        const emptyStars = 5 - Math.ceil(rating / 2);
        for (let i = 0; i < emptyStars; i++) {
            stars.push(
                <Feather key={`empty-${i}`} name="star" size={12} color="#666" style={styles.star} />
            );
        }
        
        return stars;
    };

    const animatedGlow = glowValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['rgba(0, 212, 255, 0)', 'rgba(0, 212, 255, 0.4)'],
    });

    return (
        <Animated.View 
            style={[
                styles.cardWrapper,
                {
                    transform: [{ scale: scaleValue }],
                    shadowColor: animatedGlow,
                }
            ]}
        >
            <TouchableOpacity 
                style={styles.containerJogos}
                onPress={() => navigation.navigate('Detalhes', { titulo, nota, img, descricao })}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={1}
            >
                <LinearGradient
                    colors={['rgba(139, 92, 246, 0.1)', 'rgba(0, 212, 255, 0.1)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.cardGradient}
                >
                    <View style={styles.imageContainer}>
                        <Image 
                            style={styles.images} 
                            source={{ uri: `https://image.tmdb.org/t/p/original${img}` }} 
                        />
                        <LinearGradient
                            colors={['transparent', 'rgba(0, 0, 0, 0.8)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0, y: 1 }}
                            style={styles.imageOverlay}
                        />
                    </View>
                    
                    <View style={styles.cardContent}>
                        <Text style={styles.titulo} numberOfLines={2}>{titulo}</Text>
                        
                        <View style={styles.ratingContainer}>
                            <View style={styles.starsContainer}>
                                {renderStars(nota)}
                            </View>
                            <Text style={styles.textNota}>{nota.toFixed(1)}</Text>
                        </View>
                    </View>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );
}
