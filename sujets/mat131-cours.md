---
ue: MAT 131
matiere: Introduction à l'informatique
ecole: Faculté des sciences · Université de Douala
filiere: Mathématiques · Licence 1
type: cours
titre: L'essentiel du semestre
annee: 2026-2027
citation: Nous ne voyons qu'à une courte distance devant nous, mais nous y voyons déjà beaucoup à faire.
auteur: Alan Turing, Computing Machinery and Intelligence (1950)
---

# Sujet

**Comment utiliser cette fiche :** elle résume les huit chapitres du cours (codage de l'information, logique, architecture, systèmes, algorithmique, Python) avec les méthodes à maîtriser. Entraîne-toi ensuite avec le TD n°1.

## 1. Informatique et information

- L'**informatique** est la science du traitement automatique de l'information (mot créé par Philippe Dreyfus en 1962).
- **Matériel** (hardware) : processeur, mémoire, disques. **Logiciel** (software) : les programmes.
- Un **algorithme** est une suite finie d'opérations non ambiguës qui résout un problème ; un **programme** est sa traduction dans un langage compris par la machine.
- Grandes étapes : Pascaline (1642), machine analytique de Babbage (1834), algèbre de Boole (1854), machine de Turing (1936), programme enregistré (1945), transistor (1947), microprocesseur (1971), Web (1989-1991).

## 2. Représentation de l'information

- Un **bit** vaut 0 ou 1 ; un **octet** contient 8 bits, soit $2^8 = 256$ valeurs. Avec $n$ bits on code $2^n$ valeurs.
- Préfixes : $1$ Ko $= 10^3$ octets mais $1$ Kio $= 2^{10} = 1\,024$ octets ; de même Mo/Mio, Go/Gio.
- **Base $b$ vers base 10 :** $(a_{n-1} \dots a_1 a_0)_b = a_{n-1} b^{n-1} + \dots + a_1 b + a_0$. Exemple : $101101_2 = 32 + 8 + 4 + 1 = 45$.
- **Base 10 vers base $b$ :** divisions successives par $b$, on lit les restes **du dernier au premier**. Partie fractionnaire : multiplications successives par $b$, on garde les parties entières. $0{,}1$ n'a pas d'écriture binaire finie, d'où `0.1 + 0.2 == 0.3` faux en Python.
- **Binaire vers octal / hexadécimal :** grouper les bits par 3 (octal) ou par 4 (hexadécimal) en partant de la droite : $101101_2 = 55_8 = 2\text{D}_{16}$.
- **Entiers signés en complément à 2 sur $n$ bits :** on inverse les bits puis on ajoute 1. Le bit de gauche pèse $-2^{n-1}$ ; on code de $-2^{n-1}$ à $2^{n-1} - 1$ (de $-128$ à $127$ sur 8 bits). Au-delà : **dépassement de capacité** ($127 + 1$ donne $-128$).
- **Réels IEEE 754 :** $x = (-1)^s \times 1{,}m \times 2^e$. Simple précision : 1 bit de signe, 8 bits d'exposant stocké $e + 127$, 23 bits de mantisse (le « 1, » n'est pas stocké). Double précision : 11 bits d'exposant (biais 1023), 52 bits de mantisse. On ne teste jamais `a == b` sur des réels, mais $|a - b| < \varepsilon$.
- **Caractères :** ASCII sur 7 bits (`'A'` = 65, `'a'` = 97, `'0'` = 48) ; Unicode codé en UTF-8 sur 1 à 4 octets. **Images :** pixels RVB sur 3 octets. **Sons :** échantillons (44 100 par seconde pour un CD, sur 16 bits).

## 3. Logique et algèbre de Boole

| Opérateur | Notation | Vaut 1 quand |
|---|---|---|
| NON | $\bar a$ | $a = 0$ |
| ET | $a \cdot b$ | $a = b = 1$ |
| OU | $a + b$ | au moins un vaut 1 |
| OU exclusif | $a \oplus b$ | exactement un vaut 1 |
| NAND, NOR | $\overline{a \cdot b}$, $\overline{a + b}$ | négations de ET et de OU |

