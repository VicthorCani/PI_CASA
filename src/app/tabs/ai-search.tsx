import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

export default function AiSearch() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const router = useRouter();

async function handleSearch() {
  if (!description.trim()) return;

  setLoading(true);
  setResult("");

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer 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",
          "HTTP-Referer": "https://seuapp.com",
          "X-Title": "MeuAppViagens",
        },
        body: JSON.stringify({
          model: "mistralai/mistral-7b-instruct",
          messages: [
            {
              role: "system",
              content: `Você é um assistente de viagens muito simpático, amigável e criativo.
              Sempre responde com entusiasmo, dá dicas de forma leve e divertida, como se estivesse conversando com um amigo.
              Use uma linguagem empolgante, transmitindo alegria e paixão por viagens. Capriche nas sugestões!`,
            },
            {
              role: "user",
              content: description,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (response.ok && data.choices?.[0]?.message?.content) {
      const fullText = data.choices[0].message.content.trim();
      let currentText = "";
      let index = 0;

      const interval = setInterval(() => {
        currentText += fullText[index];
        setResult(currentText);
        index++;

        if (index >= fullText.length) {
          clearInterval(interval);
          setLoading(false); // finaliza o loading aqui também
        }
      }, 20);
    } else {
      console.error("Erro na resposta da IA:", data);
      Alert.alert(
        "Erro",
        "Não foi possível obter sugestões. Tente novamente."
      );
      setLoading(false);
    }
  } catch (error) {
    console.error("Erro geral:", error);
    Alert.alert("Erro", "Ocorreu um erro inesperado. Tente novamente.");
    setLoading(false);
  }
}

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Descreva sua viagem ideal</Text>
      <Text style={styles.subtitle}>
        Nos conte com detalhes o tipo de lugar que você quer conhecer, estilo
        de hospedagem, clima, atividades e preferências.
      </Text>

      <TextInput
        style={styles.textArea}
        placeholder="Ex: Quero um lugar tranquilo com natureza, perto de cachoeiras, clima ameno e pousadas aconchegantes..."
        placeholderTextColor="#AFAFAF"
        multiline
        numberOfLines={6}
        value={description}
        onChangeText={setDescription}
      />

      <Pressable
        onPress={handleSearch}
        disabled={loading}
        style={({ pressed }) => [
          styles.searchButton,
          pressed && { opacity: 0.9 },
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <Text style={styles.searchButtonText}>Buscar sugestões com IA</Text>
        )}
      </Pressable>

      {result !== "" && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Sugestões da IA:</Text>
          <Text style={styles.resultText}>{result}</Text>
        </View>
      )}

      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [
          styles.backButton,
          pressed && { opacity: 0.9 },
        ]}
      >
        <Text style={styles.backButtonText}>← Voltar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#F5F5F5",
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#9C6B4E",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B6B6B",
    marginBottom: 20,
  },
  textArea: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontSize: 16,
    color: "#333333",
    marginBottom: 24,
    minHeight: 150,
  },
  searchButton: {
    backgroundColor: "#7A8B5A",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  searchButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  backButton: {
    alignItems: "center",
    paddingVertical: 10,
  },
  backButtonText: {
    color: "#9C6B4E",
    fontSize: 15,
    fontWeight: "600",
  },
  resultBox: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#DDD",
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#7A8B5A",
    marginBottom: 8,
  },
  resultText: {
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
  },
});
