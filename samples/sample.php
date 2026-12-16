<?php

function afficher(string $nom): string {
    return $nom . PHP_EOL;
}

function disponibles(array $stock, int $minimum = 1): array {
    return array_filter($stock, fn (int $quantite): bool => $quantite >= $minimum);
}

$catalogue = ["Menthe" => 12, "Basilic" => 0];
foreach (disponibles($catalogue) as $nom => $quantite) {
    echo afficher("$nom : $quantite");
}
?>
