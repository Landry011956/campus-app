---
ue: STI 1021
matiere: Informatique 1 : introduction à l'algorithmique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: rat
annee: 2025-2026
duree: 3 h
citation: Nous ne voyons qu'à une faible distance devant nous, mais nous voyons qu'il y reste beaucoup à faire.
auteur: Alan Turing, Computing Machinery and Intelligence (1950)
---

# Sujet

## Exercice 1 — Questions de cours et algorithmes (10,25 pts)

a) Énoncer les principales étapes d'écriture d'un algorithme. *(1 pt)*
b) On considère la suite $U_{n+1} = -1 + (p + 1)\,U_n$, avec $U_0 = \dfrac{1.0}{p}$, où $p$ est un entier strictement positif. Proposer un algorithme de calcul de $U_n$ en fonction de $n$ et en donner la complexité. *(1 pt)*
c) On donne trois nombres **entiers** censés représenter les côtés d'un triangle. Écrire un algorithme permettant de dire si c'est effectivement un triangle et s'il est isocèle. Trois réels représentent un triangle si et seulement s'ils sont tous strictement positifs et si la somme de deux d'entre eux est toujours strictement plus grande que le troisième. *(3 pts)*
d) Quelles sont les difficultés liées au calcul de la série harmonique $\displaystyle\sum_{k=1}^{n} \frac1k$ ? *(2 pts)*
e) Donner un algorithme qui calcule $a \times b$ en $O(\ln(\max(a, b)))$, où $a$ et $b$ sont des entiers naturels, en supposant que les seules opérations disponibles sont les comparaisons, les affectations, la division par deux, la multiplication par deux et le modulo 2. *(2 pts)*
f) Donner un exemple montrant que l'addition n'est pas associative en informatique. *(0,75 pt)*
g) Définir la complexité d'un problème. *(0,5 pt)*

## Exercice 2 — Traitement automatique de la langue (3 pts)

On dispose d'un dictionnaire de $N$ mots. On a un mot $m$ mal orthographié, et on voudrait retrouver dans le dictionnaire le mot exact. Une erreur de frappe peut être de trois types : substitution (un caractère écrit à la place d'un autre), ajout (un caractère de trop) ou retrait (un caractère manquant). On suppose qu'une seule erreur est commise par mot mal orthographié.

Dans ce problème, la seule source d'erreur envisagée est l'**ajout** d'un caractère de trop quelque part dans le mot $m$. Proposer **le principe** d'un algorithme efficace pour trouver le mot exact, et en donner la complexité.

## Exercice 3 — Découpe de barres (2 pts)

On veut découper, dans un stock de barres de longueurs données, les barres d'une commande.
- Le stock est un ensemble de couples $(n_i, l_i)$ : $n_i$ est le nombre de barres de longueur $l_i$.
- La commande est un ensemble de couples $(n_j, l_j)$ : $n_j$ est le nombre de barres commandées de longueur $l_j$.
- Dès qu'une barre du stock atteint une longueur inférieure ou égale à un seuil $l_m$, elle ne peut plus servir : c'est une perte.
- Chaque coupe fait perdre une longueur égale à l'épaisseur $e$ de la scie.

On veut écrire un programme qui effectue cette découpe. Proposer des structures de données adaptées au stockage du stock et de la commande, compte tenu de l'heuristique choisie.

## Exercice 4 — Complexités (5,25 pts)

1. Compléter le tableau des tris suivant. *(2,25 pts : 0,5 pt par ligne exacte, 0,25 pt s'il y a une erreur, 0 pt pour deux erreurs ou plus.)*

| Tri | Complexité moyenne | Meilleur des cas | Pire des cas |
|---|---|---|---|
| Fusion | | | |
| Insertion | | | |
| Par paquets | | | |

2. Compléter le tableau de complexités des collections. *(0,25 pt × 12 = 3 pts)*

| Structure | Recherche | Insertion quelconque | Suppression quelconque |
|---|---|---|---|
| Tableau dynamique trié | | | |
| Arbre binaire de recherche | | | |
| Table de hachage | | | |
| Liste doublement chaînée | | | |

# Corrigé

## Exercice 1

**a)** Les étapes sont les suivantes.
   1. Analyser le problème : données, résultats et contraintes.
   2. Spécifier l'algorithme (préconditions, postconditions).
   3. Concevoir la méthode et choisir les structures de données.
   4. Écrire l'algorithme : lexique des variables, puis corps en pseudo-code.
   5. Le vérifier par une trace sur des exemples, puis prouver sa terminaison et sa correction.
   6. Évaluer sa complexité.
   7. Le traduire dans un langage et le tester.

