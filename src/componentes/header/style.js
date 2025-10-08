import { StyleSheet } from "react-native";

const estilo = StyleSheet.create({
    headerGradient: {
        width: '100%',
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    viewHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: '100%',
    },
    menuButton: {
        borderRadius: 15,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    menuGradient: {
        padding: 12,
        borderRadius: 15,
    },
    logoGradient: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 25,
        elevation: 10,
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    textHeader: {
        fontSize: 28,
        color: "#FFFFFF",
        fontWeight: "900",
        textAlign: 'center',
        letterSpacing: 2,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
    rightSpace: {
        width: 48, // Para balancear o layout
    }
});

export default estilo;
