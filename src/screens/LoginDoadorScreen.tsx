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
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "LoginDoador">;

export function LoginDoadorScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = () => {
    navigation.replace("DoadorArea");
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
              <View className="items-center mb-8">
                <Text className="text-3xl text-gray-900 mb-2">Bem-vindo</Text>
                <Text className="text-gray-600">Faça login para continuar</Text>
              </View>

              <View className="mb-6">
                <Text className="text-sm mb-2 text-gray-700">E-mail</Text>
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  placeholder="seu@email.com"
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
                className="w-full bg-blue-600 active:bg-blue-700 py-3 rounded-lg items-center"
              >
                <Text className="text-white text-base">Entrar</Text>
              </Pressable>

              <Pressable className="mt-6 items-center">
                <Text className="text-sm text-blue-600">
                  Esqueceu sua senha?
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>

        <View className="py-6 px-6 border-t border-gray-200 items-center">
          <Pressable onPress={() => navigation.navigate("LoginAdmin")}>
            <Text className="text-sm text-gray-600">Sou administrador</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
