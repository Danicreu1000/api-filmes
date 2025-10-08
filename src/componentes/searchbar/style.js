import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    searchContainer: {
        width: '100%',
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 20,
    },
    containerSearch: {
        borderRadius: 25,
        borderWidth: 2,
        overflow: 'hidden',
        elevation: 15,
        shadowColor: '#00D4FF',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
    },
    searchGradient: {
        borderRadius: 23,
    },
    searchContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
    },
    searchIcon: {
        marginRight: 15,
    },
    inputSearch: {
        flex: 1,
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    clearButton: {
        padding: 5,
        borderRadius: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    }
});

export default styles;
