import { createDrawerNavigator } from '@react-navigation/drawer'
import { TabScreen1} from '../screens/TabScreen1'
import { TabScreen2} from '../screens/TabScreen2'
import {BottomTabNavigation} from "./TabNavigation"
import {StackNavigation} from "./StackNavigation"


export type RootTabParamList = {
  Tela_1: undefined;
  Tela_2: { produtos: { id: number; nome: string; preco: number }[] };
  Profile:undefined
};


const Drawer = createDrawerNavigator<RootTabParamList>();

export function DrawerNavigation(){
    return (
        <Drawer.Navigator screenOptions={{title:""}}>
            <Drawer.Screen name="Tela_1" component={BottomTabNavigation} options={{ drawerLabel:"inicio"}}/>
            <Drawer.Screen name='Tela_2' component={TabScreen2} options={{drawerLabel:"Tela 2"}}/>
            <Drawer.Screen name='Profile' component={StackNavigation} options={{drawerLabel:"Profile"}}/>
        </Drawer.Navigator>
    )
}