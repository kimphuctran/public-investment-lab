# Responsible AI in higher education

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

Kim Duc Tran · Thi Anh Dao Nguyen · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Can students gain AI skills while course oversight falls behind?

Students check AI-generated designs against specifications. Faculty build the same checks into assessment rubrics. Compare what each group sustains when both receive the same training opportunities.

[Run this lab](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/) · [Download the standalone lab](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/experiments/responsible-ai-education/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*  
Kim Duc Tran, Thi Anh Dao Nguyen and Kim Phuc Tran · **Under review** · [SSRN preprint](https://doi.org/10.2139/ssrn.7571959)

[![Capability in student work and programme assessment in the interactive lab](preview.webp)](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/)

### Research origins

In **2021**, Kim Phuc Tran chaired the development of an AI and Data Science engineering programme at Dong A University. This study follows how students practise verification and how faculty build the same practice into assessment.

## A first experiment

Start with uneven uptake and raise opportunities to 100%. Can faculty practice grow? Restore the original settings and identify the first faculty integration setting that produces growth.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Student practice | Programme assessment | Capability gap | Interpretation |
|---|---:|---:|---:|---|
| Uneven uptake | 52.0 pts | 25.3 pts | 26.7 pts | The two groups follow different paths |
| Coordinated practice | 52.0 pts | 46.7 pts | 5.3 pts | Both groups build capability |
| Overloaded programme | 33.6 pts | 30.4 pts | 3.2 pts | Both groups lose capability |

Student capability grows and programme capability declines. Each group needs uptake times opportunity above 0.50 to exceed its initial 40 points.

## Research question and assumptions

The paper models capability with an upper bound. This exercise uses a simpler, unbounded equation to compare two groups. It explores how access to relevant AI training, uptake in everyday work and barriers to responsible use jointly shape capability over time.

```text
R = χI / (D + 0.20)   •   dC/dt = 4R − 0.10C
```

| Input | Range | Initial value |
|---|---:|---:|
| Learning opportunities | 0–100 % | 80 % |
| Student practice | 0–100 % | 85 % |
| Faculty integration | 0–100 % | 35 % |
| Shared barriers | 0–100 % | 30 % |

Use fractions for opportunity I, uptake χ and barriers D. Students apply checks in their work. Faculty embed checks in assessment, representing institutional practice. Barriers such as workload and unclear rules affect both groups. The offset 0.20 keeps the denominator positive.

Each capability index C starts at 40 points. With fixed inputs it approaches 40R, so a readiness ratio R above one implies growth from the starting level. The indices can exceed 100. They are hypothetical trajectories for two groups, unsuitable for grading students or ranking institutions.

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

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
