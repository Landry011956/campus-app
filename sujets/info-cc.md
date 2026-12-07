---
ue: STI 1021
matiere: Informatique 1 : introduction à l'algorithmique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: cc
annee: 2025-2026
citation: L'optimisation prématurée est la source de tous les maux.
auteur: Donald Knuth, Structured Programming with go to Statements (1974)
---

# Sujet

## Question 1 — Démarche algorithmique

Donner les principales étapes de la démarche de conception et de réalisation d'un algorithme.

## Question 2 — Types élémentaires

Définir, pour un type élémentaire, les notions d'amplitude, de précision locale et de taille.

## Question 3 — Représentation en C

Donner le nombre de bits utilisés pour représenter, en langage C, les types de données suivants : `int`, `long`, `double`.

## Question 4 — Débordement d'amplitude

Expliquer, à l'aide d'un exemple, les conséquences possibles d'un débordement d'amplitude.

## Question 5 — Triangle

Étant donnés trois entiers $a$, $b$ et $c$, proposer un algorithme qui permet de savoir si ces trois entiers définissent un triangle. Chacun doit être strictement inférieur à la somme des deux autres, et tous doivent pouvoir être des longueurs de côtés.

## Question 6 — Calcul d'une suite

Soit la suite définie par $U_{n+1} = -1 + 13\,U_n$, avec $U_0 = \dfrac{1}{12}$. Proposer un programme qui retourne $U_n$ pour $n$ donné.

## Question 7 — Racine carrée

Proposer un algorithme de fonction qui calcule la racine carrée d'un réel positif $x$ donné. La racine de $x$ est la limite de la suite
$$U_{n+1} = \frac{U_n^2 + x}{2\,U_n}, \qquad U_0 = \frac{x}{2}.$$

## Question 8 — Opérations en Java ou en C

Quels sont les résultats des opérations suivantes en Java ou en C ?
$$Y = (1/2)*3, \qquad Y = 1*3/2, \qquad Y = 1*(3/2), \qquad Y = 1.0*3/2.$$

## Question 9 — Suite de Fibonacci

On considère la suite $U_{n+2} = U_{n+1} + U_n$. Proposer un algorithme de fonction qui calcule $U_n$ en $O(n)$.

## Question 10 — Addition de réels

Donner un exemple montrant que l'addition de réels n'est pas associative en informatique.

## Question 11 — Puissance rapide

Proposer un algorithme qui calcule $x^n$ en $O(\ln n)$, où $x$ est un réel et $n$ un entier.

# Corrigé

## Question 1

1. **Analyse du problème :** identifier précisément les données (entrées), les résultats attendus (sorties) et les contraintes.
2. **Spécification :** énoncer formellement ce que doit faire l'algorithme (préconditions et postconditions).
3. **Conception :** choisir une méthode de résolution, décomposer le problème en sous-problèmes et choisir les structures de données.
4. **Écriture de l'algorithme** en pseudo-code (lexique des variables, puis instructions).
5. **Validation :** dérouler l'algorithme à la main sur des exemples (trace ou *dry run*), puis justifier sa terminaison et sa correction.
6. **Analyse de la complexité** en temps et en mémoire.
7. **Traduction** dans un langage de programmation, puis **tests** et **maintenance**.

## Question 2

