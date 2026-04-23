import { ScrollView, Text, View } from "react-native";
import { Music, Package, Stethoscope, TrendingUp } from "lucide-react-native";

const montanteMes = 25750.0;

const doacoesAnteriores = [
  {
    id: 1,
    data: "2026-04-05",
    doador: "Maria Silva",
    valor: 500.0,
  },
  {
    id: 2,
    data: "2026-04-03",
    doador: "João Santos",
    valor: 1200.0,
  },
  {
    id: 3,
    data: "2026-04-01",
    doador: "Ana Costa",
    valor: 300.0,
  },
  {
    id: 4,
    data: "2026-03-28",
    doador: "Carlos Oliveira",
    valor: 800.0,
  },
  {
    id: 5,
    data: "2026-03-25",
    doador: "Paula Lima",
    valor: 450.0,
  },
];

const medicamentosDoados = [
  {
    id: 1,
    nome: "Paracetamol 500mg",
    quantidade: 200,
    doador: "Farmácia Popular",
    data: "2026-04-06",
  },
  {
    id: 2,
    nome: "Ibuprofeno 400mg",
    quantidade: 150,
    doador: "Drogaria Central",
    data: "2026-04-04",
  },
  {
    id: 3,
    nome: "Amoxicilina 500mg",
    quantidade: 100,
    doador: "Farmácia Saúde",
    data: "2026-04-02",
  },
  {
    id: 4,
    nome: "Dipirona 1g",
    quantidade: 180,
    doador: "Farmácia Popular",
    data: "2026-03-30",
  },
];

const instrumentosMedicosDoados = [
  {
    id: 1,
    nome: "Estetoscópio",
    quantidade: 5,
    doador: "Hospital Santa Casa",
    data: "2026-04-05",
  },
  {
    id: 2,
    nome: "Termômetro Digital",
    quantidade: 10,
    doador: "Clínica Médica",
    data: "2026-04-03",
  },
  {
    id: 3,
    nome: "Medidor de Pressão",
    quantidade: 3,
    doador: "Dr. Ricardo Alves",
    data: "2026-03-29",
  },
  {
    id: 4,
    nome: "Oxímetro",
    quantidade: 8,
    doador: "Hospital Santa Casa",
    data: "2026-03-27",
  },
];

const instrumentosMusicaisDoados = [
  {
    id: 1,
    nome: "Violão",
    quantidade: 3,
    doador: "Escola de Música",
    data: "2026-04-06",
  },
  {
    id: 2,
    nome: "Flauta Doce",
    quantidade: 12,
    doador: "José Carlos Silva",
    data: "2026-04-04",
  },
  {
    id: 3,
    nome: "Teclado",
    quantidade: 2,
    doador: "Academia Musical",
    data: "2026-04-01",
  },
  {
    id: 4,
    nome: "Violino",
    quantidade: 1,
    doador: "Orquestra Municipal",
    data: "2026-03-28",
  },
];

const formatarData = (iso: string) =>
  new Date(iso).toLocaleDateString("pt-BR");

const formatarReais = (v: number) =>
  v.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

interface ItemDoadoProps {
  nome: string;
  quantidade: number;
  doador: string;
  data: string;
  badgeBg: string;
  badgeText: string;
}

function ItemDoado({
  nome,
  quantidade,
  doador,
  data,
  badgeBg,
  badgeText,
}: ItemDoadoProps) {
  return (
    <View className="p-4 border-b border-gray-200">
      <View className="flex-row justify-between items-start mb-1">
        <Text className="text-gray-900 flex-1 pr-2">{nome}</Text>
        <View className={`${badgeBg} px-2 py-1 rounded`}>
          <Text className={`${badgeText} text-xs`}>
            {quantidade} unidades
          </Text>
        </View>
      </View>
      <Text className="text-sm text-gray-500">{doador}</Text>
      <Text className="text-xs text-gray-400 mt-1">{formatarData(data)}</Text>
    </View>
  );
}

export function DoacoesAdminScreen() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl text-gray-900 mb-6">Doações</Text>

        <View className="bg-green-600 rounded-lg p-6 mb-6">
          <View className="flex-row items-center gap-3 mb-2">
            <TrendingUp size={24} color="#ffffff" />
            <Text className="text-white text-lg">Montante do Mês</Text>
          </View>
          <Text className="text-white text-4xl">
            R$ {formatarReais(montanteMes)}
          </Text>
          <Text className="text-green-100 text-sm mt-2">Abril 2026</Text>
        </View>

        <View className="bg-white rounded-lg border border-gray-200 mb-6 overflow-hidden">
          <View className="p-4 border-b border-gray-200">
            <Text className="text-lg text-gray-900">Doações Anteriores</Text>
          </View>
          {doacoesAnteriores.map((doacao) => (
            <View
              key={doacao.id}
              className="p-4 border-b border-gray-200"
            >
              <View className="flex-row justify-between items-start">
                <View className="flex-1 pr-2">
                  <Text className="text-gray-900">{doacao.doador}</Text>
                  <Text className="text-sm text-gray-500">
                    {formatarData(doacao.data)}
                  </Text>
                </View>
                <Text className="text-green-600">
                  R$ {formatarReais(doacao.valor)}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="bg-white rounded-lg border border-gray-200 mb-6 overflow-hidden">
          <View className="p-4 border-b border-gray-200 flex-row items-center gap-2">
            <Package size={20} color="#2563eb" />
            <Text className="text-lg text-gray-900">Medicamentos Doados</Text>
          </View>
          {medicamentosDoados.map((med) => (
            <ItemDoado
              key={med.id}
              nome={med.nome}
              quantidade={med.quantidade}
              doador={med.doador}
              data={med.data}
              badgeBg="bg-blue-100"
              badgeText="text-blue-800"
            />
          ))}
        </View>

        <View className="bg-white rounded-lg border border-gray-200 mb-6 overflow-hidden">
          <View className="p-4 border-b border-gray-200 flex-row items-center gap-2">
            <Stethoscope size={20} color="#9333ea" />
            <Text className="text-lg text-gray-900">
              Instrumentos Médicos Doados
            </Text>
          </View>
          {instrumentosMedicosDoados.map((inst) => (
            <ItemDoado
              key={inst.id}
              nome={inst.nome}
              quantidade={inst.quantidade}
              doador={inst.doador}
              data={inst.data}
              badgeBg="bg-purple-100"
              badgeText="text-purple-800"
            />
          ))}
        </View>

        <View className="bg-white rounded-lg border border-gray-200 mb-6 overflow-hidden">
          <View className="p-4 border-b border-gray-200 flex-row items-center gap-2">
            <Music size={20} color="#ea580c" />
            <Text className="text-lg text-gray-900">
              Instrumentos Musicais Doados
            </Text>
          </View>
          {instrumentosMusicaisDoados.map((inst) => (
            <ItemDoado
              key={inst.id}
              nome={inst.nome}
              quantidade={inst.quantidade}
              doador={inst.doador}
              data={inst.data}
              badgeBg="bg-orange-100"
              badgeText="text-orange-800"
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
