import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ACTIVITES } from "../../data/activites";
export default function Detailactivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const activite = ACTIVITES.find((a) => a.id === id);

  function revenir() {
    if (router.canGoBack()) router.back();
    else router.replace("/activites" as any);
  }
  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Pressable onPress={revenir} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const estComplete = activite.restantes === 0;

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>{activite.nom}</Text>
      <Text style={styles.texte}> : {activite.categorie}</Text>
      <Text style={styles.texte}>capacite : {activite.capacite}</Text>
      <Text style={styles.texte}>Inscrits : {activite.inscrits}</Text>
      <Text style={styles.texte}>Places restantes : {activite.restantes}</Text>
      <Text style={styles.texte}>
        Statut : {estComplete ? "Complète" : "Disponible"}
      </Text>
      <Pressable onPress={revenir} style={styles.bouton}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 16, backgroundColor: "#fff" },
  titre: { fontSize: 24, fontWeight: "bold", color: "#00235C" },
  texte: { fontSize: 16, color: "#4C5360" },
  bouton: {
    padding: 14,
    borderRadius: 10,
    marginTop: 18,
    backgroundColor: "#003796",
  },
  boutonTexte: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
