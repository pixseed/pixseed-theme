int count = 42;
int[] counts = { 1, 2 };
string label = "PixSeed";

var graines = new[] { new Graine("Menthe", count), new Graine("Basilic", 0) };
foreach (var graine in graines)
{
    if (graine.Stock > 0)
        System.Console.WriteLine($"{label} : {graine.Nom} ({graine.Stock})");
}

record Graine(string Nom, int Stock);
