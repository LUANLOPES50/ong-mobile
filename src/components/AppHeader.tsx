import { Image, Pressable, View } from "react-native";
import { Menu } from "lucide-react-native";
import { useNavigation, DrawerActions } from "@react-navigation/native";

export function AppHeader() {
  const navigation = useNavigation();

  return (
    <View className="w-full bg-white border-b border-gray-200">
      <View className="flex-row items-center justify-between px-4 py-3">
        <Pressable
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
          className="p-2"
          hitSlop={10}
        >
          <Menu size={24} color="#4b5563" />
        </Pressable>

        <View className="flex-1 h-16 bg-gray-100 rounded items-center justify-center mx-4">
          <Image
            source={{
              uri: "https://via.placeholder.com/200x60/4A90E2/FFFFFF?text=Logo+da+ONG",
            }}
            resizeMode="contain"
            style={{ width: 200, height: 60 }}
          />
        </View>

        <View className="w-10" />
      </View>
    </View>
  );
}
