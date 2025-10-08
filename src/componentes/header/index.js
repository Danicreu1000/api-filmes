import React from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './style.js';

export default function Header() {
    const scaleValue = new Animated.Value(1);

    const handleMenuPress = () => {
        Animated.sequence([
            Animated.timing(scaleValue, {
                toValue: 0.9,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleValue, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
    };

    return (
        <LinearGradient
            colors={['rgba(139, 92, 246, 0.1)', 'rgba(0, 212, 255, 0.05)', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerGradient}
        >
            <View style={styles.viewHeader}>
                <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
                    <TouchableOpacity 
                        style={styles.menuButton}
                        onPress={handleMenuPress}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={['#8B5CF6', '#00D4FF']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.menuGradient}
                        >
                            <Feather name="menu" size={24} color="#FFFFFF" />
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>
                
                <LinearGradient
                    colors={['#FFD700', '#FFA500', '#FF6B6B']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.logoGradient}
                >
                    <Text style={styles.textHeader}>TELE Filmes</Text>
                </LinearGradient>

                <View style={styles.rightSpace} />
            </View>
        </LinearGradient>
    );
}
