import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import EntradasScreen from './screens/EntradasScreen';
import SaidasScreen from './screens/SaidasScreen';
import ResumoScreen from './screens/ResumoScreen';
import MesesScreen from './screens/MesesScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Resumo" component={ResumoScreen} />
        <Tab.Screen name="Entradas" component={EntradasScreen} />
        <Tab.Screen name="Saídas" component={SaidasScreen} />
     {/*<Tab.Screen name="Meses" component={MesesScreen} />*/}
      </Tab.Navigator>
    </NavigationContainer>
  );
}
