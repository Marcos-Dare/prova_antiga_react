import { createStackNavigator } from '@react-navigation/stack'
import { Profile } from '../screens/Profile'



const Stack = createStackNavigator({
    screens: {
        Tela1: Profile

    }
})

export function StackNavigation(){
    return (
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name="Tela 1" component={Profile}/>
        </Stack.Navigator>
    )
}