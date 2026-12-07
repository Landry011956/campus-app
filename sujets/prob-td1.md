---
ue: STI 2063
matiere: Probabilités et statistique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: td
num: 1
titre: Probabilités, variables aléatoires, estimation et tests
annee: 2025-2026
citation: La théorie des probabilités n'est, au fond, que le bon sens réduit au calcul.
auteur: Pierre-Simon de Laplace, Essai philosophique sur les probabilités (1814)
---

# Sujet

**Objectifs :** appliquer la formule de Bayes, reconnaître et manipuler les lois usuelles, utiliser une densité, approcher une loi par la loi normale, construire un intervalle de confiance et mener un test.

**Valeurs utiles de la fonction de répartition $\Phi$ de la loi $\mathcal{N}(0, 1)$ :** $\Phi(0{,}67) \approx 0{,}749$ ; $\Phi(1{,}28) \approx 0{,}900$ ; $\Phi(1{,}645) \approx 0{,}950$ ; $\Phi(1{,}73) \approx 0{,}958$ ; $\Phi(1{,}96) \approx 0{,}975$ ; $\Phi(2{,}33) \approx 0{,}990$.

## Exercice 1 — Dépistage et formule de Bayes

Une maladie touche 2 % d'une population. Un test de dépistage est positif chez 95 % des malades, et chez 5 % des personnes saines (faux positifs).

1. Quelle est la probabilité qu'une personne prise au hasard ait un test positif ?
2. Une personne a un test positif. Quelle est la probabilité qu'elle soit malade ? Commenter.

## Exercice 2 — Attendre le premier six

On lance un dé équilibré jusqu'à obtenir un 6. On note $X$ le nombre de lancers effectués.

1. Déterminer la loi de $X$. Vérifier que $\sum_k P(X = k) = 1$.
2. Calculer $E(X)$ et $V(X)$.
3. Calculer $P(X > n)$ et montrer que $P(X > n + m \mid X > n) = P(X > m)$. Interpréter.

## Exercice 3 — Loi binomiale et loi de Poisson

1. Un QCM comporte 20 questions, chacune avec 4 réponses dont une seule est juste. Un étudiant répond au hasard. Soit $X$ le nombre de bonnes réponses. Donner la loi de $X$, son espérance, sa variance et $P(X = 0)$.
2. Une machine produit 1 % de pièces défectueuses. On prélève un lot de 200 pièces. Par quelle loi peut-on approcher le nombre $Y$ de pièces défectueuses ? Calculer de façon approchée $P(Y = 0)$ et $P(Y \le 2)$.

## Exercice 4 — Variable à densité

Soit $f(x) = c\,x(1 - x)$ si $x \in [0, 1]$ et $f(x) = 0$ sinon.

1. Déterminer $c$ pour que $f$ soit une densité de probabilité.
2. Déterminer la fonction de répartition $F$ de $X$.
3. Calculer $E(X)$, $V(X)$ et $P\!\left(X \le \frac13\right)$.

## Exercice 5 — Durée de vie exponentielle

La durée de vie $T$ (en heures) d'une ampoule suit une loi exponentielle de moyenne 1 000 h.

1. Donner le paramètre $\lambda$ et la densité de $T$.
2. Calculer $P(T > 1\,500)$.
3. L'ampoule fonctionne depuis 1 000 h. Quelle est la probabilité qu'elle fonctionne encore 1 500 h de plus ? Commenter.

## Exercice 6 — Loi normale

Les notes d'un examen suivent une loi $\mathcal{N}(10, 3^2)$.

1. Quelle proportion d'étudiants obtient au moins 12/20 ?
2. Quelle note minimale faut-il pour être dans les 10 % meilleurs ?

## Exercice 7 — Théorème central limite

On lance 100 fois un dé équilibré et on note $S$ la somme des points.

1. Calculer $E(S)$ et $V(S)$.
2. Estimer $P(S \ge 380)$ à l'aide du théorème central limite (avec correction de continuité).

## Exercice 8 — Intervalles de confiance

1. Sur un échantillon de 100 étudiants, la moyenne d'un devoir est $\bar x = 12{,}4$ et l'écart-type corrigé est $s = 2{,}5$. Donner un intervalle de confiance à 95 % de la moyenne $\mu$.
2. Dans un sondage auprès de 400 étudiants, 160 se disent favorables à un nouveau planning. Donner un intervalle de confiance à 95 % de la proportion $p$ de favorables.

## Exercice 9 — Test sur une moyenne

