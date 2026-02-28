
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import Home from './pages/Home'
import Attractions from './pages/Attractions'
import Cafes from './pages/Cafes'
import Festivals from './pages/Festivals'
import Restaurants from './pages/Restaurants'
import Temples from './pages/Temples'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

const Stack = createNativeStackNavigator()

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Attractions" component={Attractions} />
        <Stack.Screen name="Cafes" component={Cafes} />
        <Stack.Screen name="Festivals" component={Festivals} />
        <Stack.Screen name="Restaurants" component={Restaurants} />
        <Stack.Screen name="Temples" component={Temples} />
        <Stack.Screen name="Admin" component={Admin} />
        <Stack.Screen name="NotFound" component={NotFound} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
