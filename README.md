# willemsworks.nl

Website van Paul Willems (WillemsWorks). Statische site op GitHub Pages, onderhouden vanuit Claude.
Ontwerp: A Studio Called Quest (origineel in Framer), in november 2026 nagebouwd als HTML/CSS.

## Structuur
- `index.html` — de one-pager
- `assets/styles.css` — alle opmaak (kleuren, fonts, componenten)
- `blog/index.html` — overzicht van alle artikelen (leest `blog/posts.json`)
- `blog/posts.json` — lijst van artikelen, nieuwste eerst: `{slug, titel, datum, intro}`
- `blog/_sjabloon.html` — sjabloon voor een nieuw artikel
- De GOV Library (repo `gov-library`) verschijnt automatisch onder `/bouwstenen/`

## Procedure nieuw artikel (vaste regel sinds 11 november 2026)
1. **Concept als markdown.** Elk nieuw artikel begint als `.md` in het Claude-project (`claude/BLOG-[Titel]_concept_v0_x.md`, nieuwe versie = nieuw bestand). Paul krijgt het bestand en reviewt daar.
2. **Niets op de site tijdens de conceptfase.** Geen HTML-pagina, geen regel in `posts.json`, geen links vanuit andere artikelen. Reden: de titel kan nog veranderen, en de slug (URL) volgt de titel. Een URL die al geïndexeerd is en later verandert, kost vindbaarheid.
3. **Plaatsen pas na akkoord.** Pas als Paul zegt "plaats het artikel" wordt de titel definitief, de slug vastgelegd en de pagina gebouwd (stappen hieronder). Daarna verandert de slug niet meer.
4. Publicatiedatum: een woensdagavond (20:00). Geantedateerde planning (11 nov 2026): NS 15 jul · vakantie-artikelen 5 aug, 26 aug, 16 sep (drie weken ertussen; Goeierikken en slechterikken, De markt en de supermarkt, Titanic — volgorde nog te bevestigen) · Sanquin 7 okt · banaan 4 nov · DENK-blog "Niet sneller, maar scherper" 10 jun (geplaatst 13 nov 2026; buiten het ritme, vast aan het seminar van 3 jun). Daarna (zelfde ritme, eerder in de tijd): 24 jun, 3 jun, 13 mei, 22 apr 2026 voor IKEA Museum, Het merk achter de CEO (Tesla), Matras/spijkerbroek en Vier jaar Hoomie — volgorde nog te bepalen; stevig bewerkt (eigen invalshoek + GOV-koppeling). Vier jaar Hoomie is op 25 december 2026 geplaatst met publicatiedatum woensdag 18 juni 2025 (drie weken voor IKEA Museum, 9 juli 2025).
5. Elk artikel krijgt het kader "Waar gaat dit over?" (zie `_sjabloon.html`): het verhaal in de ik-vorm zonder de conclusie weg te geven, het idee erachter, en drie thema's. Geen losse intro meer onder de titel.
6. Links vanuit andere artikelen ("Lees ook") komen er pas bij het plaatsen bij.

## Nieuw artikel plaatsen
1. Kopieer `blog/_sjabloon.html` naar `blog/[slug].html` en vul alle [PLAATSHOUDERS] in
2. Voeg bovenaan `blog/posts.json` een regel toe
3. Het artikel op de site is de bron (canonical). Substack krijgt een kortere, afgeleide versie met link hierheen.

## Nog te doen vóór livegang
- `noindex`-regel verwijderen uit `index.html` en `blog/index.html`
- `CNAME`-bestand met `www.willemsworks.nl` toevoegen en DNS omzetten

## Afspraken blog (8 november 2026)
- Nieuwe artikelen: volledig artikel op de site (canonical), Substack krijgt een kortere afgeleide versie met link hierheen, LinkedIn-posts zonder link.
- Eerste artikel: "Mijn tante en de banaan".
- Daarna de bestaande Substack-artikelen één voor één overzetten, **stevig bewerkt**: eigen invalshoek, koppeling met het GOV-doc erachter (expliciet of impliciet) en een korte terugblik. Daardoor is de site-versie een eigen stuk en mag hij de bron zijn. Elk overgezet artikel is meteen een toets of de GOV-koppeling klopt.
- Boekingen blijven via Bookable lopen (geen Calendly).

## Thumbnails in de bloglijst
`posts.json` heeft een optioneel veld `beeld` (pad naar een afbeelding in de repo, bijv. `/blog/img/slug.jpg`). Zonder beeld toont de kaart het WillemsWorks-logo op donkerpaars. Een Getty-embed kan niet als thumbnail dienen; alleen eigen of gelicenseerde beelden.

## Vaste regel: privacy van kinderen (11 november 2026)
Geen namen van Pauls kinderen op de site. In artikelen staat "mijn dochter" of "onze dochter". Het persoonlijke zit in de details, niet in de naam. Reden (Paul): "het gaat hier niet om mij maar om haar."

