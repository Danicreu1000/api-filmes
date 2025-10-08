import React, { useEffect, useRef } from 'react';
import { Image, Text, View, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './style';

export default function BannerFilmes() {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;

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
        ]).start();
    }, []);

    return (
        <View style={styles.bannerContainer}>
            <Animated.View 
                style={[
                    styles.titleContainer,
                    {
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }]
                    }
                ]}
            >
                <LinearGradient
                    colors={['#FFD700', '#FF6B6B', '#8B5CF6']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.titleGradient}
                >
                    <Text style={styles.textBanner}>🎬 Em Cartaz</Text>
                </LinearGradient>
            </Animated.View>

            <Animated.View 
                style={[
                    styles.imageContainer,
                    {
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }]
                    }
                ]}
            >
                <Image 
                    style={styles.imageBanner} 
                    source={require('../../../assets/banner.webp')}
                />
                
                <LinearGradient
                    colors={[
                        'rgba(0, 0, 0, 0)',
                        'rgba(0, 0, 0, 0.3)',
                        'rgba(139, 92, 246, 0.4)',
                        'rgba(0, 212, 255, 0.3)'
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.bannerOverlay}
                />
                
                <View style={styles.bannerContent}>
                    <Text style={styles.bannerSubtitle}>Descubra os melhores filmes</Text>
                </View>
            </Animated.View>
        </View>
    );
}
