package dev.pixseed
import java.util.*

int count = 42
int[] counts = [1, 2]

def stock = [menthe: 12, basilic: 0]
def disponibles = stock.findAll { nom, quantite -> quantite > 0 }

disponibles.each { nom, quantite ->
    println "${nom} : ${quantite} graines"
}
