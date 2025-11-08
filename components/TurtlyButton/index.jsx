import { Pressable, StyleSheet, Text } from "react-native";

export default function TurtlyButton({ onPress, title, icon }) {
    return(
        <Pressable style={styles.button} onPress={onPress}>
            {icon}
            <Text style={styles.buttonText}>
                {title}
            </Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#8872ff',
        borderRadius: 32,
        padding: 8,
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'center'
    },

    buttonText: {
        textAlign: 'center',
        color: '#021123',
        fontSize: 18
    }
})