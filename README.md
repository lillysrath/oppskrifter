# Lillys oppskrifter

Nettside: https://lilly.rath.no/

## Ny oppskrift på github.com

1. Åpne [`example-recipe.md`](example-recipe.md) og kopier innholdet.
2. Gå til en kategori i [`recipes/`](recipes), for eksempel `middag`. Velg **Add file → Create new file**.
3. Gi filen et navn som slutter på `.md`, for eksempel `taco.md`. Lim inn og skriv oppskriften.
4. Velg **Commit changes**. Nettsiden oppdateres etter et minutt eller to.

## Bilde

Last opp et bilde i samme mappe som oppskriften, med samme navn: `taco.jpg` hører til `taco.md`.
Bildet må være JPG, PNG eller WebP. Det trenger ikke å gjøres mindre først.

Alle kan se filene her, og mobilbilder kan inneholde stedet de ble tatt. Fjern posisjonen før du laster opp.

## Kategorier

Hver mappe i `recipes/` er en kategori. Lag en ny mappe ved å skrive `smaretter/navn.md` som filnavn i `recipes/`.
Navn og rekkefølge på nettsiden styres i [`categories.yaml`](categories.yaml).

## Hvis nettsiden ikke oppdateres

Se under **Actions**. Feilmeldingen forteller hvilken fil som må rettes. Den forrige versjonen av nettsiden blir liggende så lenge.

## Ny oppskrift på Mac med VS Code

1. Åpne mappen `oppskrifter` i VS Code.
2. Kopier `example-recipe.md` til en kategorimappe, for eksempel `recipes/middag`. Gi den nytt navn og skriv oppskriften. Dra inn et bilde med samme navn hvis du har et.
3. Vil du se nettsiden først, velg **Terminal → Run Task → Vis nettsiden**. Den åpnes i nettleseren og oppdateres når du lagrer filen.
4. Åpne **Source Control** (grenikonet til venstre), skriv en kort melding, for eksempel `Ny oppskrift: taco`, og trykk **Commit & Sync**. Nettsiden oppdateres etter et minutt eller to.

Oppskriftene sjekkes når du trykker på knappen. Er noe feil, stopper den og viser hvilken fil det gjelder og hva som mangler. **Show Command Output** viser alle feilene. Rett dem og trykk på knappen igjen.

Den samme sjekken kjøres alltid når nettsiden publiseres, også når du redigerer på github.com.

GitHub Desktop fungerer også: trykk **Fetch origin**, skriv en melding, **Commit to main** og **Push origin**.

### Første gang på en ny Mac

Åpne VS Code, velg **Clone Git Repository** og lim inn `https://github.com/lillysrath/oppskrifter.git`.
Velg så **Terminal → New Terminal** og kjør disse to linjene (den første krever [Homebrew](https://brew.sh)):

```bash
brew install hugo
git config core.hooksPath .githooks
```

VS Code ber deg logge inn på GitHub i nettleseren første gang du publiserer.
