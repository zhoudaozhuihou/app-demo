import React from 'react';
import {StatusBar, View} from 'react-native';
import {Provider as PaperProvider, MD3DarkTheme} from 'react-native-paper';
import AppNavigator from './src/navigation/AppNavigator';
import tw from './src/theme/tw';

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#4DE2C6',
    background: '#070B12',
    surface: 'rgba(255,255,255,0.05)',
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level2: 'rgba(255,255,255,0.06)'
    }
  }
};

const App = () => {
  return (
    <PaperProvider theme={theme}>
      <StatusBar barStyle="light-content" backgroundColor="#070B12" />
      <View style={tw`flex-1 bg-[#070B12]`}>
        <AppNavigator />
      </View>
    </PaperProvider>
  );
};

export default App;
