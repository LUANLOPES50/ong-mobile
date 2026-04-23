import { createDrawerNavigator } from "@react-navigation/drawer";
import { Heart, Home, Mail } from "lucide-react-native";
import { View } from "react-native";

import { SobreNosScreen } from "@/screens/SobreNosScreen";
import { FacaSuaDoacaoScreen } from "@/screens/FacaSuaDoacaoScreen";
import { ContatoScreen } from "@/screens/ContatoScreen";
import { AppHeader } from "@/components/AppHeader";
import { DrawerContent } from "@/components/DrawerContent";
import type { DoadorDrawerParamList } from "@/navigation/types";

const Drawer = createDrawerNavigator<DoadorDrawerParamList>();

export function DoadorNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="SobreNos"
      screenOptions={{
        header: () => <AppHeader />,
        drawerStyle: { width: 256 },
      }}
      drawerContent={(props) => (
        <DrawerContent
          {...props}
          items={[
            {
              name: "SobreNos",
              label: "Início",
              icon: (
                <Home
                  size={20}
                  color={
                    props.state.routes[props.state.index]?.name === "SobreNos"
                      ? "#2563eb"
                      : "#374151"
                  }
                />
              ),
            },
            {
              name: "FacaSuaDoacao",
              label: "Faça sua doação",
              icon: (
                <Heart
                  size={20}
                  color={
                    props.state.routes[props.state.index]?.name ===
                    "FacaSuaDoacao"
                      ? "#2563eb"
                      : "#374151"
                  }
                />
              ),
            },
            {
              name: "Contato",
              label: "Contato",
              icon: (
                <Mail
                  size={20}
                  color={
                    props.state.routes[props.state.index]?.name === "Contato"
                      ? "#2563eb"
                      : "#374151"
                  }
                />
              ),
            },
          ]}
          activeColorClass="bg-blue-50"
          activeTextClass="text-blue-600"
          logoutTarget="LoginDoador"
        />
      )}
    >
      <Drawer.Screen name="SobreNos" component={SobreNosScreen} />
      <Drawer.Screen name="FacaSuaDoacao" component={FacaSuaDoacaoScreen} />
      <Drawer.Screen name="Contato" component={ContatoScreen} />
    </Drawer.Navigator>
  );
}
