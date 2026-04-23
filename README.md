# ONG Mobile

App mobile para ONG convertido do projeto web React (Vite + Tailwind + shadcn/ui) para **React Native** usando **Expo + NativeWind**.

## Stack

- **Expo SDK 52** (React Native 0.76)
- **NativeWind v4** — classes Tailwind direto nos componentes RN
- **React Navigation** — Native Stack + Drawer (doador e admin)
- **lucide-react-native** — ícones (mesmos do projeto original)
- **react-native-qrcode-svg** — QR Code PIX (na doação em dinheiro)

## Estrutura

```
ong-mobile/
├── App.tsx                         # entry point (NavigationContainer)
├── src/
│   ├── navigation/
│   │   ├── RootNavigator.tsx       # stack raiz (login + áreas + doações)
│   │   ├── DoadorNavigator.tsx     # drawer do doador
│   │   ├── AdminNavigator.tsx      # drawer do admin
│   │   └── types.ts
│   ├── components/
│   │   ├── AppHeader.tsx           # header com menu hamburger e logo
│   │   └── DrawerContent.tsx       # conteúdo compartilhado dos drawers
│   └── screens/
│       ├── LoginDoadorScreen.tsx
│       ├── LoginAdminScreen.tsx
│       ├── SobreNosScreen.tsx
│       ├── FacaSuaDoacaoScreen.tsx
│       ├── ContatoScreen.tsx
│       ├── DoacaoDinheiroScreen.tsx
│       ├── DoacaoRemediosScreen.tsx
│       ├── DoacaoInstrumentosScreen.tsx
│       ├── DoacoesAdminScreen.tsx
│       ├── MensagensAdminScreen.tsx
│       └── EscalaFuncionariosScreen.tsx
```

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Rode o Expo:

   ```bash
   npx expo start
   ```

3. Abra no celular:
   - **Android/iOS**: instale o app **Expo Go** e escaneie o QR Code do terminal.
   - **Emulador Android**: pressione `a` no terminal.
   - **Simulador iOS** (macOS): pressione `i`.

## Fluxo de navegação

- Tela inicial: **LoginDoador**
  - "Sou administrador" → **LoginAdmin**
  - Entrar → **DoadorArea** (drawer com SobreNos, FacaSuaDoacao, Contato)
- **LoginAdmin** → Entrar → **AdminArea** (drawer com DoacoesAdmin, MensagensAdmin, EscalaFuncionarios)
- Dentro de **FacaSuaDoacao**, os botões empurram **DoacaoDinheiro / Remedios / Instrumentos** no stack raiz (fluxo com etapas).
- Logout em qualquer drawer reseta a navegação para o login correspondente.

## Diferenças vs. projeto web

| Web | Mobile |
|---|---|
| `<form onSubmit>` | `Pressable` com handler direto |
| `<input type="email/tel/number">` | `TextInput` com `keyboardType` |
| `<select>` | Lista de `Pressable` (radio customizado em Instrumentos) |
| `<a href="mailto:">` / `tel:` | `Linking.openURL` |
| `alert()` | `Alert.alert` do RN |
| `hover:` / `focus:ring` | removidos (não existem em mobile); `active:` é usado |
| `react-qr-code` | `react-native-qrcode-svg` |
| `lucide-react` | `lucide-react-native` |

## Observações

- Login é simulado — qualquer e-mail/senha avança para a área correspondente, igual ao original.
- Os dados admin (doações, mensagens, escala) continuam mockados no arquivo de cada tela.
- As imagens da galeria e o logo usam `via.placeholder.com` — substitua pelas imagens reais do projeto.
- Se for rodar no emulador Android/iOS pela primeira vez, pode ser necessário `npx expo prebuild` se quiser uma build nativa; para Expo Go isso não é necessário.
