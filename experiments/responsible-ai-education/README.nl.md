# Verantwoorde AI in het hoger onderwijs

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

Kim Duc Tran · Thi Anh Dao Nguyen · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Kunnen studenten hun AI-vaardigheden verbeteren terwijl het toezicht op vakken achterblijft?

Studenten toetsen door AI gemaakte ontwerpen aan de specificaties. Docenten nemen dezelfde controles op in hun beoordelingsrubrieken. Vergelijk wat beide groepen volhouden bij gelijke opleidingsmogelijkheden.

[Open het lab](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/experiments/responsible-ai-education/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*  
Kim Duc Tran, Thi Anh Dao Nguyen en Kim Phuc Tran · **In beoordeling** · [Preprint op SSRN](https://doi.org/10.2139/ssrn.7571959)

[![Vaardigheden in studentenwerk en toetsing binnen de opleiding](preview.webp)](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=nl)

### Achtergrond van het onderzoek

In **2021** leidde Kim Phuc Tran de ontwikkeling van een ingenieursopleiding in AI en datawetenschap aan Dong A University. Dit onderzoek volgt hoe studenten leren verifiëren en hoe docenten diezelfde vaardigheid beoordelen.

## Een eerste experiment

Begin met ongelijke toepassing en verhoog de leermogelijkheden naar 100%. Kan de praktijk van docenten verbeteren? Herstel de begininstellingen en zoek het eerste integratieniveau van docenten dat tot groei leidt.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Oefening door studenten | Toetsing binnen de opleiding | Vaardigheidsverschil | Interpretatie |
|---|---:|---:|---:|---|
| Ongelijke toepassing | 52.0 pt | 25.3 pt | 26.7 pt | De twee groepen volgen verschillende trajecten |
| Afgestemde toepassing | 52.0 pt | 46.7 pt | 5.3 pt | Beide groepen bouwen vaardigheden op |
| Overbelast programma | 33.6 pt | 30.4 pt | 3.2 pt | Beide groepen verliezen vaardigheden |

De vaardigheid van studenten groeit en die van de opleiding daalt. Voor elke groep moet toepassing maal leermogelijkheden boven 0.50 liggen om de oorspronkelijke 40 punten te overtreffen.

## Onderzoeksvraag en aannames

In het artikel heeft de bekwaamheid een bovengrens. Hier vergelijken we twee groepen met een eenvoudiger vergelijking zonder die grens. We onderzoeken samen de invloed van toegang tot relevante AI-opleidingen, toepassing in het dagelijks werk en belemmeringen voor verantwoord gebruik.

```text
R = χI / (D + 0.20)   •   dC/dt = 4R − 0.10C
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Leermogelijkheden | 0–100 % | 80 % |
| Oefening door studenten | 0–100 % | 85 % |
| Integratie door docenten | 0–100 % | 35 % |
| Gedeelde belemmeringen | 0–100 % | 30 % |

Druk leermogelijkheden I, toepassing χ en belemmeringen D uit als fracties. Studenten voeren de controles uit in hun werk. Docenten verwerken ze in de beoordeling, als voorbeeld van de praktijk binnen de instelling. Werkdruk en onduidelijke regels hinderen beide groepen. De toevoeging van 0,20 houdt de noemer positief.

Elke vaardigheidsindex C begint op 40 punten. Bij vaste invoer nadert de index 40R. Een gereedheidsverhouding R boven één betekent dus groei ten opzichte van het beginniveau. De indices kunnen boven 100 uitkomen. Deze fictieve trajecten voor twee groepen zijn ongeschikt om studenten te beoordelen of instellingen te rangschikken.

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

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
