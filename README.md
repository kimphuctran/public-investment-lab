# Public investment and review capacity

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Does releasing unused funding put more AI services into operation?

A public fund co-finances 20 AI pilots. Each installed service needs a current qualification. Compare two rules for unused commitments as reviewers clear the queue and some qualifications lapse.

[Run this lab](https://kimphuctran.github.io/public-investment-lab/) · [Download the standalone lab](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Public investment under revocable qualification: Co-financing, commitment release and review capacity*  
Kim Phuc Tran · **Under review**

[![Qualified services under two settlement rules in the interactive lab](preview.webp)](https://kimphuctran.github.io/public-investment-lab/)

### Research origins

The starting point is Kim Phuc Tran’s work evaluating research and innovation projects in Wallonia, which began in **2020**. The study asks what happens after an award. How many services can stay in operation when their authorisation needs periodic review?

## A first experiment

In the first scenario, reduce review capacity to one slot and compare the two qualification curves. Restore five slots, set the lapse rate to zero and explain when unused commitments affect service.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Funds released | Active with release | Extra service | Interpretation |
|---|---:|---:|---:|---|
| Release matters | 12.00 | 10.30 | 46.45 | Release increases cumulative service |
| Short of reviewers | 12.00 | 5.72 | 0 | Review slots limit service under both rules |
| Full matching payment | 0 | 4.34 | 0 | Full matching leaves no funds to release |

Of 15.20 installed equivalents, 4.38 operate in quarter 12 with funds locked and 10.30 with release. Free funds left under release total 0 units.

## Research question and assumptions

Public investment under revocable qualification separates installed capacity from usable service. This simplified cohort illustrates how contingent commitments and review capacity jointly affect service over time.

The [public investment research archive](https://github.com/kimphuctran/ai-investment-qualification) contains the original model and replication material. The small scenario here uses its own assumptions.

```text
Reviews = min(slots, free funds, installed − still qualified)   ·   Active = still qualified + reviews
```

| Input | Range | Initial value |
|---|---:|---:|
| Initial public budget | 40–120 units | 60 units |
| Partner contribution | 0–100 % | 40 % |
| Reviews per quarter | 0–12 slots | 5 slots |
| Qualification lapse | 0–40 % | 15 % |

The fund reserves 40 units up front. Each pilot receives one unit plus a match equal to the partner fraction e, so 20(1 − e) units remain unused. They become available in quarter 1 under release or stay locked for all 12 quarters. Installed capacity is assumed to be 12 + 8e in both cases.

All services start unqualified. Each quarter a fixed fraction of prior qualifications lapses before review. One review costs one unit and qualifies one service. Fractional service equivalents represent a divisible cohort. This illustration fixes contributions and omits strategic responses, delivery shocks and new awards.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Related experiments in this repository

- [Responsible AI in higher education](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/) · Can students gain AI skills while course oversight falls behind? [Source and assumptions](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education)  
  Related manuscript · [*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education#related-manuscript)  
  Kim Duc Tran, Thi Anh Dao Nguyen and Kim Phuc Tran

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
