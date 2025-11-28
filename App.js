import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { en, fr } from "./localizations"
import { useState } from 'react'
import * as Localization from 'expo-localization'
import i18n from "./i18n"
import AppNavigator from './navigation/AppNavigator.js';
import { useFonts } from 'expo-font';
import { TailwindProvider } from "tailwindcss-react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';

import store from './store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react'
import { persistStore } from 'redux-persist';

export default function App() {

  let persistor = persistStore(store);

  //translations
  let [locale, setLocale] = useState("fr"); //Localization.locale
  i18n.fallbacks = true;
  i18n.translations = { en, fr };
  i18n.locale = locale;

  //fonts

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <PersistGate persistor={persistor}>
            <TailwindProvider>
              <View style={styles.container}>
                {/* <Text className="text-red-500">{i18n.t('login')}</Text> */}
                <AppNavigator />
                <StatusBar style="auto" />
              </View>
            </TailwindProvider>
        </PersistGate>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
});
