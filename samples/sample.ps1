$version = $PSVersionTable.PSVersion
$label = "PixSeed"

$stock = @{
    Menthe = 12
    Basilic = 0
}

function Get-GrainesDisponibles {
    param([int]$Minimum = 1)
    foreach ($graine in $stock.GetEnumerator()) {
        if ($graine.Value -ge $Minimum) {
            "{0} : {1} graines" -f $graine.Key, $graine.Value
        }
    }
}
