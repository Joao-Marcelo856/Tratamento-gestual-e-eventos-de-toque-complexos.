import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Slot } from 'expo-router';
export default function Layout() {
  return (
    // Sem este componente, nenhum gesto do app funcionará
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Slot />
    </GestureHandlerRootView>
  );
}