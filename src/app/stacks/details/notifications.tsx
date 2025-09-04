import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../../lib/supabase";
import { ArrowLeft } from "phosphor-react-native";

export default function Notifications() {
  const router = useRouter();
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    async function loadReservations() {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) return;

      const { data, error } = await supabase
        .from("reservations")
        .select("*")
        .eq("user_id", authData.user.id)
        .order("created_at", { ascending: false });

      if (error) console.error(error);
      else setReservations(data);
    }

    loadReservations();
  }, []);

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <ArrowLeft size={28} color="#6B4F3E" weight="bold" />
        </Pressable>
        <Text style={styles.headerTitle}>Notificações</Text>
      </View>

      {/* Lista de notificações */}
      <ScrollView contentContainerStyle={{ paddingVertical: 10 }}>
        {reservations.length > 0 ? (
          reservations.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.cardTitle}>Sua reserva</Text>
              <Text>Check-in: {item.check_in}</Text>
              <Text>Check-out: {item.check_out}</Text>
              <Text>Hóspedes: {item.guests}</Text>
              <Text>Preço Total: R$ {item.total_price}</Text>
              <Text style={styles.date}>
                Criado em: {new Date(item.created_at).toLocaleString()}
              </Text>
            </View>
          ))
        ) : (
          <Text style={{ textAlign: "center", color: "#9C6B4D", marginTop: 20 }}>
            Nenhuma notificação encontrada.
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5", paddingHorizontal: 20, paddingTop: 50 },
  header: { flexDirection: "row", alignItems: "center", gap: 15, marginBottom: 20 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: "#6B4F3E" },
  card: { backgroundColor: "#E8D9C5", padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: "#D4B999" },
  cardTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 5, color: "#6B4F3E" },
  date: { marginTop: 8, fontSize: 12, color: "#7A8C5E" },
});
