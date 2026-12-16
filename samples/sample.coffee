prenom = "Menthe"
message = "Bonjour #{prenom}"

stock = {menthe: 12, basilic: 0}

disponibles = (minimum = 1) ->
  for nom, quantite of stock when quantite >= minimum
    "#{nom} : #{quantite} graines"

console.log message, disponibles().join(", ")