## Livegang (voorbereid 11 november 2026, branch `livegang`)
In deze branch staat alles klaar; `main` blijft preview tot de livegang.
- noindex verwijderd (behalve `_sjabloon.html` en `404.html`)
- `CNAME` (www.willemsworks.nl), `sitemap.xml`, `robots.txt`, `404.html`
- canonical/og-tags op home en blogoverzicht; BlogPosting-gegevens (JSON-LD) per artikel
Bij de livegang: `livegang` mergen naar `main`, daarna GitHub-domeininstelling, Hostnet-DNS (MX ongemoeid), Framer-domein loskoppelen, HTTPS aan, Search Console + sitemap indienen.
Nieuwe artikelen na de livegang: JSON-LD-blok meenemen en sitemap.xml bijwerken.

## Meten en privacy (30 november 2026)
- `assets/analytics.js` staat op elke pagina (ook de bouwstenen): cookiemelding, Google Analytics alleen na akkoord, Cloudflare Web Analytics zonder cookies.
- `privacy.html` moet kloppen met wat het script doet. Nieuwe externe dienst op de site? Pas de privacypagina aan.
- Lettertypen en beelden staan lokaal in `assets/`; geen externe bronnen meer toevoegen.

## Algemene voorwaarden (2 december 2026)
- `voorwaarden.html` en `privacy.html`: tweetalig NL/EN met taalschakelaar (`assets/lang.js`, keuze in localStorage `ww-lang`; de cookiemelding in `assets/analytics.js` volgt die taal). Stijl: blok "Juridische pagina's" in `assets/styles.css` (hero met verloop, kaarten per artikel).
- Voorwaarden: WillemsWorks Beheer B.V. v1.3; privacy v1.1. Versie en datum staan bovenaan in de hero van beide pagina's. Link "Voorwaarden" staat in de footer van elke pagina; nieuwe pagina's uit `blog/_sjabloon.html` krijgen die vanzelf.
- Wijzigt de tekst? Versienummer en datum bovenaan en onderaan de pagina bijwerken; oude versies bewaren in de projectkennis.

## Beeldcredits (Unsplash)
- ns-perron-den-haag.jpg — Koos de Boer (https://unsplash.com/photos/_sa1HvG4Nqw)
- sanquin-donatie-arm.jpg — Nils Huenerfuerst (https://unsplash.com/photos/S6xwgXRpg3U)
- banaan-ducttape.jpg — Brando Makes Branding (https://unsplash.com/photos/93UoSouP04o) (artikel, thumbnail en deelafbeelding; vervangt sinds 13 nov 2026 de Getty-embed)
- denk-podium-paul.jpg (+ -thumb) — foto DenkProducties uit de handout van Extreme Time Management met AI (3 jun 2026), uitsnede
- etm-visual-recap.jpg (in de tekst; -thumb ongebruikt) — visual recap Monique van Rooyen (Movaro) voor DenkProducties, uit de handout van Extreme Time Management met AI (3 jun 2026)
- picnic-bezorger.jpg (+ -thumb) — foto Picnic (bezorger met krat). Geplaatst met bronvermelding "Foto: Picnic" op verzoek van Paul (13 nov 2026); toestemming van Picnic niet gevraagd.
- cite-de-la-mer-affiche.jpg (+ -thumb) — campagnebeeld La Cité de la Mer, Cherbourg. Geplaatst met bronvermelding "Beeld: La Cité de la Mer, Cherbourg" op verzoek van Paul (21 dec 2026); toestemming van het museum niet gevraagd.
- hoomie-hero.jpg (+ -thumb), hoomie-abc-huisje.jpg, hoomie-offerte-getekend.jpg, hoomie-welkom.jpg, hoomie-busje.jpg, hoomie-gesprek.jpg — illustraties van Floris Deerenberg (A Studio Called Quest), verantwoordelijk voor merk- en huisstijl van Hoomie. Geplaatst in "Vier jaar Hoomie" met credit onder het laatste beeld.
- hoomie-installateur-ipad.jpg, hoomie-copilot.jpg — beelden van Hoomie zelf, gebruik akkoord van Paul (24 dec 2026).
- hoomie-plieger-plant.jpg — illustratie van Floris Deerenberg met de logo's van Plieger Groep en Hoomie. Geplaatst op verzoek van Paul (24 dec 2026); toestemming van Plieger Groep niet gevraagd.
- tesla-logo-regendruppels.jpg (+ -thumb) — Birk Enwald (https://unsplash.com/photos/hd28VWcitOU)
- tesla-jan-voorwiel.jpg — eigen foto Paul Willems (in de tekst van "Het merk achter de CEO")
- peugeot-305-break-brochure.jpg (+ -thumb) — brochure Peugeot, jaren tachtig, bijgesneden. Geplaatst met bronvermelding op verzoek van Paul (25 dec 2026); toestemming van Peugeot niet gevraagd.
- peugeot-205t16-e-t16.jpg — beeld van de Peugeot-site, bijgesneden. Geplaatst met bronvermelding op verzoek van Paul (25 dec 2026); toestemming niet gevraagd.
- renault-espace-oud-nieuw.jpg — Newmobility.news, met AI gemaakt op basis van afbeeldingen van Renault. Geplaatst met bronvermelding en link op verzoek van Paul (25 dec 2026); toestemming niet gevraagd.
- peugeot-304-305-inruil.jpg — eigen foto, familiearchief Paul Willems (hero van "De beste achterbank om te dromen van een plek achter het stuur")
