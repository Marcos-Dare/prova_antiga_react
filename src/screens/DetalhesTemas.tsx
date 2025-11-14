import {View, Text, StyleSheet, Image, ScrollView} from "react-native"
import { DrawerScreenProps } from "@react-navigation/drawer";
import { RootTabParamList } from "../navigation/DrawerNavigation";

type Props = DrawerScreenProps<RootTabParamList, "Detalhes">;

export function DetalhesTemas( {navigation}:Props){
    return(
        <View style={styles.container}>
            <ScrollView>
                <Text style={styles.titulo}>Lista de Temas</Text>
                <Image style={styles.image}source={require("../assets/imagem1.jpeg")}></Image>
            </ScrollView>
        </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#CFF3D9",
        alignItems:"center"
    },

    titulo:{
        color:"#2E8B57",
        fontSize:25, 
        fontWeight:"bold",
        padding:15
    },

    image:{
        width:350,
        height:250,
        borderRadius:12
    }
    
})