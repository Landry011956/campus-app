---
ue: MAT 131
matiere: Introduction à l'informatique
ecole: Faculté des sciences · Université de Douala
filiere: Mathématiques · Licence 1
type: td
num: 1
titre: Codage, logique, architecture et algorithmes
annee: 2026-2027
citation: Nous ne voyons qu'à une courte distance devant nous, mais nous y voyons déjà beaucoup à faire.
auteur: Alan Turing, Computing Machinery and Intelligence (1950)
---

# Sujet

**Objectifs :** changer de base, coder des entiers et des réels, simplifier une expression booléenne, raisonner sur la mémoire et les débits, écrire et tracer des algorithmes, estimer leur complexité.

## Exercice 1 — Changements de base

1. Convertir $203$ en binaire, en octal et en hexadécimal.
2. Convertir $3\text{F}_{16}$ et $1010{,}011_2$ en décimal.
3. Convertir $0{,}375$ en binaire.

## Exercice 2 — Complément à 2

1. Coder $-77$ en complément à 2 sur 8 bits. Vérifier.
2. Quel entier représente $11100110$ en complément à 2 sur 8 bits ?
3. On calcule $100 + 50$ sur 8 bits signés. Quel résultat obtient la machine ? Expliquer.

## Exercice 3 — Virgule flottante

Coder $-10{,}25$ en IEEE 754 simple précision ; donner le résultat en hexadécimal.

## Exercice 4 — Algèbre de Boole

1. Simplifier $F = \bar a\,b\,c + a\,b\,c + a\,\bar b\,c$.
2. Montrer comment obtenir $\bar a$, puis $a \cdot b$, avec uniquement des portes NAND.
3. Dresser la table de vérité de la fonction **majorité** $M(a, b, c)$, qui vaut 1 quand au moins deux entrées valent 1, et en donner une expression simplifiée.

## Exercice 5 — Mémoire, horloge et débit

1. Un processeur a un bus d'adresses de 16 bits. Quelle quantité de mémoire peut-il adresser (un octet par adresse) ?
2. Quelle est la durée d'un cycle d'horloge à 3,2 GHz ?
3. Combien de temps faut-il pour télécharger un fichier de 2 Go avec une connexion à 20 Mbit/s ?

## Exercice 6 — Lire un algorithme

```
Lire(n)
s ← 0
i ← 1
TantQue i ≤ n Faire
    s ← s + i * i
    i ← i + 2
FinTantQue
Écrire(s)
```

1. Faire la trace pour $n = 7$.
2. Que calcule cet algorithme ? Combien de tours de boucle fait-il en fonction de $n$ ?

## Exercice 7 — Écrire un algorithme

1. Écrire un algorithme qui lit un entier $n \ge 0$ et affiche l'entier obtenu en renversant ses chiffres (par exemple $2026$ donne $6202$).
2. En déduire un algorithme qui teste si $n$ est un palindrome.

## Exercice 8 — Recherche dichotomique

On cherche $x = 23$ dans le tableau trié `T = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` (indices de 1 à 10). Donner les valeurs successives de `deb`, `fin` et `mil`, et le nombre de comparaisons. Combien en faudrait-il au plus pour un tableau de $1\,000$ éléments ?

## Exercice 9 — Tri à bulles

Faire la trace du tri à bulles sur `[5, 1, 4, 2, 8]` (un passage = un parcours complet avec échanges de voisins mal ordonnés). Combien de passages faut-il ?

## Exercice 10 — Python : nombres parfaits

Un entier $n \ge 2$ est **parfait** s'il est égal à la somme de ses diviseurs stricts ($6 = 1 + 2 + 3$).

1. Écrire une fonction Python `somme_diviseurs(n)` qui renvoie la somme des diviseurs stricts de $n$, en testant les diviseurs jusqu'à $\sqrt n$.
2. En déduire la liste des nombres parfaits inférieurs à $10\,000$, et donner la complexité de la recherche.

# Corrigé

## Exercice 1 — Changements de base

**1.** $203 = 128 + 64 + 8 + 2 + 1$, donc $203 = 11001011_2$.

- Groupes de 3 bits : $011\,|\,001\,|\,011 \to 313_8$.
- Groupes de 4 bits : $1100\,|\,1011 \to \text{CB}_{16}$.
- Vérification : $12 \times 16 + 11 = 203$.

**2.** $3\text{F}_{16} = 3 \times 16 + 15 = 63$. Et $1010{,}011_2 = 8 + 2 + \frac14 + \frac18 = 10{,}375$.

**3.** $0{,}375 \times 2 = 0{,}75 \to 0$ ; $0{,}75 \times 2 = 1{,}5 \to 1$ ; $0{,}5 \times 2 = 1 \to 1$. Donc $0{,}375 = 0{,}011_2$.

## Exercice 2 — Complément à 2

**1.** $77 = 01001101$ ; inversion : $10110010$ ; plus 1 : $\boxed{10110011}$. Vérification : $-128 + 32 + 16 + 2 + 1 = -77$.

**2.** Le bit de gauche vaut 1, le nombre est négatif : $-128 + 64 + 32 + 4 + 2 = -26$.

