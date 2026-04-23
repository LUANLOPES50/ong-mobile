import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { Mail, MessageSquare, Phone } from "lucide-react-native";

const mensagens = [
  {
    id: 1,
    nome: "Maria Silva",
    email: "maria.silva@email.com",
    telefone: "(11) 98765-4321",
    mensagem:
      "Gostaria de saber mais informações sobre como fazer doações recorrentes.",
    data: "2026-04-07 14:30",
  },
  {
    id: 2,
    nome: "João Santos",
    email: "joao.santos@email.com",
    telefone: "(11) 97654-3210",
    mensagem: "Tenho medicamentos para doar. Como proceder?",
    data: "2026-04-07 10:15",
  },
  {
    id: 3,
    nome: "Ana Costa",
    email: "ana.costa@email.com",
    telefone: "(11) 96543-2109",
    mensagem: "Parabéns pelo trabalho! Gostaria de ser voluntária.",
    data: "2026-04-06 16:45",
  },
  {
    id: 4,
    nome: "Carlos Oliveira",
    email: "carlos.oliveira@email.com",
    telefone: "(11) 95432-1098",
    mensagem:
      "Vocês aceitam doação de equipamentos hospitalares usados em bom estado?",
    data: "2026-04-06 09:20",
  },
  {
    id: 5,
    nome: "Paula Lima",
    email: "paula.lima@email.com",
    telefone: "(11) 94321-0987",
    mensagem: "Quero fazer uma doação mensal. Qual é o procedimento?",
    data: "2026-04-05 13:10",
  },
  {
    id: 6,
    nome: "Ricardo Alves",
    email: "ricardo.alves@email.com",
    telefone: "(11) 93210-9876",
    mensagem:
      "Sou médico e gostaria de oferecer consultas voluntárias. Como posso ajudar?",
    data: "2026-04-05 08:55",
  },
];

export function MensagensAdminScreen() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl text-gray-900 mb-6">Mensagens</Text>

        {mensagens.map((msg) => (
          <View
            key={msg.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4"
          >
            <View className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex-row justify-between items-start">
              <Text className="text-gray-900">{msg.nome}</Text>
              <Text className="text-xs text-gray-500">{msg.data}</Text>
            </View>

            <View className="p-4">
              <View className="flex-row items-start gap-2 mb-3">
                <MessageSquare size={18} color="#9ca3af" />
                <Text className="text-gray-700 text-sm flex-1">
                  {msg.mensagem}
                </Text>
              </View>

              <View className="mt-2 pt-4 border-t border-gray-100">
                <Pressable
                  onPress={() => Linking.openURL(`mailto:${msg.email}`)}
                  className="flex-row items-center gap-2 mb-2"
                >
                  <Mail size={16} color="#9ca3af" />
                  <Text className="text-sm text-blue-600">{msg.email}</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    Linking.openURL(
                      `tel:${msg.telefone.replace(/\D/g, "")}`,
                    )
                  }
                  className="flex-row items-center gap-2"
                >
                  <Phone size={16} color="#9ca3af" />
                  <Text className="text-sm text-blue-600">{msg.telefone}</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
