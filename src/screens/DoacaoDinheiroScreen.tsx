import { useEffect, useState } from "react";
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
import { ArrowLeft, CheckCircle, Clock } from "lucide-react-native";
import QRCode from "react-native-qrcode-svg";
import { CommonActions } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/types";

type Props = NativeStackScreenProps<RootStackParamList, "DoacaoDinheiro">;

const valoresSugeridos = [10, 25, 50, 100, 200];

export function DoacaoDinheiroScreen({ navigation }: Props) {
  const [etapa, setEtapa] = useState<"selecao" | "pagamento" | "sucesso">(
    "selecao",
  );
  const [valorSelecionado, setValorSelecionado] = useState<number | null>(null);
  const [valorCustomizado, setValorCustomizado] = useState("");
  const [tempoRestante, setTempoRestante] = useState(300);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");

  const chavePix = "00020126580014BR.GOV.BCB.PIX0136" + Date.now();

  useEffect(() => {
    if (etapa === "pagamento" && tempoRestante > 0) {
      const timer = setInterval(() => {
        setTempoRestante((prev) => (prev <= 1 ? 0 : prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [etapa, tempoRestante]);

  const formatarTempo = (segundos: number) => {
    const minutos = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return `${minutos}:${segs.toString().padStart(2, "0")}`;
  };

  const valorFinal = valorSelecionado ?? (parseFloat(valorCustomizado) || 0);

  const voltarInicio = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "DoadorArea" }],
      }),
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
              Doação realizada com sucesso!
            </Text>
            <Text className="text-xl text-gray-700 leading-7 mb-8 text-center">
              Sua generosidade ajudará muitas crianças e famílias a terem uma
              vida melhor. Obrigado por fazer parte dessa transformação! ❤️
            </Text>

            <View className="bg-blue-50 p-6 rounded-lg mb-8 w-full">
              <Text className="text-gray-700 text-center">
                Você receberá um comprovante por e-mail em{" "}
                <Text className="font-semibold">{email}</Text>
              </Text>
            </View>

            <Pressable
              onPress={voltarInicio}
              className="bg-blue-600 active:bg-blue-700 px-8 py-4 rounded-lg"
            >
              <Text className="text-white text-lg">
                Voltar à página inicial
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (etapa === "pagamento") {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView>
          <View className="px-6 py-12">
            <Pressable
              onPress={() => setEtapa("selecao")}
              className="flex-row items-center gap-2 mb-6"
            >
              <ArrowLeft size={20} color="#4b5563" />
              <Text className="text-gray-600">Voltar</Text>
            </Pressable>

            <View className="items-center">
              <Text className="text-3xl text-gray-900 mb-4">
                Pagamento via PIX
              </Text>

              <View className="flex-row items-center gap-2 mb-6">
                <Clock size={20} color="#ea580c" />
                <Text className="text-lg text-gray-700">
                  Tempo restante:{" "}
                  <Text className="font-semibold text-orange-600">
                    {formatarTempo(tempoRestante)}
                  </Text>
                </Text>
              </View>

              <View className="bg-white border-2 border-gray-200 rounded-xl p-8 mb-6 w-full items-center">
                <Text className="text-gray-700 mb-6 text-center">
                  Valor:{" "}
                  <Text className="text-2xl text-blue-600 font-semibold">
                    R$ {valorFinal.toFixed(2)}
                  </Text>
                </Text>

                <View className="bg-white p-6 rounded-lg mb-6">
                  <QRCode value={chavePix} size={200} />
                </View>

                <Text className="text-sm text-gray-600 mb-4 text-center">
                  Escaneie o QR Code com o app do seu banco
                </Text>

                <View className="border-t border-gray-200 pt-4 w-full">
                  <Text className="text-xs text-gray-500 mb-2">
                    Ou copie a chave PIX:
                  </Text>
                  <View className="bg-gray-50 p-3 rounded">
                    <Text className="text-xs text-gray-900 font-mono">
                      {chavePix}
                    </Text>
                  </View>
                </View>
              </View>

              <Pressable
                onPress={() => setTimeout(() => setEtapa("sucesso"), 1500)}
                className="bg-green-600 active:bg-green-700 px-6 py-3 rounded-lg"
              >
                <Text className="text-white text-base">
                  Simular pagamento (apenas para teste)
                </Text>
              </Pressable>

              <Text className="text-sm text-gray-500 mt-4 text-center">
                Após realizar o pagamento, aguarde a confirmação
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const podeFinalizar =
    (valorSelecionado !== null || parseFloat(valorCustomizado) > 0) &&
    nome &&
    email &&
    cpf;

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
              Doação em Dinheiro
            </Text>
            <View className="w-20 h-1 bg-blue-600 mb-6" />
            <Text className="text-gray-600 mb-8">
              Sua doação será processada via PIX de forma rápida e segura.
            </Text>

            <Text className="text-lg text-gray-900 mb-4">
              Escolha o valor (R$)
            </Text>
            <View className="flex-row flex-wrap -mx-1 mb-4">
              {valoresSugeridos.map((valor) => {
                const selected = valorSelecionado === valor;
                return (
                  <View key={valor} className="w-1/3 px-1 mb-2">
                    <Pressable
                      onPress={() => {
                        setValorSelecionado(valor);
                        setValorCustomizado("");
                      }}
                      className={`py-4 rounded-lg border-2 items-center ${
                        selected
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-300"
                      }`}
                    >
                      <Text
                        className={`text-lg ${
                          selected ? "text-blue-600" : "text-gray-900"
                        }`}
                      >
                        R$ {valor}
                      </Text>
                    </Pressable>
                  </View>
                );
              })}
            </View>

            <View className="mb-8">
              <Text className="text-sm mb-2 text-gray-600">
                Ou digite outro valor
              </Text>
              <TextInput
                value={valorCustomizado}
                onChangeText={(text) => {
                  setValorCustomizado(text);
                  setValorSelecionado(null);
                }}
                keyboardType="decimal-pad"
                placeholder="R$ 0,00"
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
              />
            </View>

            <Text className="text-lg text-gray-900 mb-4">Suas informações</Text>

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

            <View className="mb-8">
              <Text className="text-sm mb-2 text-gray-700">CPF</Text>
              <TextInput
                value={cpf}
                onChangeText={setCpf}
                keyboardType="numeric"
                placeholder="000.000.000-00"
                placeholderTextColor="#9ca3af"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900"
              />
            </View>

            <Pressable
              onPress={() => setEtapa("pagamento")}
              disabled={!podeFinalizar}
              className={`w-full py-4 rounded-lg items-center ${
                podeFinalizar
                  ? "bg-blue-600 active:bg-blue-700"
                  : "bg-gray-400"
              }`}
            >
              <Text className="text-white text-lg">Finalizar doação</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