**b)**
```
Fonction suite(n, p : entier) : réel
Variables u : réel ; i : entier
Début
   u ← 1.0 / p
   pour i de 1 à n faire
      u ← -1 + (p + 1) * u
   finpour
   retourner u
Fin
```

Complexité : **$O(n)$** en temps, $O(1)$ en mémoire.

*Remarque :* mathématiquement, la suite est constante égale à $\dfrac1p$, car $(p + 1) \cdot \dfrac1p - 1 = \dfrac1p$. Mais si $\dfrac1p$ n'est pas exactement représentable (par exemple pour $p = 3$ ou $p = 10$), l'erreur d'arrondi est multipliée par $p + 1$ à chaque tour : le calcul diverge (instabilité numérique).

**c)**
```
Procédure triangle(a, b, c : entier)
Début
   si (a > 0) et (b > 0) et (c > 0)
      et (a + b > c) et (a + c > b) et (b + c > a) alors
      si (a = b) ou (b = c) ou (a = c) alors
         écrire("triangle isocèle")
      sinon
         écrire("triangle non isocèle")
      finsi
   sinon
      écrire("ce n'est pas un triangle")
   finsi
Fin
```

**Exemples :** $(5, 5, 8)$ est isocèle ; $(3, 4, 5)$ est un triangle non isocèle ; $(1, 2, 3)$ n'est pas un triangle. Un triangle équilatéral est aussi isocèle. Complexité : $O(1)$.

**d)**
   - La série diverge très lentement ($H_n \approx \ln n + 0{,}577$).
   - Phénomène d'**absorption** : dès que $\frac1k$ est inférieur à la moitié de l'écart entre deux flottants voisins de la somme, il ne change plus rien. La somme calculée stagne : en `float`, elle se bloque vers 15,4.
   - Les erreurs d'arrondi s'accumulent.
   - Piège de la division entière : `1/k` vaut 0 si `k` est entier ; il faut écrire `1.0/k`.

**Remèdes :** sommer les petits termes d'abord (de $k = n$ à $1$), utiliser la sommation de Kahan, ou utiliser $H_n \approx \ln n + \gamma + \frac{1}{2n}$.

**e)** On utilise la **multiplication « à la russe »**. Elle repose sur $a \times b = (2a) \times \frac b2$ si $b$ est pair, et sur $a \times b = a + a \times (b - 1)$ si $b$ est impair.

```
Fonction produit(a, b : entier) : entier
Variables r : entier
Début
   r ← 0
   tantque b > 0 faire
      si b mod 2 = 1 alors r ← r + a finsi
      a ← a * 2
      b ← b div 2
   fintantque
   retourner r
Fin
```

L'invariant $r + a \times b = a_0 \times b_0$ est conservé à chaque tour, et la boucle s'arrête quand $b = 0$ : alors $r = a_0 b_0$. Il y a $\lfloor \log_2 b \rfloor + 1$ tours, donc la complexité est **$O(\ln b) \subset O(\ln \max(a, b))$**. On peut aussi échanger $a$ et $b$ pour faire tourner la boucle sur le plus petit des deux. *L'addition de l'accumulateur reste indispensable : elle est implicitement autorisée.*

**f)** En `double`, avec $a = 10^{20}$, $b = -10^{20}$ et $c = 1$ : $(a + b) + c = 1$, alors que $a + (b + c) = 0$, car $-10^{20} + 1$ est arrondi à $-10^{20}$.

**g)** La **complexité d'un problème** est la complexité, dans le pire des cas, du meilleur algorithme possible qui le résout. C'est une borne inférieure valable pour tous les algorithmes. Par exemple, trier $n$ éléments par comparaisons est un problème en $\Theta(n \log n)$ : aucun algorithme de tri par comparaisons ne fait mieux, et le tri fusion atteint cette borne.

