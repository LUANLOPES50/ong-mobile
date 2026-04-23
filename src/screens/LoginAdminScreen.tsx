import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "LoginAdmin">;

export function LoginAdminScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = () => {
    navigation.replace("AdminArea");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 items-center justify-center px-6 py-12">
            <View className="w-full max-w-sm">
              <Pressable
                onPress={() => navigation.goBack()}
                className="flex-row items-center gap-2 mb-8"
              >
                <ArrowLeft size={20} color="#4b5563" />
                <Text className="text-gray-600">Voltar</Text>
              </Pressable>

              <View className="items-center mb-8">
                <Text className="text-3xl text-gray-900 mb-2">
                  Área do Administrador
                </Text>
                <Text className="text-gray-600">Acesso restrito</Text>
              </View>

              <View className="mb-6">
                <Text className="text-sm mb-2 text-gray-700">E-mail</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  placeholder="admin@ong.com"
                  placeholderTextColor="#9ca3af"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
                />
              </View>

              <View className="mb-6">
                <Text className="text-sm mb-2 text-gray-700">Senha</Text>
                <TextInput
                  value={senha}
                  onChangeText={setSenha}
                  secureTextEntry
                  placeholder="••••••••"
                  placeholderTextColor="#9ca3af"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
                />
              </View>

              <Pressable
                onPress={handleSubmit}
                className="w-full bg-gray-800 active:bg-gray-900 py-3 rounded-lg items-center"
              >
                <Text className="text-white text-base">Entrar como Admin</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
