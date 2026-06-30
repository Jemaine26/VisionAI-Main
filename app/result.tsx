import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ResultScreen() {
  const { base64Image } = useLocalSearchParams<{
    base64Image: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Result Screen</Text>

      <Text style={styles.subtitle}>Base64 image received successfully!</Text>

      <Text style={styles.length}>
        Length: {base64Image ? base64Image.length : 0}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: "center",
  },

  length: {
    fontSize: 18,
    fontWeight: "600",
  },
});
