import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FullScreenVideo from '../pages/FullScreenVideo';
import Home from '../pages/Home';
import navigationTheme from '../themes/navigation';

const RootStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    Home: Home,
    FullScreenVideo: FullScreenVideo,
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return (
    <SafeAreaProvider>
      <Navigation theme={navigationTheme} />
    </SafeAreaProvider>
  );
}
