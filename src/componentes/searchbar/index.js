import React, { useState } from "react";
import { TextInput, View, TouchableOpacity, Animated } from "react-native";
import { FontAwesome, Feather } from '@expo/vector-icons'; 
import { LinearGradient } from 'expo-linear-gradient';
import styles from './style';

export default function Search() {
    const [isFocused, setIsFocused] = useState(false);
    const [searchText, setSearchText] = useState('');
    const animatedValue = new Animated.Value(0);

    const handleFocus = () => {
        setIsFocused(true);
        Animated.timing(animatedValue, {
            toValue: 1,
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        setIsFocused(false);
        Animated.timing(animatedValue, {
            toValue: 0,
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    const animatedBorderColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['rgba(255, 255, 255, 0.2)', 'rgba(0, 212, 255, 0.8)'],
    });

    return (
        <View style={styles.searchContainer}>
            <Animated.View 
                style={[
                    styles.containerSearch,
                    { borderColor: animatedBorderColor }
                ]}
            >
                <LinearGradient
                    colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.searchGradient}
                >
                    <View style={styles.searchContent}>
                        <Feather 
                            name="search" 
                            size={20} 
                            color={isFocused ? "#00D4FF" : "#B8BCC8"} 
                            style={styles.searchIcon}
                        />
                        
                        <TextInput 
                            style={styles.inputSearch} 
                            placeholder="Buscar filmes incríveis..."
                            placeholderTextColor="#B8BCC8"
                            value={searchText}
                            onChangeText={setSearchText}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                        />
                        
                        {searchText.length > 0 && (
                            <TouchableOpacity 
                                onPress={() => setSearchText('')}
                                style={styles.clearButton}
                            >
                                <Feather name="x" size={18} color="#B8BCC8" />
                            </TouchableOpacity>
                        )}
                    </View>
                </LinearGradient>
            </Animated.View>
        </View>
    );
}
