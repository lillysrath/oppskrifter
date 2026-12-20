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

## Jobbe på Mac med VS Code og GitHub Desktop

Gjør dette én gang:

1. I GitHub Desktop: **File → Clone Repository**, og velg `oppskrifter`.
2. Velg **Repository → Open in Visual Studio Code**.
3. I VS Code: **Terminal → New Terminal**. Kjør disse to linjene (den første krever [Homebrew](https://brew.sh)):

   ```bash
   brew install hugo
   git config core.hooksPath .githooks
   ```

Slik legger du til en oppskrift:

1. Trykk **Fetch origin** og eventuelt **Pull origin** i GitHub Desktop, så du har siste versjon.
2. Kopier `example-recipe.md` til en kategorimappe i VS Code, gi den nytt navn og skriv oppskriften.
3. Vil du se nettsiden først, kjør `hugo server` i terminalen og åpne adressen den viser. Stopp med Ctrl+C.
4. Skriv en kort beskrivelse i GitHub Desktop, og trykk **Commit to main** og så **Push origin**.

Oppskriftene sjekkes når du trykker **Commit**. Er noe feil, får du beskjed om hvilken fil det gjelder og hva som mangler.
Den samme sjekken kjøres alltid når nettsiden publiseres, også når du redigerer på github.com.
