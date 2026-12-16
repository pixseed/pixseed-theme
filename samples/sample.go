package pixseed

var count int = 42
var label string = "PixSeed"
var ready bool = true

type Graine struct {
	nom   string
	stock int
}

func filtrer(graines []Graine, minimum int) []Graine {
	var disponibles []Graine
	for _, graine := range graines {
		if graine.stock >= minimum {
			disponibles = append(disponibles, graine)
		}
	}
	return disponibles
}
