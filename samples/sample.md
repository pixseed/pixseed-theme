# Catalogue PixSeed

> Menthe et basilic

- **Menthe**, *basilic*, ~~romarin~~ et `graine.nom`
- [Documentation PixSeed](https://example.com)

## Stock de printemps

Le catalogue présente les graines **disponibles**, avec un seuil réglable.

| Graine | Stock |
| --- | ---: |
| Menthe | 12 |
| Basilic | 0 |

```js
const stock = { menthe: 12, basilic: 0 };

function nomsDisponibles(catalogue, minimum = 1) {
  // Ne garder que les lots disponibles.
  return Object.keys(catalogue).filter((nom) => catalogue[nom] >= minimum);
}

const titre = "Graines disponibles";
console.log(titre, nomsDisponibles(stock));
```
