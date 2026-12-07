---
ue: STI 1021
matiere: Informatique 1 : introduction à l'algorithmique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: sn
annee: 2025-2026
date: Janvier 2026
duree: 3 h
citation: La simplicité est une condition préalable de la fiabilité.
auteur: Edsger W. Dijkstra, EWD 498 (1975)
---

# Sujet

## Question 1 — Démarche algorithmique (1,75 pt)

Donner les principales étapes de la démarche de conception et de réalisation d'un algorithme.

## Question 2 — Comparer deux réels (1 pt)

Comment comparer deux réels en informatique pour vérifier s'ils sont égaux ?

## Question 3 — Série harmonique (2 pts)

Quelles sont les difficultés liées au calcul de la série harmonique $\displaystyle H_n = \sum_{k=1}^{n} \frac1k$ ?

## Question 4 — Calcul d'une suite (0,5 pt)

Soit la suite définie par $U_{n+1} = -1 + 13\,U_n$, avec $U_0 = \dfrac{1}{12}$. Proposer un programme qui retourne $U_n$ pour $n$ donné.

## Question 5 — Collections (1,5 pt)

Quelles sont les trois grandes familles de collections (nom, principe de fonctionnement) ?

## Question 6 — Multiplication de réels (1 pt)

Donner un exemple montrant que la multiplication n'est pas associative en informatique.

## Question 7 — Complexité des structures (2,25 pts)

Donner la complexité des opérations listées pour les structures ci-dessous.

| Structure | Recherche | Insertion | Suppression |
|---|---|---|---|
| Arbre binaire de recherche | | | |
| Table de hachage | | | |
| Tableau dynamique trié | | | |

## Question 8 — Classement par ordre de mérite (2 pts)

Proposer une méthode pour classer les étudiants par ordre de mérite à l'aide d'un tri linéaire, sachant que les moyennes sont comprises entre 0 et 20 et représentées avec au plus deux chiffres après la virgule.

## Question 9 — Racine cubique (3 pts)

Proposer un algorithme de fonction qui calcule la racine cubique d'un réel positif $a$ donné. Pour $a \neq 0$, cette racine est la limite de la suite
$$U_{n+1} = \frac{2\,U_n}{3} + \frac{a}{3\,U_n^2}, \qquad U_0 = \frac a3.$$
Le calcul de la complexité n'est pas demandé.

## Question 10 — Fréquence des mots d'un discours (2 pts)

On veut compter le nombre d'apparitions de chaque mot dans le discours du chef de l'État. Proposer la structure de données adaptée, le principe de l'algorithme et sa complexité.

## Question 11 — Problème : les appariements (3 pts)

On considère un fichier contenant des mots. On dit que les mots $a$ et $b$ sont **appariés** si une fin de $a$ est un début de $b$ : autrement dit, $a$ s'écrit $\alpha x$ et $b$ s'écrit $x\beta$, où $x$ est une chaîne de longueur au moins égale à 1. Exemples : (bobo, bonté), (vanité, têtu), (voiture, entrée), (mont, monture).

Proposer le principe d'un algorithme qui s'exécute en $O(n \ln n)$ et calcule toutes les paires à partir d'un tableau des $n$ mots du fichier. Estimer la complexité pour prouver qu'elle est en $O(n \ln n)$, et fournir, à partir du principe, une preuve théorique du bon fonctionnement.

# Corrigé

## Question 1

1. **Analyse du problème :** identifier les données, les résultats attendus et les contraintes.
2. **Spécification :** préconditions et postconditions.
3. **Conception :** choisir une méthode, décomposer en sous-problèmes et choisir les structures de données.
4. **Écriture** de l'algorithme en pseudo-code.
5. **Validation :** trace à la main sur des exemples, preuve de terminaison et de correction.
6. **Analyse de la complexité** en temps et en mémoire.
7. **Programmation, tests et maintenance.**

## Question 2

On ne teste **jamais** `a == b` sur des réels : les erreurs d'arrondi font que deux calculs mathématiquement égaux donnent souvent des flottants différents (par exemple, `0.1 + 0.2 == 0.3` est faux). On compare l'écart à une tolérance $\varepsilon$ :
$$|a - b| \le \varepsilon \cdot \max(|a|, |b|) \quad \text{(tolérance relative)},$$
complétée par un test absolu $|a - b| \le \varepsilon_0$ quand $a$ et $b$ sont proches de 0. Typiquement, $\varepsilon \approx 10^{-9}$ à $10^{-12}$ en `double`.

