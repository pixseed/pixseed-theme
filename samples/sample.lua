local graine = { nom = "Menthe" }
local label = graine.nom

local catalogue = {
    { nom = label, stock = 12 },
    { nom = "Basilic", stock = 0 }
}

local function disponibles(graines, minimum)
    local resultat = {}
    for _, entree in ipairs(graines) do
        if entree.stock >= minimum then
            table.insert(resultat, entree.nom)
        end
    end
    return resultat
end
