package dev.pixseed;
import java.util.*;

class Plante {}
class Menthe extends Plante {
    int count = 42;
    int[] counts = { 1, 2 };
}

public
static

class Catalogue {
    private final Map<String, Integer> stock = Map.of("Menthe", 12, "Basilic", 0);

    List<String> disponibles(int minimum) {
        List<String> noms = new ArrayList<>();
        for (var entree : stock.entrySet()) {
            if (entree.getValue() >= minimum) {
                noms.add(entree.getKey());
            }
        }
        return noms;
    }
}
