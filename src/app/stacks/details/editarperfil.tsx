import React, { useEffect, useState } from "react";
import {
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  View,
} from "react-native";
import { supabase } from "../../lib/supabase";
import { useRouter } from "expo-router";

export default function EditarPerfil() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    carregarPerfil();
  }, []);

  async function carregarPerfil() {
    setLoading(true);

    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) {
      Alert.alert("Erro", "Usuário não está logado.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select(
        "first_name, last_name, username, email, phone_number, birth_date, country, city, gender"
      )
      .eq("user_id", authData.user.id)
      .single();

    if (error) {
      console.error(error);
      Alert.alert("Erro", "Não foi possível carregar o perfil.");
    } else {
      setFirstName(data?.first_name || "");
      setLastName(data?.last_name || "");
      setUsername(data?.username || "");
      setEmail(data?.email || "");
      setPhoneNumber(data?.phone_number || "");
      setBirthDate(data?.birth_date || "");
      setCountry(data?.country || "");
      setCity(data?.city || "");
      setGender(data?.gender || "");
    }

    setLoading(false);
  }

  async function salvarPerfil() {
    setLoading(true);

    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) {
      Alert.alert("Erro", "Usuário não está logado.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("profiles").upsert(
      {
        user_id: authData.user.id,
        first_name: firstName,
        last_name: lastName,
        username: username,
        email: email,
        phone_number: phoneNumber,
        birth_date: birthDate,
        country: country,
        city: city,
        gender: gender,
      },
      { onConflict: "user_id" }
    );

    if (error) {
      console.error(error);
      Alert.alert("Erro", "Não foi possível salvar as alterações.");
    } else {
      Alert.alert("Sucesso", "Perfil atualizado!");
      router.back();
    }

    setLoading(false);
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.userName}>Editar Perfil</Text>

      <TextInput
        style={styles.input}
        placeholder="Primeiro Nome"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Sobrenome"
        value={lastName}
        onChangeText={setLastName}
      />
      <TextInput
        style={styles.input}
        placeholder="Nome de Usuário"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
      />
      <TextInput
        style={styles.input}
        placeholder="Data de Nascimento (YYYY-MM-DD)"
        value={birthDate}
        onChangeText={setBirthDate}
      />
      <TextInput
        style={styles.input}
        placeholder="País"
        value={country}
        onChangeText={setCountry}
      />
      <TextInput
        style={styles.input}
        placeholder="Cidade"
        value={city}
        onChangeText={setCity}
      />
      <TextInput
        style={styles.input}
        placeholder="Gênero"
        value={gender}
        onChangeText={setGender}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarPerfil}
        disabled={loading}
      >
        <Text style={styles.botaoTexto}>
          {loading ? "Salvando..." : "Salvar Alterações"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelar} onPress={() => router.back()}>
        <Text style={styles.cancelarTexto}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  userName: {
    color: "#6B4F3E",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D4B999",
    backgroundColor: "#E8D9C5",
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    color: "#6B4F3E",
    fontWeight: "500",
  },
  botao: {
    backgroundColor: "#7A8C5E",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
  },
  cancelar: {
    marginTop: 10,
    padding: 12,
    alignItems: "center",
  },
  cancelarTexto: {
    color: "#9C6B4D",
    fontSize: 16,
    fontWeight: "500",
  },
});
