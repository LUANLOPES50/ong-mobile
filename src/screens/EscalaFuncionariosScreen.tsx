import { ScrollView, Text, View } from "react-native";
import { Calendar, Clock, User } from "lucide-react-native";

const escalaSemanal = [
  {
    dia: "Segunda-feira",
    data: "07/04/2026",
    turnos: [
      {
        medico: "Dr. Fernando Silva",
        horario: "08h - 12h",
        especialidade: "Clínico Geral",
      },
      {
        medico: "Dra. Paula Santos",
        horario: "12h - 16h",
        especialidade: "Pediatria",
      },
      {
        medico: "Dr. Ricardo Costa",
        horario: "16h - 20h",
        especialidade: "Cardiologia",
      },
    ],
  },
  {
    dia: "Terça-feira",
    data: "08/04/2026",
    turnos: [
      {
        medico: "Dra. Ana Oliveira",
        horario: "08h - 12h",
        especialidade: "Ginecologia",
      },
      {
        medico: "Dr. Carlos Lima",
        horario: "12h - 16h",
        especialidade: "Ortopedia",
      },
      {
        medico: "Dra. Mariana Alves",
        horario: "16h - 20h",
        especialidade: "Clínico Geral",
      },
    ],
  },
  {
    dia: "Quarta-feira",
    data: "09/04/2026",
    turnos: [
      {
        medico: "Dr. João Pereira",
        horario: "08h - 12h",
        especialidade: "Dermatologia",
      },
      {
        medico: "Dra. Beatriz Rocha",
        horario: "12h - 16h",
        especialidade: "Pediatria",
      },
      {
        medico: "Dr. Fernando Silva",
        horario: "16h - 20h",
        especialidade: "Clínico Geral",
      },
    ],
  },
  {
    dia: "Quinta-feira",
    data: "10/04/2026",
    turnos: [
      {
        medico: "Dr. Roberto Dias",
        horario: "08h - 12h",
        especialidade: "Cardiologia",
      },
      {
        medico: "Dra. Julia Martins",
        horario: "12h - 16h",
        especialidade: "Oftalmologia",
      },
      {
        medico: "Dr. Carlos Lima",
        horario: "16h - 20h",
        especialidade: "Ortopedia",
      },
    ],
  },
  {
    dia: "Sexta-feira",
    data: "11/04/2026",
    turnos: [
      {
        medico: "Dra. Paula Santos",
        horario: "08h - 12h",
        especialidade: "Pediatria",
      },
      {
        medico: "Dr. Rafael Souza",
        horario: "12h - 16h",
        especialidade: "Neurologia",
      },
      {
        medico: "Dra. Ana Oliveira",
        horario: "16h - 20h",
        especialidade: "Ginecologia",
      },
    ],
  },
  {
    dia: "Sábado",
    data: "12/04/2026",
    turnos: [
      {
        medico: "Dr. Fernando Silva",
        horario: "08h - 14h",
        especialidade: "Clínico Geral",
      },
      {
        medico: "Dra. Mariana Alves",
        horario: "14h - 20h",
        especialidade: "Clínico Geral",
      },
    ],
  },
  {
    dia: "Domingo",
    data: "13/04/2026",
    turnos: [
      {
        medico: "Dr. João Pereira",
        horario: "08h - 14h",
        especialidade: "Plantão",
      },
      {
        medico: "Dra. Beatriz Rocha",
        horario: "14h - 20h",
        especialidade: "Plantão",
      },
    ],
  },
];

export function EscalaFuncionariosScreen() {
  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <View className="flex-row items-center gap-3 mb-6">
          <Calendar size={28} color="#111827" />
          <Text className="text-2xl text-gray-900">
            Escala de Funcionários
          </Text>
        </View>

        {escalaSemanal.map((dia, index) => (
          <View
            key={index}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-4"
          >
            <View className="bg-blue-600 px-4 py-3">
              <Text className="text-white text-lg">{dia.dia}</Text>
              <Text className="text-blue-100 text-sm">{dia.data}</Text>
            </View>

            {dia.turnos.map((turno, turnoIndex) => (
              <View
                key={turnoIndex}
                className="p-4 border-b border-gray-200 flex-row items-start gap-3"
              >
                <View className="bg-blue-50 p-2 rounded">
                  <User size={20} color="#2563eb" />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-900 mb-1">{turno.medico}</Text>
                  <Text className="text-sm text-gray-500 mb-1">
                    {turno.especialidade}
                  </Text>
                  <View className="flex-row items-center gap-2">
                    <Clock size={14} color="#4b5563" />
                    <Text className="text-sm text-gray-600">
                      {turno.horario}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
