---
ue: STI 2063
matiere: Probabilités et statistique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: cours
titre: L'essentiel du semestre
annee: 2025-2026
citation: La théorie des probabilités n'est, au fond, que le bon sens réduit au calcul.
auteur: Pierre-Simon de Laplace, Essai philosophique sur les probabilités (1814)
---

# Sujet

**Comment utiliser cette fiche :** elle résume les définitions, les lois et les méthodes à connaître. Entraîne-toi ensuite avec le TD n°1.

## 1. Espaces probabilisés

- Un modèle comporte un univers $\Omega$, des événements (une tribu) et une probabilité $P$ : $P(\Omega) = 1$, et $P$ est additive sur des événements incompatibles (dénombrablement).
- $P(\bar A) = 1 - P(A)$ et $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- **Probabilité conditionnelle :** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
- **Probabilités totales :** si $(B_i)$ est un système complet, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$.
- **Formule de Bayes :** $P(B_j \mid A) = \dfrac{P(A \mid B_j)\,P(B_j)}{\sum_i P(A \mid B_i)\,P(B_i)}$.
- **Indépendance :** $P(A \cap B) = P(A)\,P(B)$. Pour plus de deux événements, il faut l'indépendance **mutuelle** (toutes les sous-familles), pas seulement deux à deux.
- **Dénombrement :** $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ parties à $k$ éléments ; $\frac{n!}{(n-k)!}$ arrangements ; $n^k$ listes.

## 2. Variables aléatoires

- **Fonction de répartition :** $F(x) = P(X \le x)$, croissante, continue à droite, de limites 0 et 1.
- **Cas discret :** $E(X) = \sum x_k\,P(X = x_k)$. **Cas à densité :** $P(a \le X \le b) = \int_a^b f$, $\int f = 1$, $f = F'$ et $E(X) = \int x f(x)\,\mathrm{d}x$.
- **Transfert :** $E(g(X)) = \sum g(x_k)\,P(X = x_k)$ ou $\int g(x) f(x)\,\mathrm{d}x$.
- **Variance :** $V(X) = E(X^2) - E(X)^2$ ; $V(aX + b) = a^2 V(X)$ ; $\sigma = \sqrt{V}$.
- **Linéarité :** $E(X + Y) = E(X) + E(Y)$ toujours. Si $X$ et $Y$ sont **indépendantes**, $V(X + Y) = V(X) + V(Y)$ ; en général, il faut ajouter $2\operatorname{Cov}(X, Y)$, avec $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y)$.
- **Inégalités :** Markov, $P(X \ge a) \le \frac{E(X)}{a}$ pour $X \ge 0$ ; Bienaymé-Tchebychev, $P(|X - E(X)| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.

## 3. Lois usuelles

| Loi | Valeurs, loi | $E$ | $V$ |
|---|---|---|---|
| Bernoulli $\mathcal{B}(p)$ | $P(X = 1) = p$ | $p$ | $p(1 - p)$ |
| Binomiale $\mathcal{B}(n, p)$ | $\binom nk p^k (1 - p)^{n-k}$ | $np$ | $np(1 - p)$ |
| Géométrique $\mathcal{G}(p)$ | $(1 - p)^{k-1} p$, $k \ge 1$ | $\frac1p$ | $\frac{1 - p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
| Uniforme $\mathcal{U}[a, b]$ | $f = \frac{1}{b - a}$ sur $[a, b]$ | $\frac{a + b}{2}$ | $\frac{(b - a)^2}{12}$ |
| Exponentielle $\mathcal{E}(\lambda)$ | $f = \lambda e^{-\lambda x}$, $x \ge 0$ | $\frac1\lambda$ | $\frac{1}{\lambda^2}$ |
| Normale $\mathcal{N}(\mu, \sigma^2)$ | $f = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x - \mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |

- **Quand l'utiliser :**
  - binomiale : nombre de succès en $n$ essais indépendants ;
  - géométrique : rang du premier succès (sans mémoire) ;
  - Poisson : événements rares, ou approximation de $\mathcal{B}(n, p)$ si $n$ est grand, $p$ petit et $np$ modéré ;
  - exponentielle : durée de vie sans vieillissement (sans mémoire).
- **Centrer-réduire :** si $X \sim \mathcal{N}(\mu, \sigma^2)$, alors $Z = \frac{X - \mu}{\sigma} \sim \mathcal{N}(0, 1)$, et $P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)$. On a $\Phi(-z) = 1 - \Phi(z)$. **À retenir :** $P(|Z| \le 1{,}96) = 0{,}95$ et $P(|Z| \le 2{,}58) = 0{,}99$.

## 4. Théorèmes limites

- **Loi des grands nombres :** la moyenne $\bar X_n$ de $n$ variables indépendantes de même loi, d'espérance $\mu$, tend vers $\mu$.
- **Théorème central limite :** si de plus la variance $\sigma^2$ est finie, $\dfrac{\bar X_n - \mu}{\sigma / \sqrt n}$ suit approximativement la loi $\mathcal{N}(0, 1)$ pour $n$ grand (en pratique $n \ge 30$).
- **Approximation de la binomiale :** $\mathcal{B}(n, p) \approx \mathcal{N}(np, np(1 - p))$ si $np \ge 5$ et $n(1 - p) \ge 5$. On fait une **correction de continuité** : $P(X \le k) \approx \Phi\!\left(\frac{k + 0{,}5 - np}{\sqrt{np(1 - p)}}\right)$.

## 5. Statistique inférentielle

- **Estimateurs :** la moyenne empirique $\bar X$ estime $\mu$ sans biais ; $S^2 = \frac{1}{n - 1}\sum (X_i - \bar X)^2$ estime $\sigma^2$ sans biais ; la fréquence $\hat p$ estime $p$.
- **Intervalles de confiance au niveau $1 - \alpha$** (grands échantillons) :
$$\mu \in \left[\bar x \pm z_{\alpha/2}\frac{s}{\sqrt n}\right], \qquad p \in \left[\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p(1 - \hat p)}{n}}\right],$$
avec $z_{0{,}025} = 1{,}96$ pour 95 %. Pour un petit échantillon issu d'une loi normale de variance inconnue, on remplace $z$ par le quantile de Student à $n - 1$ degrés de liberté.
- **Démarche d'un test :**
  1. poser $H_0$ (égalité) et $H_1$ (unilatérale ou bilatérale) ;
  2. choisir la statistique de test et sa loi sous $H_0$ ;
  3. fixer le seuil $\alpha$ et la région de rejet ;
  4. calculer la valeur observée et conclure.

  La **$p$-valeur** est la probabilité, sous $H_0$, d'observer une valeur au moins aussi extrême ; on rejette $H_0$ si $p < \alpha$.
- **Erreurs :** le risque de première espèce $\alpha$ est le risque de rejeter $H_0$ à tort ; le risque de deuxième espèce $\beta$ est le risque de conserver $H_0$ à tort. Ne pas rejeter $H_0$ ne prouve pas qu'elle est vraie.

## 6. Pièges fréquents

- Confondre $P(A \mid B)$ et $P(B \mid A)$ : c'est le paradoxe du test de dépistage.
- Additionner des variances de variables non indépendantes.
- Oublier de centrer **et** réduire avant d'utiliser la table de $\Phi$.
- Utiliser $\sigma$ au lieu de $\frac{\sigma}{\sqrt n}$ pour la moyenne d'un échantillon.
