import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from "react-native";
import { supabase } from "../lib/supabase";
import { MaterialIcons, Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const [profile, setProfile] = useState<any>(null);
  const [darkTheme, setDarkTheme] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function loadProfile() {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", authData.user.id)
        .single();

      if (!error) setProfile(data);
    }
    loadProfile();
  }, []);

  if (!profile) return null;

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      router.replace("../stacks/login");
    } else {
      console.log("Erro ao sair:", error.message);
    }
  };

  // Cores dinâmicas baseado no tema
  const themeColors = {
    background: darkTheme ? "#121212" : "#F5F5F5",
    textPrimary: darkTheme ? "#FFFFFF" : "#9C6B4E",
    textSecondary: darkTheme ? "#BBBBBB" : "#6B6B6B",
    menuText: darkTheme ? "#FFFFFF" : "#5A5A5A",
    border: darkTheme ? "#333333" : "#ddd",
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.welcomeText, { color: themeColors.textPrimary }]}>Olá,</Text>
        <Text style={[styles.userEmail, { color: themeColors.textSecondary }]}>{profile.email}</Text>
      </View>

      <TouchableOpacity
        style={[styles.menuItem, { borderBottomColor: themeColors.border }]}
        onPress={() => router.push("../stacks/details/editarperfil")}
      >
        <MaterialIcons name="edit" size={22} color="#7A8B5A" />
        <Text style={[styles.menuText, { color: themeColors.menuText }]}>Editar Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuItem, { borderBottomColor: themeColors.border }]}>
        <MaterialIcons name="payment" size={22} color="#7A8B5A" />
        <Text style={[styles.menuText, { color: themeColors.menuText }]}>Pagamento</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuItem, { borderBottomColor: themeColors.border }]}>
        <Feather name="bell" size={22} color="#7A8B5A" />
        <Text style={[styles.menuText, { color: themeColors.menuText }]}>Notificações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuItem, { borderBottomColor: themeColors.border }]}>
        <MaterialIcons name="security" size={22} color="#7A8B5A" />
        <Text style={[styles.menuText, { color: themeColors.menuText }]}>Segurança</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.menuItem, { borderBottomColor: themeColors.border }]}>
        <Feather name="help-circle" size={22} color="#7A8B5A" />
        <Text style={[styles.menuText, { color: themeColors.menuText }]}>Ajuda</Text>
      </TouchableOpacity>

      <View style={[styles.menuItem, { borderBottomColor: themeColors.border }]}>
        <Feather name="eye" size={22} color="#7A8B5A" />
        <Text style={[styles.menuText, { color: themeColors.menuText }]}>Tema Escuro</Text>
        <Switch value={darkTheme} onValueChange={setDarkTheme} />
      </View>

      <TouchableOpacity style={[styles.menuItem, { marginTop: 20 }]} onPress={handleSignOut}>
        <MaterialIcons name="logout" size={22} color="red" />
        <Text style={[styles.menuText, { color: "red" }]}>Sair</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 90 },
  header: { alignItems: "center", marginBottom: 40 },
  welcomeText: { fontSize: 24, fontWeight: "bold" },
  userEmail: { fontSize: 16, marginTop: 5 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  menuText: { marginLeft: 15, fontSize: 16, flex: 1 },
});