## Exercice 2

Le mot exact $w$ s'obtient en **supprimant un caractère** de $m$ ; il a donc la longueur $L - 1$, où $L = |m|$.

**Principe :**
1. *Prétraitement*, fait une seule fois : ranger les $N$ mots du dictionnaire dans une **table de hachage**, ce qui coûte $O(N \cdot \ell)$ où $\ell$ est la longueur moyenne d'un mot.
2. *Requête :* pour $i = 1, \dots, L$, construire $m_i$, le mot $m$ privé de son $i$-ème caractère, puis tester si $m_i$ est dans la table. Le premier $m_i$ trouvé est le mot exact. On peut collecter tous les candidats s'il y en a plusieurs.

**Complexité d'une requête :** $L$ candidats, chacun construit et haché en $O(L)$, soit **$O(L^2)$**, indépendamment de $N$. On peut ignorer les candidats identiques (lettres doublées).

*Variante sans hachage :* comparer $m$ à chaque mot de longueur $L - 1$ du dictionnaire avec deux indices, en tolérant un seul saut. Cela coûte $O(N \cdot L)$ : c'est correct, mais moins efficace.

## Exercice 3

**Heuristique choisie :** meilleur ajustement par longueurs décroissantes (*best fit decreasing*). On découpe d'abord les barres commandées les plus longues. Pour chacune, on prend dans le stock la **plus petite barre suffisante**, c'est-à-dire de longueur $\ge l_j + e$, afin de limiter les chutes.

**Structures de données :**
- **Commande :** tableau de couples $(n_j, l_j)$ **trié par longueur décroissante**, ou file de priorité (tas max) sur $l_j$. On traite les barres une à une en décrémentant $n_j$.
- **Stock :** **arbre binaire de recherche équilibré** (ensemble ordonné, comme `TreeMap` en Java), dont les clés sont les longueurs et les valeurs le nombre de barres de cette longueur. L'opération clé, « plus petite longueur $\ge l_j + e$ », coûte $O(\log n)$. Les insertions et suppressions coûtent aussi $O(\log n)$.

**Traitement d'une découpe :**
1. Retirer la barre choisie, de longueur $l$, du stock.
2. Calculer le reste $r = l - l_j - e$.
3. Si $r > l_m$, remettre une barre de longueur $r$ dans l'arbre ; sinon, la compter comme perte.

La complexité totale est $O(P \log S)$, où $P$ est le nombre de pièces commandées et $S$ la taille du stock. Un tableau trié imposerait des décalages en $O(S)$ à chaque remise d'une chute.

## Exercice 4

**1. Tris**

| Tri | Complexité moyenne | Meilleur des cas | Pire des cas |
|---|---|---|---|
| Fusion | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ |
| Insertion | $O(n^2)$ | $O(n)$ (tableau déjà trié) | $O(n^2)$ (tableau trié à l'envers) |
| Par paquets | $O(n + k)$, soit $O(n)$ pour des clés uniformes | $O(n + k)$ | $O(n^2)$ (toutes les clés dans le même paquet) |

Ici $k$ est le nombre de paquets. Si « paquet » désigne le tri par tas (*heapsort*), les trois cas sont en $O(n \log n)$.

**2. Collections**

| Structure | Recherche | Insertion quelconque | Suppression quelconque |
|---|---|---|---|
| Tableau dynamique trié | $O(\log n)$ (dichotomie) | $O(n)$ (décalages) | $O(n)$ (décalages) |
| Arbre binaire de recherche | $O(\log n)$ en moyenne, $O(n)$ au pire | $O(\log n)$ en moyenne, $O(n)$ au pire | $O(\log n)$ en moyenne, $O(n)$ au pire |
| Table de hachage | $O(1)$ en moyenne, $O(n)$ au pire | $O(1)$ en moyenne | $O(1)$ en moyenne |
| Liste doublement chaînée | $O(n)$ | $O(1)$ si la position est connue | $O(1)$ si le maillon est connu |

Pour la liste, si l'on doit d'abord chercher la position, l'insertion et la suppression coûtent $O(n)$.
