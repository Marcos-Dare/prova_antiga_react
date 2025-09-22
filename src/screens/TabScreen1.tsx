import {View, Text, TouchableOpacity, StyleSheet} from "react-native"
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { RootTabParamList } from "../navigation/TabNavigation";

// mock.js
export const mockProdutos = [
  { id: 1, nome: "Camiseta", preco: 59.9 },
  { id: 2, nome: "Calça Jeans", preco: 120.0 },
  { id: 3, nome: "Tênis", preco: 250.0 },
  { id: 4, nome: "Boné", preco: 39.9 },
];

type Props = BottomTabScreenProps<RootTabParamList, "Tela_1">;

export function TabScreen1( {navigation}:Props){
    return(
        <View>
            <TouchableOpacity onPress={()=>navigation.navigate("Tela_2", {produtos: mockProdutos})}>
                <View style={styles.container}>
                    <Text>Enviar</Text>
                </View> 
            </TouchableOpacity>
        </View>
    )
}



const styles = StyleSheet.create({
    container:{
        width:50,
        height:50,
        backgroundColor:"#f9f9f9"
    }
})