import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { View } from 'react-native';
import ContribuicaoScreen from './ContribuicaoScreen';
import RelatorioScreen from './RelatorioScreen';
import SobreScreen from './SobreScreen';
import LogoElohim from './LogoElohim';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Contribuição"
        screenOptions={{
          drawerStyle: {
            width: '40%',
          },
        }}
        drawerContent={props => (
          <DrawerContentScrollView {...props}>
            <View style={{ alignItems: 'center', marginVertical: 18 }}>
              <LogoElohim />
            </View>
            <DrawerItemList {...props} />
          </DrawerContentScrollView>
        )}
      >
        <Drawer.Screen name="Contribuição" component={ContribuicaoScreen} />
        <Drawer.Screen name="Relatório" component={RelatorioScreen} />
        <Drawer.Screen name="Sobre" component={SobreScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
