# IA responsable dans l’enseignement supérieur

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

Kim Duc Tran · Thi Anh Dao Nguyen · [Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)

## Les étudiants peuvent-ils progresser en IA alors que le suivi des enseignements prend du retard ?

Les étudiants vérifient la conformité des conceptions proposées par l’IA au cahier des charges. Les enseignants intègrent les mêmes vérifications dans leurs grilles d’évaluation. Comparez les pratiques que chaque groupe maintient à possibilités de formation égales.

[Ouvrir le laboratoire](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/public-investment-lab/raw/refs/heads/master/experiments/responsible-ai-education/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*From AI literacy to responsible AI capability in higher education: Institutional conditions, human agency, and a testable framework*  
Kim Duc Tran, Thi Anh Dao Nguyen et Kim Phuc Tran · **En cours d’évaluation** · [Prépublication sur SSRN](https://doi.org/10.2139/ssrn.7571959)

[![Compétences dans les travaux étudiants et l’évaluation du programme](preview.webp)](https://kimphuctran.github.io/public-investment-lab/experiments/responsible-ai-education/?lang=fr)

### Origine de la recherche

En **2021**, Kim Phuc Tran a dirigé la conception d’une formation d’ingénieur en IA et science des données à l’université Dong A. Cette recherche suit la pratique de la vérification chez les étudiants et son intégration à l’évaluation par les enseignants.

## Première expérience

Partez d’une adoption inégale et portez les possibilités de formation à 100 %. La pratique des enseignants peut-elle progresser ? Revenez aux paramètres initiaux et repérez le premier niveau d’intégration par les enseignants qui entraîne une progression.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Pratique des étudiants | Évaluation du programme | Écart de compétence | Interprétation |
|---|---:|---:|---:|---|
| Adoption inégale | 52.0 pts | 25.3 pts | 26.7 pts | Les deux groupes suivent des trajectoires différentes |
| Pratique coordonnée | 52.0 pts | 46.7 pts | 5.3 pts | Les deux groupes progressent |
| Programme surchargé | 33.6 pts | 30.4 pts | 3.2 pts | Les deux groupes perdent en compétence |

La compétence des étudiants progresse et celle du programme diminue. Pour chaque groupe, le produit adoption × possibilités de formation doit dépasser 0.50 pour franchir le niveau initial de 40 points.

## Question de recherche et hypothèses

L’article impose une borne supérieure à la capacité. Cet exercice compare deux groupes à l’aide d’une équation plus simple, sans cette borne. Il étudie les effets conjoints de l’accès aux formations pertinentes en IA, de leur application au quotidien et des obstacles à un usage responsable.

```text
R = χI / (D + 0.20)   •   dC/dt = 4R − 0.10C
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Possibilités de formation | 0–100 % | 80 % |
| Pratique des étudiants | 0–100 % | 85 % |
| Intégration par les enseignants | 0–100 % | 35 % |
| Freins communs | 0–100 % | 30 % |

Exprimez en fractions les possibilités I, l’adoption χ et les freins D. Les étudiants appliquent les vérifications dans leurs travaux. Les enseignants les intègrent à l’évaluation, ce qui représente la pratique institutionnelle. La charge de travail et les règles floues freinent les deux groupes. Le décalage de 0,20 maintient le dénominateur positif.

Chaque indice de compétence C commence à 40 points. À paramètres constants, il tend vers 40R. Un rapport de préparation R supérieur à un indique donc une progression par rapport au départ. Les indices peuvent dépasser 100. Ces trajectoires fictives de deux groupes ne conviennent ni à la notation des étudiants ni au classement des établissements.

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

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
