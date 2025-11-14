import {View, Text, TouchableOpacity, StyleSheet, Image, ScrollView} from "react-native"
import { DrawerScreenProps } from "@react-navigation/drawer";
import { RootTabParamList } from "../navigation/DrawerNavigation";


export const mockimagens = [
  { id: 1, description: "", detais: "", image:"",  progres:""},
  { id: 1, description: "", detais: "", image:"",  progres:""},
  { id: 1, description: "", detais: "", image:"",  progres:""},
  { id: 1, description: "", detais: "", image:"",  progres:""},
];

type Props = DrawerScreenProps<RootTabParamList, "Detalhes">;

export function ListaTemas( {navigation}:Props){
    return(
        <View style={styles.container}>
            <ScrollView>
                <Text style={styles.titulo}>Lista de Temas</Text>
                <TouchableOpacity onPress={()=>navigation.navigate("Detalhes")}>
                    <View style={styles.caixa}>
                        <Image style={styles.imagem} source={require("../assets/imagem1.jpeg")}></Image>
                        <Text style={styles.titulo_caixa}>Tema Natureza</Text>
                        <Text style={styles.texto_caixa}>Expore conteúdos relacionados á natureza e meio ambiente.</Text>
                        <View style={styles.botao_caixa}>
                            <Text style={{color:"#FFFFFF"}}>Selecionar</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>navigation.navigate("Detalhes")}>
                    <View style={styles.caixa}>
                        <Image style={styles.imagem} source={require("../assets/imagem2.jpeg")}></Image>
                        <Text style={styles.titulo_caixa}>Tema Natureza</Text>
                        <Text style={styles.texto_caixa}>Inovações,gadgets e tendências do mundo tech.</Text>
                        <View style={styles.botao_caixa}>
                            <Text style={{color:"#FFFFFF"}}>Selecionar</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>navigation.navigate("Detalhes")}>
                    <View style={styles.caixa}>
                        <Image style={styles.imagem} source={require("../assets/imagem3.jpeg")}></Image>
                        <Text style={styles.titulo_caixa}>Tema Natureza</Text>
                        <Text style={styles.texto_caixa}>Arte, música e tradições globais</Text>
                        <View style={styles.botao_caixa}>
                            <Text style={{color:"#FFFFFF"}}>Selecionar</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                </ScrollView>
            </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#E5F8EC"
    },
    container1:{
        flex:1,
        width:50,
        height:50,
        backgroundColor:"#006755"
    },

    caixa:{
        width:320,
        height:290,
        backgroundColor: "#CFF3D9",
        marginLeft:35,
        borderRadius:12,
        padding: 10,
        marginBottom:15
    },

    titulo:{
        color:"#2E8B57",
        fontSize:25, 
        fontWeight:"bold",
        padding:15
    },

    imagem:{
        width:300,
        height:120,
        borderRadius:10
    },

    titulo_caixa:{
        marginTop:10,
        marginBottom:10,
        fontSize:15,
        fontWeight:"bold",
        color:"#008080"
    },

    texto_caixa:{
        color:"#008080",
    },

    botao_caixa:{
        justifyContent:"center",
        alignItems:"center",
        marginTop:15,
        width:110,
        height:45,
        borderRadius:10,
        backgroundColor:"#008080"
    }
})