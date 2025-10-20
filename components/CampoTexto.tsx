import React from "react";
import {TextInput, StyleSheet} from "react-native"

// Define os tipos das props que o componente aceita
type Props = {
    placeholder: string    
    valor: string    // Valor atual do campo (estado controlado)
    aoDigitar: (texto: string) => void // Função chamada quando o usuário digita
    seguro?: boolean  // Indica se o campo deve ocultar o texto (para senhas)
}
// Componente funcional CampoTexto
export default function CampoTexto({ placeholder, valor, aoDigitar, seguro}: Props){
    return(
        <TextInput
        style={styles.input}  
        placeholder={placeholder}
        value={valor}   // Valor que aparece no campo  (controlado pelos estados utilizados)
        onChangeText={aoDigitar} // Possível função chamada ao digitar quando buscar os filmes
        secureTextEntry={seguro} // Oculta o texto se for senha

        />
    )
}
const styles = StyleSheet.create({
    input: {
        width: "80%",
        backgroundColor: "#fff",
        borderColor: "#2563EB",
        borderWidth:1.5, 
        borderRadius: 10,
        padding: 10,
        marginVertical: 8
    }
})