Un fabricant affirme que ses batteries durent en moyenne 12 h. Sur 64 batteries testées, on mesure $\bar x = 11{,}3$ h et $s = 2{,}4$ h. Au seuil de 5 %, peut-on affirmer que la durée moyenne est inférieure à 12 h ? Donner la $p$-valeur.

# Corrigé

## Exercice 1

On note $M$ l'événement « malade » et $T$ l'événement « test positif ». On a $P(M) = 0{,}02$, $P(T \mid M) = 0{,}95$ et $P(T \mid \bar M) = 0{,}05$.

**1.** Par la formule des probabilités totales :
$$P(T) = 0{,}95 \times 0{,}02 + 0{,}05 \times 0{,}98 = 0{,}019 + 0{,}049 = \boxed{0{,}068}.$$

**2.** Par la formule de Bayes :
$$P(M \mid T) = \frac{P(T \mid M)\,P(M)}{P(T)} = \frac{0{,}019}{0{,}068} \approx \boxed{0{,}28}.$$
**Commentaire :** seulement 28 % des personnes positives sont malades. La maladie est rare : les faux positifs, pris parmi 98 % de personnes saines, sont plus nombreux que les vrais positifs. C'est pourquoi un test positif doit être confirmé par un second examen.

## Exercice 2

**1.** Les lancers sont indépendants, et chacun donne 6 avec probabilité $p = \frac16$. $X = k$ signifie $k - 1$ échecs puis un succès :
$$P(X = k) = \left(\frac56\right)^{k-1} \frac16, \qquad k \ge 1.$$
$X$ suit la **loi géométrique** $\mathcal{G}\!\left(\frac16\right)$, et $\sum_{k \ge 1} \frac16 \left(\frac56\right)^{k-1} = \frac16 \cdot \frac{1}{1 - 5/6} = 1$.

**2.** Pour $\mathcal{G}(p)$ : $E(X) = \frac1p = \boxed{6}$ et $V(X) = \frac{1 - p}{p^2} = \frac{5/6}{1/36} = \boxed{30}$.

**3.** $X > n$ signifie « $n$ échecs » : $P(X > n) = \left(\frac56\right)^n$. Alors
$$P(X > n + m \mid X > n) = \frac{P(X > n + m)}{P(X > n)} = \left(\frac56\right)^m = P(X > m).$$
**Interprétation :** la loi géométrique est **sans mémoire**. Le dé ne « se souvient » pas des échecs passés : après 10 lancers sans 6, on attend encore 6 lancers en moyenne.

## Exercice 3

**1.** Il y a 20 épreuves indépendantes de succès $p = \frac14$ : $X \sim \mathcal{B}\!\left(20, \frac14\right)$.
$$E(X) = np = 5, \qquad V(X) = np(1 - p) = 3{,}75, \qquad P(X = 0) = \left(\frac34\right)^{20} \approx 0{,}0032.$$

**2.** $n = 200$ est grand, $p = 0{,}01$ est petit et $np = 2$ : on approche la loi $\mathcal{B}(200\,;\,0{,}01)$ par la **loi de Poisson** $\mathcal{P}(2)$.
$$P(Y = 0) \approx e^{-2} \approx 0{,}135, \qquad P(Y \le 2) \approx e^{-2}\left(1 + 2 + \frac{2^2}{2}\right) = 5e^{-2} \approx 0{,}677.$$

## Exercice 4

**1.** $f \ge 0$ impose $c \ge 0$, et
$$\int_0^1 c\,x(1 - x)\,\mathrm{d}x = c\left(\frac12 - \frac13\right) = \frac{c}{6} = 1, \quad\text{donc}\quad \boxed{c = 6}.$$

**2.** $F(x) = 0$ si $x < 0$ ; $F(x) = \int_0^x 6t(1 - t)\,\mathrm{d}t = 3x^2 - 2x^3$ si $0 \le x \le 1$ ; $F(x) = 1$ si $x > 1$.

**3.** La densité est symétrique par rapport à $\frac12$, donc $E(X) = \frac12$. Puis
$$E(X^2) = 6\int_0^1 (x^3 - x^4)\,\mathrm{d}x = 6\left(\frac14 - \frac15\right) = \frac{3}{10}, \qquad V(X) = \frac{3}{10} - \frac14 = \boxed{\frac{1}{20}}.$$
$$P\!\left(X \le \tfrac13\right) = F\!\left(\tfrac13\right) = \frac39 - \frac{2}{27} = \frac{7}{27} \approx 0{,}259.$$