**3.** $150$ dépasse $127$, le plus grand entier codable : c'est un **dépassement de capacité**. La machine obtient $10010110$, lu comme $-128 + 16 + 4 + 2 = -106$ (c'est-à-dire $150 - 256$).

## Exercice 3 — Virgule flottante

$10{,}25 = 1010{,}01_2 = 1{,}01001 \times 2^3$.

- Signe : $s = 1$.
- Exposant stocké : $3 + 127 = 130 = 10000010_2$.
- Mantisse : $01001$ suivi de 18 zéros.

Résultat : $1\,|\,10000010\,|\,0100100\dots0$, soit en groupant par 4 : $1100\ 0001\ 0010\ 0100\ 0000\dots$, donc $\boxed{\text{C}1240000_{16}}$.

## Exercice 4 — Algèbre de Boole

**1.** On met $b\,c$ en facteur dans les deux premiers termes :

$$F = b\,c\,(\bar a + a) + a\,\bar b\,c = b\,c + a\,\bar b\,c = c\,(b + a\,\bar b) = c\,(a + b),$$

en utilisant l'identité $b + \bar b\,a = b + a$.

**2.** $\bar a = \text{NAND}(a, a)$ car $\overline{a \cdot a} = \bar a$. Puis $a \cdot b = \overline{\overline{a \cdot b}} = \text{NAND}\big(\text{NAND}(a, b), \text{NAND}(a, b)\big)$.

**3.** $M$ vaut 1 pour les lignes $011$, $101$, $110$ et $111$ :

| $a$ | $b$ | $c$ | $M$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

En regroupant chaque minterme avec $a\,b\,c$ : $M = a\,b + a\,c + b\,c$.

## Exercice 5 — Mémoire, horloge et débit

**1.** $2^{16} = 65\,536$ octets, soit $64$ Kio.

**2.** $T = \dfrac{1}{3{,}2 \times 10^9} \approx 3{,}1 \times 10^{-10}$ s, soit environ $0{,}31$ ns.

**3.** $2$ Go $= 2 \times 10^9 \times 8 = 1{,}6 \times 10^{10}$ bits. Durée : $\dfrac{1{,}6 \times 10^{10}}{2 \times 10^7} = 800$ s, soit **13 min 20 s**.

## Exercice 6 — Lire un algorithme

**1.** Trace pour $n = 7$ :

| Tour | $i$ avant | $s$ après |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 3 | 10 |
| 3 | 5 | 35 |
| 4 | 7 | 84 |

Ensuite $i = 9 > 7$ : on affiche $84$.

**2.** L'algorithme calcule la somme des carrés des entiers **impairs** inférieurs ou égaux à $n$ : $1^2 + 3^2 + 5^2 + 7^2 = 84$. La boucle fait $\left\lceil \frac n2 \right\rceil$ tours.

## Exercice 7 — Écrire un algorithme

**1.** On retire le dernier chiffre avec `mod 10` et on l'ajoute à droite du résultat :

```
Lire(n)
r ← 0
TantQue n > 0 Faire
    r ← r * 10 + n mod 10
    n ← n div 10
FinTantQue
Écrire(r)
```

Pour $n = 2026$ : $r$ prend les valeurs $6$, $62$, $620$, $6202$.

**2.** On garde une copie $m$ de $n$, on calcule $r$ comme ci-dessus, puis : `Si r = m Alors Écrire("palindrome") Sinon Écrire("non") FinSi`.

## Exercice 8 — Recherche dichotomique

| Étape | `deb` | `fin` | `mil` | `T[mil]` | Décision |
|---|---|---|---|---|---|
| 1 | 1 | 10 | 5 | 16 | $16 < 23$ : `deb ← 6` |
| 2 | 6 | 10 | 8 | 56 | $56 > 23$ : `fin ← 7` |
| 3 | 6 | 7 | 6 | 23 | trouvé |

Trois comparaisons suffisent. Pour $1\,000$ éléments, il en faut au plus $10$, car $2^{10} = 1\,024 \ge 1\,000$.

## Exercice 9 — Tri à bulles

- Passage 1 : $[1, 5, 4, 2, 8] \to [1, 4, 5, 2, 8] \to [1, 4, 2, 5, 8]$ ; le $8$ est à sa place.
- Passage 2 : $[1, 2, 4, 5, 8]$ (un seul échange : $4$ et $2$).
- Passage 3 : aucun échange, on s'arrête.

Il faut donc **3 passages**, le dernier servant à constater que le tableau est trié.

## Exercice 10 — Python : nombres parfaits

**1.** Si $d$ divise $n$ avec $d \le \sqrt n$, alors $n / d$ est aussi un diviseur :

```python
def somme_diviseurs(n):
    s = 1                      # 1 divise toujours n (n >= 2)
    d = 2
    while d * d <= n:
        if n % d == 0:
            s = s + d
            if d != n // d:    # éviter de compter deux fois la racine
                s = s + n // d
        d = d + 1
    return s
```

**2.**

```python
parfaits = [n for n in range(2, 10000) if somme_diviseurs(n) == n]
print(parfaits)    # [6, 28, 496, 8128]
```

Chaque appel coûte $O(\sqrt n)$ ; pour tous les $n < N$, la recherche coûte $O(N\sqrt N)$, soit environ $10^6$ opérations pour $N = 10^4$.
