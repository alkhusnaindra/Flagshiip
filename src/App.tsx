import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from './screens/Splash/SplashScreen';
import OnboardingScreen from './screens/onboarding/OnboardingScreen';
import { RootStackParamList } from './types/navigation';
import LoginScreen from './screens/auth/LoginScreen';
import RegisterScreen from './screens/auth/RegisterScreen';
import HomeScreen from './screens/HomeScreen/HomeScreen';
import ProfileScreen from './screens/Profile/ProfileScreen';
import WalletScreen from './screens/wallet/WalletScreen';
import NFTDetailScreen from './screens/wallet/NFTDetailScreen';
import ChatbotScreen from './screens/chatbot/ChatbotScreen';
import NotificationScreen from './screens/notification/NotificationScreen';
import QrScanScreen from './screens/QRCode/QrScanScreen';
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'https://ef3cbe55a8723d1254738a4e40d7eee5@o4509978386563072.ingest.de.sentry.io/4510086178144336',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [
    Sentry.mobileReplayIntegration(),
    Sentry.feedbackIntegration(),
  ],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

const Stack = createStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
          <Stack.Screen name="HomeScreen" component={HomeScreen} />
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          <Stack.Screen name="WalletScreen" component={WalletScreen} />
          <Stack.Screen name="NFTDetailScreen" component={NFTDetailScreen} />
          <Stack.Screen name="ChatbotScreen" component={ChatbotScreen} />
          <Stack.Screen
            name="NotificationScreen"
            component={NotificationScreen}
          />
          <Stack.Screen name="QrScanScreen" component={QrScanScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default Sentry.wrap(App);