- **Lois utiles :** $a + \bar a = 1$, $a \cdot \bar a = 0$, absorption $a + a b = a$, identité $a + \bar a b = a + b$, distributivité $a + bc = (a + b)(a + c)$ (vraie en logique, fausse pour les réels).
- **De Morgan :** $\overline{a \cdot b} = \bar a + \bar b$ et $\overline{a + b} = \bar a \cdot \bar b$.
- **Forme canonique :** une somme de mintermes, un par ligne où $F = 1$, puis on simplifie (algèbre ou tableau de Karnaugh).
- NAND et NOR sont **universelles**. Le **demi-additionneur** donne $S = a \oplus b$ et la retenue $R = a \cdot b$.

## 4. Architecture d'un ordinateur

- **Modèle de von Neumann :** programme et données dans la même mémoire ; le processeur (unité de contrôle + unité arithmétique et logique + registres) les lit par des **bus**.
- **Cycle d'une instruction :** chargement, décodage, exécution, mise à jour du compteur ordinal. À 3 GHz, l'horloge bat $3 \times 10^9$ fois par seconde.
- **Hiérarchie des mémoires :** registres, caches, RAM (volatile), SSD, disque dur : de plus en plus grands, lents et bon marché. Avec $k$ bits d'adresse, on adresse $2^k$ octets (4 Gio pour 32 bits).
- Le processeur n'exécute que son **langage machine** ; l'assembleur en est l'écriture lisible ; Python et C sont traduits vers lui.

## 5. Logiciels, système d'exploitation et réseaux

- Logiciels de base (système, pilotes), d'application, de développement. Licences propriétaires ou libres.
- Le **système d'exploitation** partage le processeur entre les processus, gère la mémoire, les fichiers, les périphériques et la sécurité.
- Chemins **absolus** et **relatifs** ; commandes Linux : `pwd`, `ls`, `cd`, `mkdir`, `cp`, `mv`, `rm`.
- **Réseaux :** adresse IP (IPv4 sur 32 bits, IPv6 sur 128 bits), paquets, routeurs, TCP/IP ; le DNS traduit un nom en adresse IP. Un débit s'exprime en **bits** par seconde : 1 octet = 8 bits.

## 6. Algorithmique : les bases

- **Variables et types :** entier, réel, booléen, caractère, chaîne. `17 div 5 = 3` et `17 mod 5 = 2`.
- **Affectation** $x \leftarrow x + 1$ : on évalue la droite, puis on range à gauche. Pour échanger $a$ et $b$, il faut une variable auxiliaire.
- **Conditionnelle :** `Si … Alors … Sinon … FinSi`.
- **Boucles :** `Pour` (nombre de tours connu), `TantQue` (0 tour ou plus), `Répéter … Jusqu'à` (au moins 1 tour). Une somme s'initialise à 0, un produit à 1.
- **Pièges :** boucle infinie, variable non initialisée, erreur de un sur les bornes.

## 7. Tableaux, fonctions et algorithmes classiques

- **Tableaux** `T[1..n]`, **matrices** `M[i, j]` parcourues par deux boucles imbriquées ; produit matriciel en trois boucles : $c_{ij} = \sum_k a_{ik} b_{kj}$.
- Une **fonction** renvoie une valeur, une **procédure** effectue une action. Passage **par valeur** (copie) ou **par référence** (modification de la variable de l'appelant).
- **Récursivité :** une fonction qui s'appelle elle-même, avec toujours un **cas de base**.
- **Recherche séquentielle :** au pire $n$ comparaisons. **Recherche dichotomique** (tableau trié) : au plus environ $\log_2 n$ comparaisons, soit 20 pour un million d'éléments.
- **Tris :** sélection et bulles en $n^2/2$ comparaisons environ ; tri fusion et tri rapide en $n \log_2 n$.

## 8. De l'algorithme au programme : Python

- Traduction directe : `x = 5`, `if … elif … else`, `for i in range(1, n + 1)`, `while`, `def f(x): … return …`.
- L'**indentation** délimite les blocs. `//` est la division entière, `%` le reste.
- **Complexité :** on compte les opérations en fonction de la taille $n$ des données : $O(n)$ pour une boucle simple, $O(n^2)$ pour deux boucles imbriquées, $O(\log n)$ pour la dichotomie.