## Question 3

- **Divergence très lente :** $H_n \approx \ln n + 0{,}5772$. Il faut des milliards de termes pour atteindre seulement 22 ou 23 : un critère d'arrêt du type « jusqu'à ce que la somme dépasse $M$ » peut demander un temps énorme.
- **Absorption :** quand $\frac1k$ devient plus petit que la moitié de l'écart entre deux flottants voisins de $H_k$, l'ajouter ne change plus la somme. En `float`, la somme se bloque vers 15,4 (vers $k \approx 2 \times 10^6$) : elle semble converger alors que la série diverge.
- **Accumulation des erreurs d'arrondi** sur les $n$ additions.
- **Piège de la division entière :** si `k` est entier, `1/k` vaut 0 dès que $k \ge 2$. Il faut écrire `1.0/k`.

**Remèdes :** sommer de $k = n$ jusqu'à $k = 1$ (les petits termes d'abord), utiliser la sommation compensée de Kahan, ou, pour $n$ grand, utiliser l'approximation $H_n \approx \ln n + \gamma + \frac{1}{2n}$.

## Question 4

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

Complexité : $O(n)$. Mathématiquement $U_n = \dfrac{1}{12}$ pour tout $n$, mais l'erreur d'arrondi sur $\dfrac{1}{12}$ est multipliée par 13 à chaque tour : le résultat calculé diverge (instabilité numérique).

## Question 5

1. **Séquences (listes) :** les éléments sont rangés dans un ordre et repérés par leur position (rang). On y trouve les tableaux dynamiques, les listes chaînées, et des cas particuliers comme les piles (LIFO) et les files (FIFO).
2. **Ensembles :** collection sans doublon, sans notion de position. L'opération clé est le test d'appartenance (ajouter, retirer, « contient ? »). Implémentations : table de hachage ou arbre équilibré.
3. **Dictionnaires (tables associatives) :** ensemble de couples **clé → valeur**, avec accès à la valeur par sa clé, chaque clé étant unique. Implémentations : table de hachage ou arbre équilibré.

## Question 6

En `double`, avec $a = 10^{200}$, $b = 10^{200}$ et $c = 10^{-200}$ :
$$(a \times b) \times c = (+\infty) \times 10^{-200} = +\infty, \qquad a \times (b \times c) = 10^{200} \times 1 = 10^{200}.$$
Le produit $a \times b = 10^{400}$ dépasse la plus grande valeur représentable (environ $1{,}8 \times 10^{308}$) : il y a débordement dans un ordre de calcul et pas dans l'autre.

## Question 7

$n$ est le nombre d'éléments et $h$ la hauteur de l'arbre.

| Structure | Recherche | Insertion | Suppression |
|---|---|---|---|
| Arbre binaire de recherche | $O(h)$ : $O(\log n)$ en moyenne, $O(n)$ au pire | $O(h)$ | $O(h)$ |
| Table de hachage | $O(1)$ en moyenne, $O(n)$ au pire | $O(1)$ en moyenne | $O(1)$ en moyenne |
| Tableau dynamique trié | $O(\log n)$ par dichotomie | $O(n)$ (décalages) | $O(n)$ (décalages) |

Si l'arbre est équilibré (AVL, arbre rouge-noir), $h = O(\log n)$ dans tous les cas.

## Question 8

Une moyenne à deux décimales entre 0 et 20 correspond à un **entier** $k = 100 \times m$ compris entre 0 et 2000 : il n'y a que 2001 clés possibles. On utilise un **tri par dénombrement (tri par comptage)** :
1. Créer un tableau `C` de 2001 listes (ou compteurs), initialement vides.
2. Pour chaque étudiant de moyenne $m$, ajouter l'étudiant à la liste `C[arrondi(100 * m)]`. Le coût total est $O(n)$.
3. Parcourir `C` de l'indice 2000 jusqu'à l'indice 0 et lire les étudiants dans l'ordre : on obtient le classement par mérite décroissant. Le coût est $O(n + 2001)$.

