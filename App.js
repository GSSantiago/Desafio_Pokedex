import { useContext } from 'react'

import { useFonts as useOverpass, Overpass_400Regular, Overpass_600SemiBold } from '@expo-google-fonts/overpass';
import { useFonts as useOpenSans, OpenSans_400Regular, OpenSans_600SemiBold
 } from '@expo-google-fonts/open-sans';

import PokemonList from './src/screens/PokemonList';
import PokemonDetails from './src/screens/PokemonDetails'
import { NavigationBar } from './src/components'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import ThemeProvider from './src/providers/ThemeProvider'

import { SafeAreaProvider  } from 'react-native-safe-area-context';

import { Provider as PaperProvider} from 'react-native-paper';

import { ThemeContext } from './src/providers/ThemeProvider';

const Stack = createStackNavigator();

function Main() {
  const { theme } = useContext(ThemeContext);

  useOverpass({ Overpass_400Regular, Overpass_600SemiBold });
  useOpenSans({ OpenSans_400Regular, OpenSans_600SemiBold });

  return (
    <PaperProvider theme={theme}>
     <NavigationContainer theme={theme}>
          <Stack.Navigator
            initialRouteName="Lista"
            screenOptions={{
            header: (props) => <NavigationBar {...props} />}}
          >
          <Stack.Screen name="Lista" component={PokemonList} />
          <Stack.Screen name="Detalhes" component={PokemonDetails} />
        </Stack.Navigator>
     </NavigationContainer>
     </PaperProvider>
  )
}

export default function App() {
  return (
    <SafeAreaProvider>
    <ThemeProvider>
       <Main/>
    </ThemeProvider>
    </SafeAreaProvider>
  );
}