## Exercice 5

**1.** $E(T) = \frac1\lambda = 1\,000$, donc $\lambda = 10^{-3}\ \text{h}^{-1}$, et la densité est $f(t) = \lambda e^{-\lambda t}$ pour $t \ge 0$.

**2.** $P(T > t) = e^{-\lambda t}$, donc $P(T > 1\,500) = e^{-1{,}5} \approx \boxed{0{,}223}$.

**3.** $P(T > 2\,500 \mid T > 1\,000) = \dfrac{e^{-2{,}5}}{e^{-1}} = e^{-1{,}5} \approx 0{,}223$, comme à la question 2.
**Commentaire :** la loi exponentielle est **sans mémoire** (c'est la version continue de l'exercice 2). Elle modélise des composants qui ne s'usent pas et tombent en panne « par accident ». Pour une pièce qui vieillit, on utilise d'autres lois, comme celle de Weibull.

## Exercice 6

On pose $Z = \dfrac{X - 10}{3} \sim \mathcal{N}(0, 1)$.

**1.** $P(X \ge 12) = P\!\left(Z \ge \frac23\right) = 1 - \Phi(0{,}67) \approx 1 - 0{,}749 = \boxed{0{,}251}$, soit environ un étudiant sur quatre.

**2.** On cherche $x$ tel que $P(X \ge x) = 0{,}10$, c'est-à-dire $\Phi\!\left(\frac{x - 10}{3}\right) = 0{,}90$. Donc $\frac{x - 10}{3} = 1{,}28$ et $x = 10 + 3 \times 1{,}28 \approx \boxed{13{,}8}$.

## Exercice 7

**1.** Pour un lancer $D$ : $E(D) = \frac{1 + \dots + 6}{6} = 3{,}5$, $E(D^2) = \frac{91}{6}$ et $V(D) = \frac{91}{6} - \frac{49}{4} = \frac{35}{12}$. Les lancers sont indépendants :
$$E(S) = 350, \qquad V(S) = 100 \times \frac{35}{12} \approx 291{,}7, \qquad \sigma_S \approx 17{,}08.$$

**2.** Par le TCL, $S$ suit approximativement la loi $\mathcal{N}(350, 17{,}08^2)$. $S$ ne prend que des valeurs entières, d'où la correction de continuité : $P(S \ge 380) = P(S \ge 379{,}5)$.
$$P(S \ge 380) \approx 1 - \Phi\!\left(\frac{379{,}5 - 350}{17{,}08}\right) = 1 - \Phi(1{,}73) \approx \boxed{0{,}042}.$$

## Exercice 8

**1.** $n = 100$ est grand : l'intervalle à 95 % est $\bar x \pm 1{,}96\,\dfrac{s}{\sqrt n}$, avec $\frac{s}{\sqrt n} = 0{,}25$ :
$$12{,}4 \pm 0{,}49, \qquad \text{soit} \qquad \boxed{[11{,}91\ ;\ 12{,}89]}.$$

**2.** $\hat p = \frac{160}{400} = 0{,}4$. L'intervalle est $\hat p \pm 1{,}96\sqrt{\dfrac{\hat p(1 - \hat p)}{n}}$, avec $\sqrt{\frac{0{,}24}{400}} \approx 0{,}0245$ :
$$0{,}40 \pm 0{,}048, \qquad \text{soit} \qquad \boxed{[0{,}352\ ;\ 0{,}448]}.$$
Les conditions $n\hat p \ge 5$ et $n(1 - \hat p) \ge 5$ sont largement vérifiées.

## Exercice 9

**Hypothèses :** $H_0 : \mu = 12$ contre $H_1 : \mu < 12$ (test unilatéral à gauche). Sous $H_0$, comme $n = 64$ est grand,
$$Z = \frac{\bar X - 12}{s / \sqrt n} \approx \mathcal{N}(0, 1).$$
**Statistique observée :** $z = \dfrac{11{,}3 - 12}{2{,}4 / 8} = \dfrac{-0{,}7}{0{,}3} \approx -2{,}33$.

**Région de rejet au seuil 5 % :** $z < -1{,}645$. Comme $-2{,}33 < -1{,}645$, **on rejette $H_0$** : au risque de 5 %, la durée moyenne est inférieure à 12 h.

**$p$-valeur :** $P(Z \le -2{,}33) = 1 - \Phi(2{,}33) \approx 0{,}01$. On rejetterait $H_0$ pour tout seuil supérieur à 1 %.
