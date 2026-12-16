class Catalogue {
  constructor(config = { minimum: 1 }) {
    this.config = config;
  }

  lire() {
    return this.config;
  }
}

const motif = /[a-z\d]+/;
const MAX_SEEDS = 42;
const message = `Graines : ${MAX_SEEDS}`;

const graines = [
  { nom: "Menthe", stock: 12 },
  { nom: "Basilic", stock: 0 },
];

// Le catalogue n'affiche que les graines disponibles.
const { minimum } = new Catalogue().lire();
const disponibles = graines.filter(({ stock }) => stock >= minimum);
const resume = disponibles.map(({ nom, stock }) => `${nom} : ${stock}`);

const estUnCatalogue = new Catalogue() instanceof Catalogue;

const typeDuCatalogue = typeof graines;
const valeurIgnoree = void 0;

// Dans Node.js, charge l’outil d’inspection au moment de l’affichage.
async function afficherCatalogue() {
  const { inspect } = await import("node:util");
  console.log(message, inspect(resume));
}
