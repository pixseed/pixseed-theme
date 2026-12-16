function SeedCard({ name }: { name: string }) {
  return <article className="seed-card">{name}</article>;
}

export const catalogue = <SeedCard name="Menthe" />;

const graines = [
  { name: "Menthe", stock: 12 },
  { name: "Basilic", stock: 0 },
];

export function Catalogue() {
  return (
    <section aria-label="Catalogue">
      <h2>Graines disponibles</h2>
      {graines.map(({ name, stock }) => (
        <div key={name} data-stock={stock}>
          {stock > 0 ? <SeedCard name={name} /> : <small>Épuisé</small>}
        </div>
      ))}
    </section>
  );
}
