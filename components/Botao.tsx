import React from "react";
import {Pressable, Text, StyleSheet} from "react-native"

// Define os tipos  das props
type Props = {
    texto: string
    onPress?: () => void // Função opcional chamada ao clicar
}

// Componente funcional
export default function Botao({ texto, onPress}: Props){
    return(
        // Pressable cria um botão "pressionável" com efeito visual nativo
        <Pressable style={styles.botao} onPress={onPress}>
            {/** Texto que será exibido dentro do botão */}
            <Text style={styles.texto}>{texto}</Text>
        </Pressable>
    )
}
const styles = StyleSheet.create({
    botao:{
        backgroundColor: "#2563EB",
        paddingVertical: 12,   // Espaço interno vertical
        paddingHorizontal: 30, // Espaço interno horizontal
        borderRadius: 10,     // Bordas arredondadas
        marginVertical: 8
    },
    texto: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16
    }
})