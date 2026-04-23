import { Pressable, ScrollView, Text, View } from "react-native";
import { Banknote, Music, Pill } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/types";

export function FacaSuaDoacaoScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-6 py-12">
        <Text className="text-4xl text-gray-900 mb-4">Faça sua doação</Text>
        <View className="w-20 h-1 bg-blue-600 mb-6" />
        <Text className="text-gray-600 text-lg mb-8">
          Escolha o tipo de doação que deseja fazer. Toda contribuição faz a
          diferença!
        </Text>

        <Pressable
          onPress={() => navigation.navigate("DoacaoDinheiro")}
          className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-4 items-center active:border-blue-500"
        >
          <View className="bg-blue-50 w-16 h-16 rounded-full items-center justify-center mb-4">
            <Banknote size={32} color="#2563eb" />
          </View>
          <Text className="text-xl text-gray-900 mb-3">Dinheiro</Text>
          <Text className="text-gray-600 text-sm text-center">
            Doe qualquer valor via PIX e ajude a manter nossos projetos ativos
          </Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("DoacaoRemedios")}
          className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-4 items-center active:border-green-500"
        >
          <View className="bg-green-50 w-16 h-16 rounded-full items-center justify-center mb-4">
            <Pill size={32} color="#16a34a" />
          </View>
          <Text className="text-xl text-gray-900 mb-3">Remédios</Text>
          <Text className="text-gray-600 text-sm text-center">
            Doe medicamentos e ajude quem mais precisa de cuidados de saúde
          </Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("DoacaoInstrumentos")}
          className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-4 items-center active:border-purple-500"
        >
          <View className="bg-purple-50 w-16 h-16 rounded-full items-center justify-center mb-4">
            <Music size={32} color="#9333ea" />
          </View>
          <Text className="text-xl text-gray-900 mb-3">
            Instrumentos Musicais
          </Text>
          <Text className="text-gray-600 text-sm text-center">
            Doe instrumentos e ajude a formar novos músicos e artistas
          </Text>
        </Pressable>

        <View className="mt-8 p-6 bg-blue-50 rounded-lg">
          <Text className="text-lg text-gray-900 mb-2">
            Informações sobre doações
          </Text>
          <Text className="text-gray-700 mb-2">
            ✓ Todas as doações são 100% destinadas aos nossos projetos
          </Text>
          <Text className="text-gray-700 mb-2">
            ✓ Você receberá um comprovante por e-mail
          </Text>
          <Text className="text-gray-700 mb-2">
            ✓ Doações podem ser deduzidas do imposto de renda
          </Text>
          <Text className="text-gray-700">
            ✓ Para dúvidas, entre em contato através da página de Contato
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
