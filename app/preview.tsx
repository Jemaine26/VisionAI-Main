import { router, useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { imageToBase64 } from "../lib/gemini";

export default function PreviewScreen() {
  const { photoUri } = useLocalSearchParams<{
    photoUri: string;
  }>();

  async function goAnalyze(promptKey: string) {
    if (!photoUri) return;

    try {
      const base64Image = await imageToBase64(photoUri);

      console.log("Base64 Length:", base64Image.length);

      router.push({
        pathname: "/result",
        params: {
          base64Image,
          promptKey,
        },
      });
    } catch (error) {
      console.error("Error converting image to Base64:", error);
    }
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: photoUri }} style={styles.preview} />

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.retakeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Retake</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.personaContainer}>
        <TouchableOpacity
          style={[styles.personaButton, { backgroundColor: "#5B3FA3" }]}
          onPress={() => goAnalyze("academic")}
        >
          <Text style={styles.buttonText}>Academic Analysis</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.personaButton, { backgroundColor: "#E67E22" }]}
          onPress={() => goAnalyze("safety")}
        >
          <Text style={styles.buttonText}>Safety Analysis</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.personaButton, { backgroundColor: "#2E8B57" }]}
          onPress={() => goAnalyze("inventory")}
        >
          <Text style={styles.buttonText}>Inventory Analysis</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  preview: {
    flex: 1,
    resizeMode: "contain",
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 15,
  },

  retakeButton: {
    backgroundColor: "#5A6472",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
  },

  personaContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 12,
  },

  personaButton: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
