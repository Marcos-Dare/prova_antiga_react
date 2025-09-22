import { View, Text, FlatList, StyleSheet } from "react-native";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { RootTabParamList } from "../navigation/TabNavigation";


type Props = BottomTabScreenProps<RootTabParamList, "Tela_2">;

export function TabScreen2({route}:Props){

    const {produtos} = route.params;

    return (
    <View style={styles.container}>
      <Text style={styles.title}>Produtos recebidos:</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>Nenhum produto disponível</Text>}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 12, fontWeight: "bold" },
  card: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  nome: { fontSize: 16, color: "white", fontWeight: "bold" },
  preco: { fontSize: 14, color: "#ddd" },
});