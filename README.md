# Grammantarkka

Opiskelijaprojekti elintarvike-etikettien lukemisesta, proteiinitiheydestä ja voimaharjoittelusta laihdutuksen aikana. Sivusto on tehty pelkällä HTML:llä ja CSS:llä, eikä siinä ole JavaScriptiä.

## Sivut

| Tiedosto | Sisältö |
| --- | --- |
| `index.html` | Etusivu: ravintosisältöetiketti, energian jakauma ja sivuston osastot |
| `ravinto.html` | Energia, proteiini, rasva ja hiilihydraatit, etiketin sanasto, pakkausten väitteet ja usein kysytyt |
| `tuotteet.html` | 25 tuotteen vertailu proteiinitiheyden mukaan, suodatin ja ostoslista |
| `treeni.html` | Viikkorytmi, kaksoisprogressio, toistoalueet, toistovara, turvallisuus ja tekniikka |
| `reseptit.html` | Neljä reseptiä ravintoarvoineen |
| `tietoa.html` | Toteutus, lähteet, vastuuvapaus ja palautelomake |
| `kiitos.html` | Palautelomakkeen kiitossivu |

## Kansiorakenne

```
grammantarkka/
├── index.html, ravinto.html, tuotteet.html, treeni.html,
│   reseptit.html, tietoa.html, kiitos.html
├── css/tyyli.css        kaikki tyylit
├── img/                 logo, kuvakkeet ja reseptikuvat (SVG)
├── .htmlhintrc          HTMLHint-säännöt
├── .stylelintrc.json    Stylelint-säännöt (stylelint-config-standard)
├── .vscode/             suositellut laajennukset ja asetukset
└── package.json         tarkistuskomennot
```

## HTML:n ja CSS:n tarkistus VS Codessa

1. Avaa kansio VS Codessa. Asenna laajennukset **HTMLHint** ja **Stylelint**, kun VS Code ehdottaa niitä.
2. Asenna [Node.js](https://nodejs.org/), jos sitä ei vielä ole.
3. Avaa terminaali kansiossa ja aja:

   ```
   npm install --save-dev htmlhint stylelint stylelint-config-standard
   ```

   Stylelint-laajennus ei sisällä Stylelintiä, vaan käyttää projektiin asennettua versiota. Siksi asennus tarvitaan.
4. Avaa jokainen HTML-tiedosto ja `css/tyyli.css`. Problems-paneelin (Ctrl + Shift + M) pitäisi olla tyhjä.
5. Saman tarkistuksen voi ajaa komentoriviltä: `npm run tarkista`. Kuvakaappaus tuloksesta sopii raporttiin.

### W3C-validaattorit (vapaaehtoinen)

- **HTML** ([validator.w3.org](https://validator.w3.org/)): sivujen pitäisi mennä läpi ilman virheitä.
- **CSS** ([jigsaw.w3.org](https://jigsaw.w3.org/css-validator/)): validaattori ei tunne kaikkia uusia CSS-ominaisuuksia. Se voi merkitä virheeksi tai varoitukseksi esimerkiksi `color-scheme`, `accent-color`, mediakyselyjen vertailumuodon `(width >= 56em)`, `:has()`- ja `:popover-open`-valitsimet sekä selainkohtaiset meter-pseudoelementit (`::-webkit-meter-bar`, `::-moz-meter-bar`). Ne ovat tarkoituksellisia ja toimivat nykyselaimissa. Mainitse ne raportissa, jos ajat jigsaw-tarkistuksen.

## Julkaisu

Kaikki polut ovat suhteellisia, joten kansion voi julkaista sellaisenaan mille tahansa palvelimelle. Käytä opettajan ohjeistamaa palvelinta. Jos sellaista ei ole, GitHub Pages on ilmainen:

1. Luo GitHubiin uusi julkinen repositorio ja lataa kansion sisältö sinne (ei `node_modules`-kansiota).
2. Avaa repositorion **Settings → Pages**, valitse lähteeksi **Deploy from a branch**, haara `main` ja kansio `/ (root)`.
3. Sivusto on muutaman minuutin päästä osoitteessa `https://käyttäjänimi.github.io/repositorion-nimi/`.

## Ennen palautusta

- Vaihda `Etunimi Sukunimi` omaksi nimeksesi kaikkien sivujen alatunnisteeseen. VS Codessa se onnistuu kerralla: Ctrl + Shift + H.
- Avaa sivusto puhelimella ja tietokoneella ja kokeile valikko, tuotesuodatin ja lomake.

## Selaintuki

Sivusto toimii Chromen, Edgen, Firefoxin ja Safarin nykyversioissa. Mobiilivalikko käyttää HTML:n popover-ominaisuutta, jota tukevat vuoden 2024 jälkeen julkaistut selainversiot.
