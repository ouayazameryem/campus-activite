import { StyleSheet, Text, View, Pressable } from "react-native";
import{Link} from "expo-router";
export default function Informations() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>À propos</Text>
      <Text style={styles.texte}>Campus Activites - FSA Ouarzazate</Text>
      <Text style={styles.texte}>Projet pédagogique IAIL S5</Text>
      <Text style={styles.note}>Toutes les données sont locales.</Text>
      <Link href="/activites/999 asChald>
        <Pressable styles={styles.testBtn}>
           <Text style={{color: "white"}}>Tester détail inconnu (id 999)</Text>
        </Pressable>
    </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 14 },
  titre: { fontSize: 23, color: "#011331", fontWeight: "bold" },
  texte: { fontSize: 16, color: "#7d7a7e" },
  note: { marginTop: 10, color: "#460df0" },
  testBtn: {backgroundColor: "red", padding: 14, borderRadius: 10, marginTop: 20, alignItems: "center",},
});
