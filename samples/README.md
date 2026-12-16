# Échantillons du thème PixSeed

Ouvre les fichiers dans VS Code avec le thème **PixSeed** actif. Vérifie le mode de langage dans la barre d’état. Les exemples se lisent directement dans l’éditeur. Le TSX utilise des déclarations locales pour la vérification des types. Le HTML conserve volontairement un attribut obsolète pour le test de coloration.

Pour lire la couleur exacte d’un token, place le curseur dessus et lance **Developer: Inspect Editor Tokens and Scopes**. Garde d’abord la coloration sémantique active pour tester le rendu habituel. Si elle applique une autre couleur, désactive-la temporairement pour vérifier la règle TextMate, puis rétablis ton réglage.

| Fichier | Exemple à parcourir | Tokens et rendu attendus |
| --- | --- | --- |
| [JavaScript](sample.js) | Filtre du stock et résumé interpolé | `this` turquoise `#56D5E7` et italique, dans `/[a-z\d]+/`, slashs et motif roses `#FF63B4`, crochets et `+` citron `#E9FF7D`. `typeof`, `void` et l’import dynamique bleus `#8296FF`. |
| [TypeScript](sample.ts) | Catalogue typé, destructuration et filtre | `Graine` bleu `#8296FF`, `afficher` citron `#E9FF7D`, `"Menthe"` turquoise atténué `#56D6E7AB`. |
| [TypeScript React](sample.tsx) | Cartes de graines, liste et rendu conditionnel | `article` rose `#FF63B4`, `className` menthe `#58E3BB` et italique, `SeedCard` dans la balise bleu `#8296FF`, clés `name` et `stock` bleu clair `#A2F5F9`, chaînes turquoise atténué `#56D6E7AB`, nombres et noms de fonctions citron `#E9FF7D`, `export` turquoise `#56D5E7`, gras, italique et souligné. |
| [CSS](sample.css) | Cartes, attribut d’état et grille responsive | `.seed-card` et `:hover` bleus `#8296FF`, `color` bleu clair `#A2F5F9`, `--accent` cyan pâle `#A2F5F9`, chaîne dans `url(…)` italique. |
| [SCSS](sample.scss) | Carte imbriquée et variantes générées depuis une map | `$accent` et `*` dans `2*3` menthe `#58E3BB`, `display` bleu clair `#A2F5F9`, `grid` citron `#E9FF7D`. |
| [Less](sample.less) | Mixin conditionnel et sélecteur parent | `#catalogue` bleu `#8296FF`, `color` bleu clair `#A2F5F9`, `grid` citron `#E9FF7D`. |
| [HTML](sample.html) | Catalogue avec attributs, entité et script intégré | `p` rose `#FF63B4`, `lang` menthe `#58E3BB` et italique, `&amp;` turquoise `#56D5E7`, `align` rouge `#FF6B6B`, `"center"` turquoise atténué `#56D6E7AB`, `const` violet `#E174FF` dans `script`. |
| [Handlebars](sample.hbs) | Boucle de cartes, attribut interpolé et état épuisé | `{{` et `}}` citron `#E9FF7D`. Désactive temporairement `editor.bracketPairColorization.enabled` si la colorisation des paires couvre la couleur du thème. |
| [C](sample.c) | Structure, pointeur et boucle de cumul | `"stddef.h"` bleu `#8296FF`, `42` citron `#E9FF7D`, `"PixSeed"` turquoise atténué `#56D6E7AB`. |
| [C++](sample.cpp) | Type, allocation, littéral personnalisé et assembleur | `new`, `delete` et `operator` violets `#E174FF`, `static_cast`, `sizeof` et `bitand` bleus `#8296FF`, `_graines` citron `#E9FF7D`, `nop` turquoise atténué `#56D6E7AB`. |
| [C#](sample.cs) | Enregistrement, tableau et affichage interpolé | `int` et `string` bleus `#8296FF` côté TextMate, `42` citron `#E9FF7D`. |
| [Go](sample.go) | Structure, slice et filtre avec `range` | `int`, `string` et `bool` bleus `#8296FF` côté TextMate, `"PixSeed"` turquoise atténué `#56D6E7AB`. |
| [Java](sample.java) | Héritage, collection générique et filtre du stock | `dev.pixseed` et `java.util.*` gris clair `#C9CDD6`, `class` et `extends` violets `#E174FF`, `Menthe` et `Plante` bleus `#8296FF`. |
| [Groovy](sample.groovy) | Map, closures et interpolation | `int` bleu `#8296FF`, `42` citron `#E9FF7D`. |
| [Ruby](sample.rb) | Classe sous un module, bloc et interpolation | `::` dans `PixSeed::Catalogue` bleu `#8296FF`. |
| [Lua](sample.lua) | Tables, fonction locale et filtre du stock | `nom` après le point dans `graine.nom` bleu `#8296FF`. |
| [PowerShell](sample.ps1) | Table de hachage, paramètre typé et formatage | `PSVersion` après le point citron `#E9FF7D`. Vérifie-le dans l’éditeur avec le mode PowerShell actif. |
| [CoffeeScript](sample.coffee) | Fonction fléchée, compréhension et interpolation | `prenom` dans `#{prenom}` bleu clair `#A2F5F9`, `Bonjour` turquoise atténué `#56D6E7AB`. |
| [Python](sample.py) | Annotations, dictionnaire et compréhension filtrée | `and` et `not` bleus `#8296FF`, `isupper` et `afficher` citron `#E9FF7D`, `"Menthe"` turquoise atténué `#56D6E7AB`. |
| [PHP](sample.php) | Fonction fléchée, tableau associatif et chaîne interpolée | `<?php` et `?>` turquoise `#56D5E7`, `PHP_EOL` blanc doux `#F1F1F4`. |
| [Markdown](sample.md) | Titre, liste, tableau et bloc JavaScript | Titre et texte gras roses `#FF63B4`, marqueur de citation bleu `#8296FF`, code en ligne citron `#E9FF7D`, URL italique et soulignée. |
| [Diff](sample.diff) | Remplacement d’une graine dans le catalogue | Ligne ajoutée bleue `#8296FF`, ligne supprimée rose `#FF63B4`. |
| [Journal](sample.log) | Ouverture, filtrage et alertes de stock | Choisis le mode **Log** si nécessaire. `info` cyan pâle `#A2F5F9`, `warn` citron `#E9FF7D`, `error` corail `#FF809D`, `debug` violet doux `#B48CFF`. |
| [Liste de rebase](git-rebase-todo) | Deux actions sur des commits | Mode **Git Rebase**. `pick` et `reword` cyan pâle `#A2F5F9`, identifiants de commits vert pâle `#A6F4B2`. |
| [Texte brut](sample.txt) | Occurrences textuelles répétées | Clique dans un `Menthe` sans le sélectionner. Les repères des occurrences dans la barre de droite sont turquoise semi-transparent `#56D5E799`. |
