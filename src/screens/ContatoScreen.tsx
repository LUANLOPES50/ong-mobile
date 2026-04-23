import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Mail, MapPin, Phone, Send } from "lucide-react-native";

export function ContatoScreen() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = () => {
    if (!nome || !email || !mensagem) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }
    Alert.alert(
      "Mensagem enviada",
      "Entraremos em contato em breve.",
    );
    setNome("");
    setEmail("");
    setMensagem("");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-white"
    >
      <ScrollView keyboardShouldPersistTaps="handled">
        <View className="px-6 py-12">
          <Text className="text-4xl text-gray-900 mb-4">Contato</Text>
          <View className="w-20 h-1 bg-blue-600 mb-6" />
          <Text className="text-gray-600 text-lg mb-8">
            Entre em contato conosco. Estamos aqui para ajudar e responder suas
            dúvidas.
          </Text>

          <Text className="text-2xl text-gray-900 mb-6">Envie uma mensagem</Text>

          <View className="mb-6">
            <Text className="text-sm mb-2 text-gray-700">Nome</Text>
            <TextInput
              value={nome}
              onChangeText={setNome}
              placeholder="Seu nome"
              placeholderTextColor="#9ca3af"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
            />
          </View>

          <View className="mb-6">
            <Text className="text-sm mb-2 text-gray-700">E-mail</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="seu@email.com"
              placeholderTextColor="#9ca3af"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
            />
          </View>

          <View className="mb-6">
            <Text className="text-sm mb-2 text-gray-700">Mensagem</Text>
            <TextInput
              value={mensagem}
              onChangeText={setMensagem}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              placeholder="Escreva sua mensagem..."
              placeholderTextColor="#9ca3af"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 min-h-[140px]"
            />
          </View>

          <Pressable
            onPress={handleSubmit}
            className="w-full bg-blue-600 active:bg-blue-700 py-3 rounded-lg flex-row items-center justify-center gap-2"
          >
            <Send size={20} color="#ffffff" />
            <Text className="text-white text-base">Enviar mensagem</Text>
          </Pressable>

          <Text className="text-2xl text-gray-900 mt-12 mb-6">
            Informações de contato
          </Text>

          <View className="flex-row items-start gap-4 mb-6">
            <View className="bg-blue-50 p-3 rounded-lg">
              <Mail size={24} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="text-lg text-gray-900 mb-1">E-mail</Text>
              <Text className="text-gray-600">contato@ong.org.br</Text>
              <Text className="text-gray-600">suporte@ong.org.br</Text>
            </View>
          </View>

          <View className="flex-row items-start gap-4 mb-6">
            <View className="bg-blue-50 p-3 rounded-lg">
              <Phone size={24} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="text-lg text-gray-900 mb-1">Telefone</Text>
              <Text className="text-gray-600">(11) 1234-5678</Text>
              <Text className="text-gray-600">(11) 98765-4321</Text>
            </View>
          </View>

          <View className="flex-row items-start gap-4 mb-6">
            <View className="bg-blue-50 p-3 rounded-lg">
              <MapPin size={24} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="text-lg text-gray-900 mb-1">Endereço</Text>
              <Text className="text-gray-600">Rua Exemplo, 123</Text>
              <Text className="text-gray-600">Bairro Centro</Text>
              <Text className="text-gray-600">São Paulo - SP</Text>
              <Text className="text-gray-600">CEP 01234-567</Text>
            </View>
          </View>

          <View className="mt-4 p-6 bg-blue-50 rounded-lg">
            <Text className="text-lg text-gray-900 mb-2">
              Horário de atendimento
            </Text>
            <Text className="text-gray-700">Segunda a Sexta: 9h às 18h</Text>
            <Text className="text-gray-700">Sábado: 9h às 13h</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
