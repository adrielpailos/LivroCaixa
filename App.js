import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import EntradasScreen from './screens/EntradasScreen';
import SaidasScreen from './screens/SaidasScreen';
import ResumoScreen from './screens/ResumoScreen';
// import MesesScreen from './screens/MesesScreen';

import { fontes } from './styles/globalStyles';
import { TouchableOpacity, useColorScheme, Text } from 'react-native';
import { ThemeProvider } from 'styled-components/native';
import { temaClaro, temaEscuro, navigationThemeClaro, navigationThemeEscuro } from './styles/globalStyles';



const Tab = createBottomTabNavigator();

export default function App() {
  const [modoEscuro, setModoEscuro] = useState(false);
  const esquema = modoEscuro ? 'dark' : 'light';
  //const esquema = useColorScheme(); //dont work as pretend for some reason i dont know 
  const tema = esquema === 'dark' ? temaEscuro : temaClaro;
  
  console.log('Tema detectado:', esquema);

  return (
    <ThemeProvider theme={tema}>
      <NavigationContainer >
        <Tab.Navigator
          screenOptions={{
            tabBarShowLabel: false,
            headerStyle: {
              backgroundColor: tema.primaria,
              height: 100,
            },
            headerTintColor: tema.texto,
            tabBarStyle: {
              height: 70,
              paddingBottom: 10,
              paddingTop: 0,
              

              backgroundColor: tema.fundo,
              borderTopColor: tema.primaria,
            },
            tabBarIconStyle: {
              marginTop: 10,
              
            },
            tabBarActiveTintColor: tema.primaria,
            tabBarInactiveTintColor: tema.inativo,
            tabBarLabelStyle: {
              fontSize: fontes.grande,
              fontWeight: 'bold',
            },
            headerRight: () => (
              <TouchableOpacity onPress={() => setModoEscuro(!modoEscuro)} style={{ marginRight: 16 }}>
                <Text>
                  {modoEscuro ? '☀️ Claro' : '🌙 Escuro'}
                </Text>
              </TouchableOpacity>
            )
          }}
        >
          <Tab.Screen name="Resumo" 
            component={ResumoScreen}
            options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" color={color} size={size} />
            )
           }}
          />
          <Tab.Screen name="Entradas"
            component={EntradasScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="arrow-up-circle" color={color} size={size} />
              )
            }}
          />
          <Tab.Screen name="Saídas"
            component={SaidasScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="arrow-down-circle" color={color} size={size} />
              )
            }} 
          />
          {/* <Tab.Screen name="Meses" component={MesesScreen} /> */}
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
