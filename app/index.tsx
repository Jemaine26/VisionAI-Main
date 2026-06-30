import { Text, View } from "react-native";

export default function Index() {
  const GEMINI_KEY = process.env.EXPO_PUBLIC_GEMINI_KEY;

  console.log("Gemini Key:", GEMINI_KEY);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Check your terminal or Expo logs.</Text>
    </View>
  );
}
