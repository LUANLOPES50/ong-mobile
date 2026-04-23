import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { LoginDoadorScreen } from "@/screens/LoginDoadorScreen";
import { LoginAdminScreen } from "@/screens/LoginAdminScreen";
import { DoacaoDinheiroScreen } from "@/screens/DoacaoDinheiroScreen";
import { DoacaoRemediosScreen } from "@/screens/DoacaoRemediosScreen";
import { DoacaoInstrumentosScreen } from "@/screens/DoacaoInstrumentosScreen";
import { DoadorNavigator } from "@/navigation/DoadorNavigator";
import { AdminNavigator } from "@/navigation/AdminNavigator";
import type { RootStackParamList } from "@/navigation/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="LoginDoador"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="LoginDoador" component={LoginDoadorScreen} />
      <Stack.Screen name="LoginAdmin" component={LoginAdminScreen} />
      <Stack.Screen name="DoadorArea" component={DoadorNavigator} />
      <Stack.Screen name="AdminArea" component={AdminNavigator} />
      <Stack.Screen name="DoacaoDinheiro" component={DoacaoDinheiroScreen} />
      <Stack.Screen name="DoacaoRemedios" component={DoacaoRemediosScreen} />
      <Stack.Screen
        name="DoacaoInstrumentos"
        component={DoacaoInstrumentosScreen}
      />
    </Stack.Navigator>
  );
}
