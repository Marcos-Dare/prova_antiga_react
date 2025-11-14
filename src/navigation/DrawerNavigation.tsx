import { createDrawerNavigator } from '@react-navigation/drawer'
import { ListaTemas} from '../screens/ListaTemas'
import { DetalhesTemas } from '../screens/DetalhesTemas'



export type RootTabParamList = {
  Temas: undefined;
  Detalhes: { produtos: { id: number; nome: string; preco: number }[] };
};


const Drawer = createDrawerNavigator<RootTabParamList>();

export function DrawerNavigation(){
    return (
        <Drawer.Navigator  screenOptions={{
            headerStyle: {backgroundColor:"#3CB371"},
            headerTintColor:"#FFFFFF",
            drawerStyle: {
                backgroundColor: "#2E8B57"
            },
            drawerActiveTintColor: "#FFFFFF",
            drawerInactiveTintColor: "#FFFFFF",
            title:"Lista de Temas"}}>
            <Drawer.Screen name="Temas" component={ListaTemas} options={{ drawerLabel:"Lista de Temas"}}/>
            <Drawer.Screen name='Detalhes' component={DetalhesTemas} options={{drawerLabel:"Tema Selecionado"}}/>
        </Drawer.Navigator>
    )
}