Complexité totale : $O(n + K)$ avec $K = 2001$ constant, c'est-à-dire **$O(n)$**. Le tri est stable : les ex æquo restent dans l'ordre initial, par exemple l'ordre alphabétique.

## Question 9

C'est la méthode de Newton appliquée à $f(u) = u^3 - a$ :
$$u - \frac{u^3 - a}{3u^2} = \frac{2u}{3} + \frac{a}{3u^2}.$$

```
Fonction racineCubique(a, eps : réel) : réel
Variables u, v : réel
Début
   si a = 0 alors retourner 0 finsi
   u ← a / 3
   v ← 2 * u / 3 + a / (3 * u * u)
   tantque |v - u| > eps * v faire
      u ← v
      v ← 2 * u / 3 + a / (3 * u * u)
   fintantque
   retourner v
Fin
```

Le test $a = 0$ évite la division par zéro. Le critère d'arrêt est relatif, avec par exemple `eps` $= 10^{-12}$. Comme $f$ est convexe sur $]0, +\infty[$, la suite converge vers $\sqrt[3]{a}$ pour tout $U_0 > 0$, à partir du rang 1 en décroissant.

## Question 10

**Structure :** un **dictionnaire implémenté par une table de hachage**, qui associe à chaque mot (la clé) son nombre d'apparitions (la valeur).

**Principe :**
1. Découper le texte en mots, en ignorant la ponctuation et en mettant tout en minuscules.
2. Pour chaque mot $w$ : s'il est déjà dans la table, faire `table[w] ← table[w] + 1`, sinon faire `table[w] ← 1`.
3. Parcourir la table pour afficher les couples (mot, nombre). Si l'on veut les mots les plus fréquents, trier ensuite les $d$ mots distincts par fréquence.

**Complexité :** chaque accès coûte $O(L)$ en moyenne, où $L$ est la longueur du mot (calcul du hachage). Le total est $O(N \cdot L)$, soit **linéaire** en la taille du texte ($N$ mots). Le tri final éventuel coûte $O(d \log d)$. Un arbre équilibré donnerait $O(N \log d)$.

## Question 11

**Reformulation :** $a$ et $b$ sont appariés si et seulement s'il existe un suffixe non vide $s$ de $a$ qui est un préfixe de $b$.

**Principe :**
1. **Trier** le tableau $T$ des $n$ mots par ordre lexicographique.
2. Pour chaque mot $a$ et chacun de ses suffixes non vides $s$ (au plus $L$ suffixes, où $L$ est la longueur maximale d'un mot) :
   - chercher par **dichotomie** dans $T$ le premier indice $i$ tel que $T[i] \ge s$ ;
   - chercher par dichotomie le premier indice $j$ tel que $T[j]$ ne commence plus par $s$ ;
   - tous les mots $T[i..j-1]$ commencent par $s$ : émettre les paires $(a, T[k])$ pour $i \le k < j$.
3. Éliminer les doublons éventuels, si une même paire est trouvée pour deux suffixes différents.

**Preuve de bon fonctionnement :**
- Dans l'ordre lexicographique, tous les mots qui commencent par $s$ forment un **bloc contigu** du tableau trié : si $u \le v \le w$ et si $u$ et $w$ commencent par $s$, alors $v$ commence aussi par $s$. Ce bloc commence au premier mot $\ge s$. Les deux dichotomies trouvent donc exactement les mots dont $s$ est un préfixe.
- Si $(a, b)$ est une paire, alors $b = x\beta$ avec $x$ suffixe de $a$ : $b$ est dans le bloc de $x$, et la paire est émise quand on traite le suffixe $x$.
- Réciproquement, toute paire émise vérifie la définition.

L'algorithme est donc correct et complet.

**Complexité :**
- Le tri coûte $O(n \log n)$ comparaisons, chacune en $O(L)$.
- On fait $n \times L$ suffixes, avec 2 dichotomies de $O(\log n)$ comparaisons chacune.

Au total, $O(L \cdot n \log n)$. Comme la longueur d'un mot est bornée par une constante (une trentaine de lettres au plus), on obtient **$O(n \ln n)$**, plus le temps d'écriture des paires trouvées.
