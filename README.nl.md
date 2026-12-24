# Overheidsinvesteringen en beoordelingscapaciteit

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Komen er meer AI-diensten in gebruik als ongebruikte middelen vrijkomen?

Een overheidsfonds financiert mee aan 20 AI-proefprojecten. Elke geïnstalleerde dienst vereist een geldige kwalificatie. Vergelijk twee regels voor ongebruikte toezeggingen terwijl beoordelaars de wachtrij afwerken en kwalificaties verlopen.

[Open het lab](https://kimphuctran.github.io/public-investment-lab/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*Public investment under revocable qualification: Co-financing, commitment release and review capacity*  
Kim Phuc Tran · **In beoordeling**

[![Gekwalificeerde diensten bij twee afrekenregels](preview.webp)](https://kimphuctran.github.io/public-investment-lab/?lang=nl)

### Achtergrond van het onderzoek

Kim Phuc Tran evalueert sinds **2020** onderzoeks- en innovatieprojecten in Wallonië. Hoeveel diensten kunnen na de toekenning van middelen operationeel blijven wanneer de toestemming periodiek moet worden herzien?

## Een eerste experiment

Verlaag in het eerste scenario de capaciteit naar één beoordeling en vergelijk beide kwalificatiecurven. Herstel vijf plaatsen, zet het verval op nul en leg uit wanneer ongebruikte toezeggingen de dienstverlening beïnvloeden.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Vrijgegeven middelen | Actief bij vrijgave | Extra dienstverlening | Interpretatie |
|---|---:|---:|---:|---|
| Vrijgave maakt verschil | 12.00 | 10.30 | 46.45 | Vrijgave verhoogt de totale dienstverlening |
| Te weinig beoordelaars | 12.00 | 5.72 | 0 | Beoordelingsplaatsen beperken de dienstverlening bij beide regels |
| Volledige aanvullende bijdrage | 0 | 4.34 | 0 | Bij volledige aanvulling zijn er geen middelen meer om vrij te geven |

Van de 15.20 geïnstalleerde equivalenten zijn er 4.38 actief in kwartaal 12 bij geblokkeerde middelen en 10.30 bij vrijgave. Na vrijgave resteren 0 vrije eenheden.

## Onderzoeksvraag en aannames

Bij overheidsinvesteringen met intrekbare kwalificaties verschilt geïnstalleerde capaciteit van bruikbare dienstverlening. Deze vereenvoudigde groep laat zien hoe voorwaardelijke toezeggingen en beoordelingscapaciteit samen de dienstverlening door de tijd heen beïnvloeden.

Het [onderzoeksarchief over publieke investeringen](https://github.com/kimphuctran/ai-investment-qualification) bevat het oorspronkelijke model en de materialen voor replicatie. Het scenario hier heeft eigen aannames.

```text
Reviews = min(slots, free funds, installed − still qualified)   ·   Active = still qualified + reviews
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Oorspronkelijk overheidsbudget | 40–120 units | 60 units |
| Partnerbijdrage | 0–100 % | 40 % |
| Beoordelingen per kwartaal | 0–12 plaatsen | 5 plaatsen |
| Kwalificatieverval | 0–40 % | 15 % |

Het fonds reserveert vooraf 40 eenheden. Elk proefproject krijgt één eenheid plus een aanvulling gelijk aan de partnerfractie e. Daardoor blijven 20(1 − e) eenheden ongebruikt. Ze komen in kwartaal 1 vrij of blijven alle 12 kwartalen geblokkeerd. In beide gevallen veronderstellen we een geïnstalleerde capaciteit van 12 + 8e.

Geen enkele dienst is bij aanvang gekwalificeerd. Elk kwartaal vervalt vóór beoordeling een vast deel van de bestaande kwalificaties. Eén beoordeling kost één eenheid en kwalificeert één dienst. Gebroken dienstequivalenten stellen een deelbare groep voor. Het voorbeeld houdt bijdragen constant en laat strategische reacties, leveringsschokken en nieuwe toekenningen buiten beschouwing.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Verwante experimenten in deze repository

- [Verantwoorde AI in het hoger onderwijs](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=nl) · Kunnen studenten hun AI-vaardigheden verbeteren terwijl het toezicht op vakken achterblijft? [Broncode en aannames](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education)  
  Bijbehorend manuscript · [*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education#related-manuscript)  
  Kim Duc Tran, Thi Anh Dao Nguyen en Kim Phuc Tran

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
