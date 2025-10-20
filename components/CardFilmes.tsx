import React from "react";
import {View, Text, Image, StyleSheet} from "react-native"

type Props = {
    titulo: string
    imagem: string
    data: string
}

export default function CardFilmes({titulo, imagem, data }: Props){
    return(
        <View style={styles.card}>
            {/*Exibe o pôster do filme */}
            <Image source={{ uri: imagem}} style={styles.imagem} />
            {/** Exibe o nome do filme  */}
            <Text style={styles.titulo}> {titulo}</Text>
            {/** Exibe a data de lançamento  */}
            <Text style={styles.data}>{data}</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    
})