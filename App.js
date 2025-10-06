import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import EntradasScreen from './screens/EntradasScreen';
import SaidasScreen from './screens/SaidasScreen';
import ResumoScreen from './screens/ResumoScreen';
// import MesesScreen from './screens/MesesScreen';

import { fontes } from './styles/globalStyles';
import { useColorScheme } from 'react-native';
import { ThemeProvider } from 'styled-components/native';
import { temaClaro, temaEscuro, navigationThemeClaro, navigationThemeEscuro } from './styles/globalStyles';



const Tab = createBottomTabNavigator();

export default function App() {
  const esquema = useColorScheme();
  //const esquema = useColorScheme(); //dont work as pretend for some reason i dont know 
  const tema = esquema === 'dark' ? temaEscuro : temaClaro;
  
  console.log('Tema detectado:', esquema);
  const navigationTheme = esquema === 'dark' ? navigationThemeEscuro : navigationThemeClaro;

  return (
    <ThemeProvider theme={tema}>
      <NavigationContainer >
        <Tab.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: tema.primaria,
            },
            headerTintColor: tema.texto,
            tabBarStyle: {
              backgroundColor: tema.fundo,
              borderTopColor: tema.primaria,
            },
            tabBarActiveTintColor: tema.primaria,
            tabBarInactiveTintColor: tema.inativo,
            tabBarLabelStyle: {
              fontSize: fontes.grande,
              fontWeight: 'bold',
            },
          }}
        >
          <Tab.Screen name="Resumo" component={ResumoScreen} />
          <Tab.Screen name="Entradas" component={EntradasScreen} />
          <Tab.Screen name="Saídas" component={SaidasScreen} />
          {/* <Tab.Screen name="Meses" component={MesesScreen} /> */}
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
