---
ue: STI 2073
matiere: Séries et intégrales
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: cours
titre: L'essentiel du semestre
annee: 2025-2026
citation: Lisez Euler, lisez Euler, c'est notre maître à tous.
auteur: Pierre-Simon de Laplace, rapporté par Guglielmo Libri (Journal des savants, 1846)
---

# Sujet

**Comment utiliser cette fiche :** elle résume les définitions, les critères et les méthodes à connaître. Entraîne-toi ensuite avec le TD n°1.

## 1. Séries numériques

- $\sum u_n$ **converge** si la suite des sommes partielles $S_N = \sum_{n \le N} u_n$ a une limite finie. **Condition nécessaire :** $u_n \to 0$ (sinon, divergence grossière).
- **Références :** la série géométrique $\sum q^n$ converge si et seulement si $|q| < 1$, de somme $\frac{1}{1 - q}$ ; la série de **Riemann** $\sum \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$ ; la série de **Bertrand** $\sum \frac{1}{n^\alpha (\ln n)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$.
- **Séries à termes positifs :**
  - comparaison : $0 \le u_n \le v_n$ ;
  - équivalents : $u_n \sim v_n$ avec $v_n \ge 0$ donne la même nature ;
  - négligeabilité : $u_n = O(v_n)$ ;
  - comparaison série-intégrale pour $f$ positive et décroissante.
- **D'Alembert :** si $\frac{u_{n+1}}{u_n} \to \ell$, la série converge pour $\ell < 1$, diverge pour $\ell > 1$, et l'on ne peut pas conclure pour $\ell = 1$. **Cauchy :** même chose avec $\sqrt[n]{u_n} \to \ell$.
- **Convergence absolue :** si $\sum |u_n|$ converge, alors $\sum u_n$ converge. La réciproque est fausse : $\sum \frac{(-1)^n}{n}$ converge sans converger absolument (semi-convergence).
- **Critère des séries alternées :** si $u_n = (-1)^n a_n$ avec $a_n$ décroissante de limite nulle, la série converge et $|R_n| \le a_{n+1}$.
- **Méthode pour un terme de signe variable :** faire un développement asymptotique jusqu'à obtenir un reste absolument convergent. Les équivalents ne suffisent pas.

## 2. Intégrales généralisées

- $\int_a^{b} f$, avec $f$ continue sur $[a, b[$, **converge** si $\lim_{x \to b} \int_a^x f$ existe et est finie.
- **Références :**
  - $\int_1^{+\infty} \frac{\mathrm{d}t}{t^\alpha}$ converge si et seulement si $\alpha > 1$ ;
  - $\int_0^1 \frac{\mathrm{d}t}{t^\alpha}$ converge si et seulement si $\alpha < 1$ ;
  - $\int_0^{+\infty} e^{-\lambda t}\,\mathrm{d}t$ converge si et seulement si $\lambda > 0$ ;
  - $\int_0^1 \ln t\,\mathrm{d}t = -1$.
- Pour $f \ge 0$, on dispose des mêmes outils que pour les séries : comparaison, équivalents, $O$.
- **Absolue convergence :** si $\int |f|$ converge, alors $\int f$ converge. Exemple de semi-convergence : $\int_0^{+\infty} \frac{\sin t}{t}\,\mathrm{d}t = \frac\pi2$.
- Les **intégrations par parties** et les **changements de variable** ($C^1$ et bijectifs) se font sur un segment $[a, x]$, puis l'on passe à la limite. On peut aussi les faire directement si tous les termes convergent.
- **Fonction Gamma :** $\Gamma(x) = \int_0^{+\infty} t^{x-1} e^{-t}\,\mathrm{d}t$ pour $x > 0$ ; $\Gamma(x + 1) = x\,\Gamma(x)$, $\Gamma(n + 1) = n!$ et $\Gamma\!\left(\frac12\right) = \sqrt\pi$.

## 3. Suites et séries de fonctions

- **Convergence simple :** $f_n(x) \to f(x)$ pour chaque $x$. **Convergence uniforme :** $\|f_n - f\|_\infty = \sup_x |f_n(x) - f(x)| \to 0$.
- **Méthode :** calculer (ou majorer) $\sup |f_n - f|$, souvent en étudiant les variations de $f_n - f$. Pour **nier** la convergence uniforme, exhiber des points $x_n$ tels que $|f_n(x_n) - f(x_n)| \not\to 0$.
- **Théorèmes de transfert** (sur un intervalle $I$) :
  - si les $f_n$ sont **continues** et convergent uniformément, la limite est continue ;
  - **intégration :** convergence uniforme sur un **segment** $[a, b]$, alors $\int_a^b f_n \to \int_a^b f$ ;
  - **dérivation :** si $(f_n)$ converge simplement et si $(f_n')$ converge uniformément, alors $f$ est $C^1$ et $f' = \lim f_n'$.
- **Séries de fonctions :** la convergence **normale** ($\sum \|u_n\|_\infty < +\infty$) entraîne la convergence uniforme, qui entraîne la convergence simple. Pour les séries alternées, on obtient souvent la convergence uniforme par la majoration du reste.
- En pratique, on montre la convergence normale **sur tout segment** (ou sur $[a, +\infty[$) inclus dans le domaine, puis l'on conclut à la continuité sur tout le domaine.

## 4. Séries entières

- **Rayon de convergence** $R$ de $\sum a_n x^n$ : la série converge absolument pour $|x| < R$ et diverge grossièrement pour $|x| > R$. Au bord, il faut une étude au cas par cas.
- **Calcul :** si $\left|\frac{a_{n+1}}{a_n}\right| \to \ell$, alors $R = \frac1\ell$. On peut aussi comparer à une série connue.
- **Propriétés :** sur $]-R, R[$, la somme est $C^\infty$, se dérive et s'intègre terme à terme, avec le **même rayon**. De plus, $a_n = \frac{f^{(n)}(0)}{n!}$.
- **Développements usuels :**

| Fonction | Développement | Rayon |
|---|---|---|
| $\dfrac{1}{1 - x}$ | $\sum x^n$ | 1 |
| $e^x$ | $\sum \dfrac{x^n}{n!}$ | $+\infty$ |
| $\cos x$, $\sin x$ | $\sum \dfrac{(-1)^n x^{2n}}{(2n)!}$, $\sum \dfrac{(-1)^n x^{2n+1}}{(2n+1)!}$ | $+\infty$ |
| $\ln(1 + x)$ | $\sum_{n \ge 1} \dfrac{(-1)^{n-1} x^n}{n}$ | 1 |
| $\arctan x$ | $\sum \dfrac{(-1)^n x^{2n+1}}{2n+1}$ | 1 |
| $(1 + x)^\alpha$ | $\sum \dfrac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!}\,x^n$ | 1 (si $\alpha \notin \mathbb{N}$) |

- **Méthodes de sommation :**
  - reconnaître un développement usuel ;
  - dériver ou intégrer $\sum x^n$ (par exemple $\sum n x^n = \frac{x}{(1 - x)^2}$) ;
  - utiliser les éléments simples pour une fraction rationnelle ;
  - poser une équation différentielle vérifiée par la somme.

## 5. Pièges fréquents

- Utiliser un **équivalent** pour une série de signe non constant : voir l'exemple $\ln\!\left(1 + \frac{(-1)^n}{\sqrt n}\right)$ du TD.
- Intervertir limite et intégrale avec une simple convergence simple.
- Oublier l'étude **au bord** du disque de convergence.
- Écrire $\int_0^{+\infty} (f - g) = \int_0^{+\infty} f - \int_0^{+\infty} g$ alors que les deux intégrales divergent.
