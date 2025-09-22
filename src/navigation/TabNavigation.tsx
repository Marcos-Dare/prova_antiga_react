import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { TabScreen1} from '../screens/TabScreen1'
import { TabScreen2} from '../screens/TabScreen2'

export type RootTabParamList = {
  Tela_1: undefined;
  Tela_2: { produtos: { id: number; nome: string; preco: number }[] };
};


const Tab = createBottomTabNavigator<RootTabParamList>();

export function BottomTabNavigation(){
    return (
        <Tab.Navigator screenOptions={{headerShown:false}}>
            <Tab.Screen name="Tela_1" component={TabScreen1}/>
            <Tab.Screen name="Tela_2" component={TabScreen2}/>
        </Tab.Navigator>
    )
}