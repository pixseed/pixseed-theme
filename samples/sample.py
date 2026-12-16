def afficher(nom: str) -> str:
    if nom and not nom.isupper():
        return nom.capitalize()
    return nom or "Menthe"


def disponibles(stock: dict[str, int], minimum: int = 1) -> list[str]:
    return [afficher(nom) for nom, quantite in stock.items() if quantite >= minimum]


catalogue = {"menthe": 12, "basilic": 0}
for nom in disponibles(catalogue):
    print(f"Graine disponible : {nom}")
