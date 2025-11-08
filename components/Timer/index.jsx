import { StyleSheet, Text } from "react-native";

export default function Timer({ totalseconds }) {

    const date = new Date(totalseconds * 1000)
    const options = { minute: '2-digit', second: '2-digit' }

    return(
        <Text style={styles.timer}>
            {date.toLocaleTimeString('pt-BR', options)}
        </Text>
    )
}

const styles = StyleSheet.create({
    timer: {
        fontSize: 54,
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    },
})