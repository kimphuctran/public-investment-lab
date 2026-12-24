# Investissement public et capacité d’évaluation

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Libérer les crédits inutilisés permet-il de mettre davantage de services d’IA en activité ?

Un fonds public cofinance 20 projets pilotes d’IA. Chaque service installé doit avoir une qualification en cours de validité. Comparez deux règles de gestion des engagements inutilisés à mesure que les évaluateurs traitent les dossiers en attente et que certaines qualifications expirent.

[Ouvrir le laboratoire](https://kimphuctran.github.io/public-investment-lab/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*Public investment under revocable qualification: Co-financing, commitment release and review capacity*  
Kim Phuc Tran · **En cours d’évaluation**

[![Services qualifiés selon deux règles de règlement](preview.webp)](https://kimphuctran.github.io/public-investment-lab/?lang=fr)

### Origine de la recherche

Depuis **2020**, Kim Phuc Tran évalue des projets de recherche et d’innovation en Wallonie. Après l’attribution des financements, combien de services peuvent rester opérationnels si leur autorisation doit être réexaminée périodiquement ?

## Première expérience

Dans le premier scénario, réduisez la capacité à une évaluation et comparez les deux courbes de qualification. Revenez à cinq créneaux, fixez le taux d’expiration à zéro et expliquez quand les engagements inutilisés influent sur le service.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Crédits libérés | Actifs après libération | Service supplémentaire | Interprétation |
|---|---:|---:|---:|---|
| Libération décisive | 12.00 | 10.30 | 46.45 | La libération augmente le service cumulé |
| Évaluateurs insuffisants | 12.00 | 5.72 | 0 | Les créneaux d’évaluation limitent le service dans les deux cas |
| Abondement intégral | 0 | 4.34 | 0 | L’abondement intégral ne laisse aucun crédit à libérer |

Sur 15.20 équivalents installés, 4.38 fonctionnent au trimestre 12 lorsque les crédits sont bloqués et 10.30 lorsqu’ils sont libérés. Dans ce dernier cas, il reste 0 unités disponibles.

## Question de recherche et hypothèses

L’investissement public sous qualification révocable distingue capacité installée et service utilisable. Ce groupe simplifié illustre l’effet conjoint des engagements conditionnels et de la capacité d’évaluation sur le service au fil du temps.

Les [archives de recherche sur l’investissement public](https://github.com/kimphuctran/ai-investment-qualification) contiennent le modèle initial et les ressources de réplication. Le scénario présenté ici adopte ses propres hypothèses.

```text
Reviews = min(slots, free funds, installed − still qualified)   ·   Active = still qualified + reviews
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Budget public initial | 40–120 units | 60 units |
| Contribution du partenaire | 0–100 % | 40 % |
| Évaluations par trimestre | 0–12 créneaux | 5 créneaux |
| Expiration des qualifications | 0–40 % | 15 % |

Le fonds réserve d’emblée 40 unités. Chaque projet reçoit une unité plus un abondement égal à la fraction e apportée par le partenaire. Il reste donc 20(1 − e) unités inutilisées. Elles sont libérées au trimestre 1 ou restent bloquées pendant les 12 trimestres. La capacité installée vaut par hypothèse 12 + 8e dans les deux cas.

Aucun service n’est qualifié au départ. Chaque trimestre, une fraction fixe des qualifications antérieures expire avant l’évaluation. Une évaluation coûte une unité et qualifie un service. Les fractions d’équivalents de service représentent un ensemble divisible. Cet exemple fixe les contributions et exclut les réactions stratégiques, les aléas de livraison et les nouvelles attributions.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Expériences associées dans ce dépôt

- [IA responsable dans l’enseignement supérieur](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=fr) · Les étudiants peuvent-ils progresser en IA alors que le suivi des enseignements prend du retard ? [Code et hypothèses](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education)  
  Manuscrit associé · [*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*](https://github.com/kimphuctran/public-investment-lab/tree/master/experiments/responsible-ai-education#related-manuscript)  
  Kim Duc Tran, Thi Anh Dao Nguyen et Kim Phuc Tran

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
