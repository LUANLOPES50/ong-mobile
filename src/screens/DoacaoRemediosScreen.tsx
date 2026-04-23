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
import { ArrowLeft, CheckCircle, Plus, Trash2 } from "lucide-react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "DoacaoRemedios">;

interface Medicamento {
  id: number;
  nome: string;
  quantidade: string;
}

export function DoacaoRemediosScreen({ navigation }: Props) {
  const [etapa, setEtapa] = useState<"formulario" | "sucesso">("formulario");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([
    { id: 1, nome: "", quantidade: "" },
  ]);
  const [observacoes, setObservacoes] = useState("");

  const adicionarMedicamento = () => {
    const novoId = Math.max(...medicamentos.map((m) => m.id), 0) + 1;
    setMedicamentos([
      ...medicamentos,
      { id: novoId, nome: "", quantidade: "" },
    ]);
  };

  const removerMedicamento = (id: number) => {
    if (medicamentos.length > 1) {
      setMedicamentos(medicamentos.filter((m) => m.id !== id));
    }
  };

  const atualizarMedicamento = (
    id: number,
    campo: "nome" | "quantidade",
    valor: string,
  ) => {
    setMedicamentos(
      medicamentos.map((m) => (m.id === id ? { ...m, [campo]: valor } : m)),
    );
  };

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
              Obrigado pela sua intenção de doar medicamentos! Entraremos em
              contato em breve para combinar a coleta.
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
              Doação de Remédios
            </Text>
            <View className="w-20 h-1 bg-green-600 mb-6" />
            <Text className="text-gray-600 mb-6">
              Preencha o formulário abaixo com as informações sobre os
              medicamentos que deseja doar. Entraremos em contato para agendar a
              coleta.
            </Text>

            <View className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <Text className="font-semibold mb-2 text-gray-900">
                ⚠️ Importante:
              </Text>
              <Text className="text-sm text-gray-700 mb-1">
                • Aceitamos apenas medicamentos dentro do prazo de validade
              </Text>
              <Text className="text-sm text-gray-700 mb-1">
                • As embalagens devem estar lacradas ou em bom estado
              </Text>
              <Text className="text-sm text-gray-700">
                • Não aceitamos medicamentos controlados sem receita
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

            <Text className="text-sm mb-4 text-gray-700">
              Medicamentos que deseja doar
            </Text>

            {medicamentos.map((med, index) => (
              <View
                key={med.id}
                className="border border-gray-300 rounded-lg p-4 bg-gray-50 mb-4"
              >
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-sm text-gray-700">
                    Medicamento {index + 1}
                  </Text>
                  {medicamentos.length > 1 && (
                    <Pressable onPress={() => removerMedicamento(med.id)}>
                      <Trash2 size={18} color="#dc2626" />
                    </Pressable>
                  )}
                </View>

                <TextInput
                  value={med.nome}
                  onChangeText={(text) =>
                    atualizarMedicamento(med.id, "nome", text)
                  }
                  placeholder="Nome do medicamento (ex: Paracetamol 500mg)"
                  placeholderTextColor="#9ca3af"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-base text-gray-900 mb-3"
                />
                <TextInput
                  value={med.quantidade}
                  onChangeText={(text) =>
                    atualizarMedicamento(med.id, "quantidade", text)
                  }
                  placeholder="Quantidade de caixas (ex: 2)"
                  placeholderTextColor="#9ca3af"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-base text-gray-900"
                />
              </View>
            ))}

            <Pressable
              onPress={adicionarMedicamento}
              className="mt-2 mb-6 w-full flex-row items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-green-300 rounded-lg"
            >
              <Plus size={20} color="#15803d" />
              <Text className="text-green-700">
                Quero adicionar outro medicamento
              </Text>
            </Pressable>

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
                placeholder="Informações adicionais sobre a doação..."
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 min-h-[80px]"
              />
            </View>

            <Pressable
              onPress={() => setEtapa("sucesso")}
              className="w-full bg-green-600 active:bg-green-700 py-4 rounded-lg items-center"
            >
              <Text className="text-white text-lg">Enviar solicitação</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
