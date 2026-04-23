import { Pressable, Text, View } from "react-native";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import { LogOut } from "lucide-react-native";
import { CommonActions } from "@react-navigation/native";

interface DrawerContentProps extends DrawerContentComponentProps {
  items: Array<{
    name: string;
    label: string;
    icon: React.ReactNode;
  }>;
  activeColorClass: string;
  activeTextClass: string;
  logoutTarget: "LoginDoador" | "LoginAdmin";
}

export function DrawerContent({
  navigation,
  state,
  items,
  activeColorClass,
  activeTextClass,
  logoutTarget,
}: DrawerContentProps) {
  const activeRoute = state.routes[state.index]?.name;

  const handleLogout = () => {
    navigation.getParent()?.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: logoutTarget }],
      }),
    );
  };

  return (
    <View className="flex-1 bg-white">
      <DrawerContentScrollView contentContainerStyle={{ paddingTop: 0 }}>
        <View className="p-4">
          {items.map((item) => {
            const isActive = activeRoute === item.name;
            return (
              <Pressable
                key={item.name}
                onPress={() => navigation.navigate(item.name)}
                className={`flex-row items-center gap-3 px-4 py-3 rounded-lg mb-2 ${
                  isActive ? activeColorClass : ""
                }`}
              >
                {item.icon}
                <Text
                  className={
                    isActive ? activeTextClass : "text-gray-700"
                  }
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </DrawerContentScrollView>
      <View className="p-4 border-t border-gray-200">
        <Pressable
          onPress={handleLogout}
          className="flex-row items-center gap-3 px-4 py-3 rounded-lg"
        >
          <LogOut size={20} color="#dc2626" />
          <Text className="text-red-600">Sair</Text>
        </Pressable>
      </View>
    </View>
  );
}
