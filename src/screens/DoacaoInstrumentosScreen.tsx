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
import { ArrowLeft, CheckCircle } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "DoacaoInstrumentos">;

const estados = [
  { value: "novo", label: "Novo / Nunca usado" },
  { value: "otimo", label: "Ótimo estado" },
  { value: "bom", label: "Bom estado" },
  { value: "regular", label: "Estado regular (com pequenos defeitos)" },
];

export function DoacaoInstrumentosScreen({ navigation }: Props) {
  const [etapa, setEtapa] = useState<"formulario" | "sucesso">("formulario");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [instrumentos, setInstrumentos] = useState("");
  const [estado, setEstado] = useState("");
  const [observacoes, setObservacoes] = useState("");

  if (etapa === "sucesso") {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View className="px-6 py-12 items-center">
            <View className="w-20 h-20 bg-green-100 rounded-full items-center justify-center mb-6">
              <CheckCircle size={48} color="#16a34a" />
            </View>
            <Text className="text-3xl text-gray-900 mb-4 text-center">
              Solicitação enviada com sucesso!
            </Text>
            <Text className="text-lg text-gray-700 mb-8 text-center">
              Obrigado pela sua intenção de doar instrumentos musicais! Sua
              contribuição ajudará jovens a descobrirem o mundo da música.
              Entraremos em contato em breve.
            </Text>

            <Pressable
              onPress={() => navigation.goBack()}
              className="bg-blue-600 active:bg-blue-700 px-8 py-4 rounded-lg"
            >
              <Text className="text-white text-lg">Voltar às doações</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView keyboardShouldPersistTaps="handled">
          <View className="px-6 py-12">
            <Pressable
              onPress={() => navigation.goBack()}
              className="flex-row items-center gap-2 mb-6"
            >
              <ArrowLeft size={20} color="#4b5563" />
              <Text className="text-gray-600">Voltar</Text>
            </Pressable>

            <Text className="text-3xl text-gray-900 mb-4">
              Doação de Instrumentos Musicais
            </Text>
            <View className="w-20 h-1 bg-purple-600 mb-6" />
            <Text className="text-gray-600 mb-6">
              Doe instrumentos musicais e ajude a formar novos talentos.
              Preencha o formulário abaixo e entraremos em contato para agendar
              a coleta.
            </Text>

            <View className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
              <Text className="font-semibold mb-2 text-gray-900">
                🎵 Aceitamos:
              </Text>
              <Text className="text-sm text-gray-700 mb-1">
                • Violões, guitarras e baixos
              </Text>
              <Text className="text-sm text-gray-700 mb-1">
                • Teclados e pianos
              </Text>
              <Text className="text-sm text-gray-700 mb-1">
                • Instrumentos de sopro (flautas, saxofones, etc.)
              </Text>
              <Text className="text-sm text-gray-700 mb-1">
                • Instrumentos de percussão
              </Text>
              <Text className="text-sm text-gray-700">
                • Acessórios musicais (cordas, baquetas, estantes, etc.)
              </Text>
            </View>

            <View className="mb-4">
              <Text className="text-sm mb-2 text-gray-700">Nome completo</Text>
              <TextInput
                value={nome}
                onChangeText={setNome}
                placeholder="Seu nome"
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
              />
            </View>

            <View className="mb-4">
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

            <View className="mb-4">
              <Text className="text-sm mb-2 text-gray-700">Telefone</Text>
              <TextInput
                value={telefone}
                onChangeText={setTelefone}
                keyboardType="phone-pad"
                placeholder="(11) 99999-9999"
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
              />
            </View>

            <View className="mb-4">
              <Text className="text-sm mb-2 text-gray-700">
                Descreva os instrumentos que deseja doar
              </Text>
              <TextInput
                value={instrumentos}
                onChangeText={setInstrumentos}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                placeholder={"Ex: Violão Yamaha com capa\nTeclado Casio 61 teclas\nFlauta doce soprano"}
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 min-h-[100px]"
              />
            </View>

            <View className="mb-4">
              <Text className="text-sm mb-2 text-gray-700">
                Estado de conservação
              </Text>
              <View className="border border-gray-300 rounded-lg overflow-hidden">
                {estados.map((opt, index) => {
                  const selected = estado === opt.value;
                  return (
                    <Pressable
                      key={opt.value}
                      onPress={() => setEstado(opt.value)}
                      className={`px-4 py-3 flex-row items-center gap-3 ${
                        index > 0 ? "border-t border-gray-200" : ""
                      } ${selected ? "bg-purple-50" : "bg-white"}`}
                    >
                      <View
                        className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                          selected ? "border-purple-600" : "border-gray-400"
                        }`}
                      >
                        {selected && (
                          <View className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                        )}
                      </View>
                      <Text
                        className={
                          selected ? "text-purple-900" : "text-gray-900"
                        }
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View className="mb-8">
              <Text className="text-sm mb-2 text-gray-700">
                Observações (opcional)
              </Text>
              <TextInput
                value={observacoes}
                onChangeText={setObservacoes}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                placeholder="Informações adicionais sobre os instrumentos..."
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 min-h-[80px]"
              />
            </View>

            <Pressable
              onPress={() => setEtapa("sucesso")}
              className="w-full bg-purple-600 active:bg-purple-700 py-4 rounded-lg items-center"
            >
              <Text className="text-white text-lg">Enviar solicitação</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
