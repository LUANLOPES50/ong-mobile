import { createDrawerNavigator } from "@react-navigation/drawer";
import { Calendar, DollarSign, Mail } from "lucide-react-native";

import { DoacoesAdminScreen } from "@/screens/DoacoesAdminScreen";
import { MensagensAdminScreen } from "@/screens/MensagensAdminScreen";
import { EscalaFuncionariosScreen } from "@/screens/EscalaFuncionariosScreen";
import { AppHeader } from "@/components/AppHeader";
import { DrawerContent } from "@/components/DrawerContent";
import type { AdminDrawerParamList } from "@/navigation/types";

const Drawer = createDrawerNavigator<AdminDrawerParamList>();

export function AdminNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="DoacoesAdmin"
      screenOptions={{
        header: () => <AppHeader />,
        drawerStyle: { width: 256 },
      }}
      drawerContent={(props) => {
        const active = props.state.routes[props.state.index]?.name;
        return (
          <DrawerContent
            {...props}
            items={[
              {
                name: "DoacoesAdmin",
                label: "Doações",
                icon: (
                  <DollarSign
                    size={20}
                    color={active === "DoacoesAdmin" ? "#111827" : "#374151"}
                  />
                ),
              },
              {
                name: "MensagensAdmin",
                label: "Mensagens",
                icon: (
                  <Mail
                    size={20}
                    color={active === "MensagensAdmin" ? "#111827" : "#374151"}
                  />
                ),
              },
              {
                name: "EscalaFuncionarios",
                label: "Escala de Funcionários",
                icon: (
                  <Calendar
                    size={20}
                    color={
                      active === "EscalaFuncionarios" ? "#111827" : "#374151"
                    }
                  />
                ),
              },
            ]}
            activeColorClass="bg-gray-100"
            activeTextClass="text-gray-900"
            logoutTarget="LoginAdmin"
          />
        );
      }}
    >
      <Drawer.Screen name="DoacoesAdmin" component={DoacoesAdminScreen} />
      <Drawer.Screen name="MensagensAdmin" component={MensagensAdminScreen} />
      <Drawer.Screen
        name="EscalaFuncionarios"
        component={EscalaFuncionariosScreen}
      />
    </Drawer.Navigator>
  );
}
