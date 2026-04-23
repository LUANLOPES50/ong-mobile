import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";

import type { DoadorDrawerParamList } from "@/navigation/types";

const fotosOng = [
  {
    id: 1,
    url: "https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Foto+1",
  },
  {
    id: 2,
    url: "https://via.placeholder.com/400x300/E94E77/FFFFFF?text=Foto+2",
  },
  {
    id: 3,
    url: "https://via.placeholder.com/400x300/50C878/FFFFFF?text=Foto+3",
  },
  {
    id: 4,
    url: "https://via.placeholder.com/400x300/FFB347/FFFFFF?text=Foto+4",
  },
];

export function SobreNosScreen() {
  const navigation =
    useNavigation<DrawerNavigationProp<DoadorDrawerParamList>>();

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-12">
        <Text className="text-4xl text-gray-900 mb-4">Sobre Nós</Text>
        <View className="w-20 h-1 bg-blue-600 mb-8" />

        <Text className="text-gray-700 leading-6 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
          ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </Text>

        <Text className="text-gray-700 leading-6 mb-6">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
          non proident, sunt in culpa qui officia deserunt mollit anim id est
          laborum.
        </Text>

        <Text className="text-2xl text-gray-900 mt-4 mb-4">Nossa História</Text>
        <Text className="text-gray-700 leading-6 mb-6">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo.
        </Text>
        <Text className="text-gray-700 leading-6 mb-6">
          Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
          fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem
          sequi nesciunt.
        </Text>

        <Text className="text-2xl text-gray-900 mt-4 mb-4">Nossa Missão</Text>
        <Text className="text-gray-700 leading-6 mb-6">
          At vero eos et accusamus et iusto odio dignissimos ducimus qui
          blanditiis praesentium voluptatum deleniti atque corrupti quos
          dolores et quas molestias excepturi sint occaecati cupiditate non
          provident, similique sunt in culpa qui officia deserunt mollitia
          animi.
        </Text>
        <Text className="text-gray-700 leading-6 mb-6">
          Et harum quidem rerum facilis est et expedita distinctio. Nam libero
          tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo
          minus id quod maxime placeat facere possimus.
        </Text>

        <View className="mt-8 items-center">
          <Pressable
            onPress={() => navigation.navigate("FacaSuaDoacao")}
            className="bg-blue-600 active:bg-blue-700 px-8 py-4 rounded-lg"
          >
            <Text className="text-white text-lg">Doe já!</Text>
          </Pressable>
        </View>
      </View>

      <View className="px-6 py-12 bg-gray-50">
        <Text className="text-3xl text-gray-900 mb-8 text-center">
          Nossa Galeria
        </Text>
        <View className="flex-row flex-wrap -mx-2">
          {fotosOng.map((foto) => (
            <View key={foto.id} className="w-1/2 px-2 mb-4">
              <View className="aspect-video overflow-hidden rounded-lg">
                <Image
                  source={{ uri: foto.url }}
                  resizeMode="cover"
                  style={{ width: "100%", height: "100%" }}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