- **Amplitude :** l'intervalle des valeurs représentables par le type, de la plus petite à la plus grande. Par exemple, $[-2^{31}, 2^{31} - 1]$ pour un entier signé sur 32 bits.
- **Précision locale :** l'écart entre deux valeurs représentables consécutives au voisinage d'une valeur donnée. Elle vaut 1 pour les entiers. Pour les flottants, elle dépend de l'ordre de grandeur : environ $|x| \times 2^{-52}$ pour un `double`.
- **Taille :** le nombre de bits (ou d'octets) qu'occupe une valeur du type en mémoire.

## Question 3

Sur les machines actuelles :
- `int` : **32 bits** (la norme impose au moins 16 bits) ;
- `long` : **64 bits** sous Linux et macOS, **32 bits** sous Windows (la norme impose au moins 32 bits) ;
- `double` : **64 bits** (norme IEEE 754 : 1 bit de signe, 11 bits d'exposant, 52 bits de mantisse).

On le vérifie avec `sizeof(type) * 8`.

## Question 4

Il y a débordement quand le résultat d'une opération sort de l'amplitude du type. Le programme ne s'arrête pas toujours : il peut continuer avec une **valeur fausse**.

**Exemple :** avec des `int` sur 32 bits, $2\,147\,483\,647 + 1$ ne vaut pas $2\,147\,483\,648$. On obtient en pratique $-2\,147\,483\,648$ (en C, c'est même un comportement indéfini). Un compteur, un solde bancaire ou une somme de contrôle devient alors négatif ou absurde.

**Cas réel :** en 1996, la fusée Ariane 5 a été détruite 37 secondes après son décollage. La conversion d'un flottant 64 bits en entier 16 bits avait débordé dans le logiciel de navigation.

## Question 5

Il faut $a, b, c > 0$, et chaque côté strictement inférieur à la somme des deux autres.

```
Fonction estTriangle(a, b, c : entier) : booléen
Début
   si (a > 0) et (b > 0) et (c > 0)
      et (a < b + c) et (b < a + c) et (c < a + b) alors
      retourner VRAI
   sinon
      retourner FAUX
   finsi
Fin
```

**Exemples :** pour $(3, 4, 5)$, l'algorithme retourne VRAI ; pour $(1, 2, 3)$, il retourne FAUX car $3 = 1 + 2$ (triangle aplati). **Complexité :** $O(1)$.

## Question 6

```
Fonction suite(n : entier) : réel
Variables u : réel ; i : entier
Début
   u ← 1.0 / 12
   pour i de 1 à n faire
      u ← 13 * u - 1
   finpour
   retourner u
Fin
```

Complexité : $O(n)$.

**Remarque importante :** mathématiquement, la suite est constante, car $13 \times \dfrac{1}{12} - 1 = \dfrac{1}{12}$. Mais $\dfrac{1}{12}$ n'est pas représentable exactement en binaire : l'erreur initiale $\varepsilon$ est multipliée par 13 à chaque itération et vaut $13^n \varepsilon$ après $n$ itérations. Après une quinzaine d'itérations, le résultat affiché n'a plus rien à voir avec $\dfrac{1}{12}$. C'est un exemple classique d'**instabilité numérique**.

## Question 7

On itère la méthode de Héron jusqu'à ce que deux termes successifs soient assez proches (critère relatif, précision `eps`, par exemple $10^{-12}$).

```
Fonction racine(x, eps : réel) : réel
Variables u, v : réel
Début
   si x = 0 alors retourner 0 finsi
   u ← x / 2
   v ← (u * u + x) / (2 * u)
   tantque |v - u| > eps * v faire
      u ← v
      v ← (u * u + x) / (2 * u)
   fintantque
   retourner v
Fin
```

**Justification :** c'est la méthode de Newton appliquée à $f(u) = u^2 - x$. À partir du rang 1, la suite décroît vers $\sqrt x$ et la convergence est quadratique : le nombre de chiffres exacts double environ à chaque itération.

## Question 8

Entre deux entiers, `/` est la **division entière**.
- `Y = (1/2)*3` : on a `1/2 = 0`, donc $Y = 0$.
- `Y = 1*3/2` : le calcul se fait de gauche à droite, `3/2 = 1`, donc $Y = 1$.
- `Y = 1*(3/2)` : `3/2 = 1`, donc $Y = 1$.
- `Y = 1.0*3/2` : on a `1.0*3 = 3.0` (réel), puis `3.0/2 = 1.5`, donc $Y = 1.5$.

Si $Y$ est déclaré réel, on obtient respectivement 0.0, 1.0, 1.0 et 1.5.

## Question 9

On ne garde que les deux derniers termes ($U_0$ et $U_1$ sont donnés ; par défaut $U_0 = 0$ et $U_1 = 1$).

```
Fonction fibo(n : entier ; u0, u1 : entier) : entier
Variables a, b, t, i : entier
Début
   si n = 0 alors retourner u0 finsi
   a ← u0 ; b ← u1
   pour i de 2 à n faire
      t ← a + b
      a ← b
      b ← t
   finpour
   retourner b
Fin
```

La boucle fait $n - 1$ itérations de coût constant : **$O(n)$** en temps et $O(1)$ en mémoire. La version récursive naïve, elle, est exponentielle.

## Question 10

En `double`, avec $a = 10^{20}$, $b = -10^{20}$ et $c = 1$ :
$$(a + b) + c = 0 + 1 = 1, \qquad a + (b + c) = 10^{20} + (-10^{20}) = 0,$$
car $-10^{20} + 1$ est arrondi à $-10^{20}$ : le 1 est « absorbé » par la mantisse de 52 bits. Les deux résultats diffèrent, donc l'addition flottante n'est pas associative.

## Question 11

**Exponentiation rapide :** on utilise $x^n = (x^2)^{n/2}$ si $n$ est pair, et $x^n = x \cdot x^{n-1}$ si $n$ est impair.

```
Fonction puissance(x : réel ; n : entier) : réel
Variables r : réel ; m : entier
Début
   si n < 0 alors retourner 1 / puissance(x, -n) finsi
   r ← 1 ; m ← n
   tantque m > 0 faire
      si m mod 2 = 1 alors r ← r * x finsi
      x ← x * x
      m ← m div 2
   fintantque
   retourner r
Fin
```

Chaque tour de boucle divise $m$ par 2 : il y a $\lfloor \log_2 n \rfloor + 1$ tours, donc la complexité est **$O(\ln n)$**. Par exemple, $x^{13}$ ne demande que 4 tours de boucle au lieu de 12 multiplications.
