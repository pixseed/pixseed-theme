interface Graine {
  nom: string;
}

enum Saison { Printemps }

function afficher(graine: Graine): string {
  return graine.nom;
}

const saison = Saison.Printemps;
const nom = afficher({ nom: "Menthe" });

type Lot = Graine & { stock: number; saison: Saison };

const catalogue: readonly Lot[] = [
  { nom: "Menthe", stock: 12, saison: Saison.Printemps },
  { nom: "Basilic", stock: 0, saison: Saison.Printemps },
];

function filtrer(lots: readonly Lot[], minimum = 1): Lot[] {
  return lots.filter(({ stock }) => stock >= minimum);
}

const disponibles = filtrer(catalogue).map(({ nom }) => nom);
