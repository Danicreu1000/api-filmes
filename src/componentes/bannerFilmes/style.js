import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    bannerContainer: {
        width: '100%',
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    titleContainer: {
        alignSelf: 'flex-start',
        marginBottom: 15,
    },
    titleGradient: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        elevation: 10,
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    textBanner: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: '900',
        letterSpacing: 1,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    imageContainer: {
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 20,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
    },
    imageBanner: {
        width: '100%',
        height: 220,
        borderRadius: 20,
    },
    bannerOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 20,
    },
    bannerContent: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
    },
    bannerSubtitle: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
        textShadowColor: 'rgba(0, 0, 0, 0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
        opacity: 0.9,
    }
});

export default styles;
