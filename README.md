# Lillys oppskrifter

Nettside: https://lilly.rath.no/

## Ny oppskrift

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

## Se nettsiden på egen maskin

Installer [Hugo](https://gohugo.io/installation/) og kjør `hugo server`.

For å sjekke oppskriftene før hver commit, kjør dette én gang:

```bash
git config core.hooksPath .githooks
```

Den samme sjekken kjøres alltid når nettsiden publiseres, også når du redigerer på github.com.
