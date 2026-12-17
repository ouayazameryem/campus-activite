import { useLocalSearchParams } from "expo-router";
import { FlatList, View } from "react-native";
import { CarteActivite } from "../../components/CarteActivite";
import { ACTIVITES } from "../../data/activites";

export default function Activites() {
  const { categorie, disponibles } = useLocalSearchParams();

  const liste = ACTIVITES.filter((a) => {
    if (
      categorie &&
      a.categorie.toLowerCase() !== String(categorie).toLowerCase()
    ) {
      return false;
    }
    if (disponibles === "1" && a.restantes === 0) {
      return false;
    }
    return true;
  });

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
      />
    </View>
  );
}
