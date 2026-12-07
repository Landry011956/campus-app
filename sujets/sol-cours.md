---
ue: STI 2043
matiere: Mécanique II (mécanique du solide)
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: cours
titre: L'essentiel du semestre
annee: 2025-2026
citation: Si j'ai vu plus loin, c'est en me tenant sur les épaules de géants.
auteur: Isaac Newton, lettre à Robert Hooke (5 février 1676)
---

# Sujet

**Comment utiliser cette fiche :** elle résume les outils, les théorèmes et les méthodes à connaître. Entraîne-toi ensuite avec le TD n°1.

## 1. Torseurs

- Un **torseur** $\{\mathcal{T}\}$ est défini par sa **résultante** $\vec R$ et un champ de moments vérifiant la relation de transport (Varignon) :
$$\vec M_B = \vec M_A + \overrightarrow{BA} \wedge \vec R.$$
- **Invariants :** $\vec R$, et l'**invariant scalaire** $\vec R \cdot \vec M_A$ (indépendant de $A$).
- **Torseurs particuliers :**
  - **glisseur** : $\vec R \ne \vec 0$ et $\vec R \cdot \vec M = 0$ ; il existe des points où le moment est nul (une force unique) ;
  - **couple** : $\vec R = \vec 0$ ; le moment est le même partout.
- **Axe central** (si $\vec R \neq \vec 0$) : c'est l'ensemble des points où $\vec M \parallel \vec R$, la droite passant par $P_0$ avec $\overrightarrow{AP_0} = \dfrac{\vec R \wedge \vec M_A}{\|\vec R\|^2}$, dirigée par $\vec R$. Le **pas** vaut $p = \dfrac{\vec R \cdot \vec M_A}{\|\vec R\|^2}$.
- **Comoment** de deux torseurs : $\vec R_1 \cdot \vec M_{2,A} + \vec R_2 \cdot \vec M_{1,A}$ (indépendant de $A$). C'est la **puissance** quand on associe un torseur cinématique et un torseur d'actions mécaniques.

## 2. Cinématique du solide

- **Torseur cinématique :** $\{\mathcal{V}\} = \{\vec\Omega\ ;\ \vec V_A\}$, avec $\vec V_B = \vec V_A + \overrightarrow{BA} \wedge \vec\Omega$. Les vitesses sont **équiprojectives** : $\vec V_A \cdot \overrightarrow{AB} = \vec V_B \cdot \overrightarrow{AB}$.
- **Composition des mouvements :**
  - $\vec V(M/R_0) = \vec V(M/R_1) + \vec V(M \in R_1/R_0)$ ;
  - $\vec\Omega_{2/0} = \vec\Omega_{2/1} + \vec\Omega_{1/0}$.
- **Dérivation vectorielle :** $\left.\dfrac{\mathrm{d}\vec u}{\mathrm{d}t}\right|_{R_0} = \left.\dfrac{\mathrm{d}\vec u}{\mathrm{d}t}\right|_{R_1} + \vec\Omega_{1/0} \wedge \vec u$.
- **Contact en un point $I$ :** la **vitesse de glissement** est $\vec V_g = \vec V(I \in S_1/S_2)$. Le **roulement sans glissement** s'écrit $\vec V_g = \vec 0$ (par exemple, $v = R\omega$ pour une roue).
- **Mouvement plan :** le **centre instantané de rotation** $I$ (point de vitesse nulle) se trouve à l'intersection des perpendiculaires aux vitesses de deux points. Toutes les vitesses s'écrivent $\vec V_M = \vec\Omega \wedge \overrightarrow{IM}$. La trajectoire de $I$ est la **base** dans le repère fixe et la **roulante** dans le repère du solide.

## 3. Géométrie des masses

- **Centre d'inertie :** $m\,\overrightarrow{OG} = \int \overrightarrow{OM}\,\mathrm{d}m$.
- **Opérateur (matrice) d'inertie** en $O$ :
$$I_O = \begin{pmatrix} A & -F & -E \\ -F & B & -D \\ -E & -D & C \end{pmatrix}, \qquad A = \int (y^2 + z^2)\,\mathrm{d}m, \quad D = \int yz\,\mathrm{d}m, \ \dots$$
Tout plan de symétrie matérielle annule deux produits d'inertie.
- **Moment d'inertie** par rapport à l'axe $\Delta$ de vecteur unitaire $\vec u$ : $J_\Delta = \vec u \cdot I_O\,\vec u$.
- **Huygens :** $J_\Delta = J_{\Delta_G} + m\,d^2$ (axes parallèles, $\Delta_G$ passant par $G$).
- **À connaître :**
  - tige ($L$) : $\frac{mL^2}{12}$ au centre, $\frac{mL^2}{3}$ au bout ;
  - cerceau : $mR^2$ ;
  - disque ou cylindre plein : $\frac{mR^2}{2}$ ;
  - sphère pleine : $\frac25 mR^2$ ;
  - sphère creuse : $\frac23 mR^2$.

## 4. Cinétique

- **Résultante cinétique :** $m\vec V_G$. **Moment cinétique :** $\vec\sigma_A = \int \overrightarrow{AM} \wedge \vec V_M\,\mathrm{d}m$, avec $\vec\sigma_B = \vec\sigma_A + \overrightarrow{BA} \wedge m\vec V_G$.
- **Calcul pratique :** $\vec\sigma_G = I_G\,\vec\Omega$ ; si $A$ est un point fixe du solide, $\vec\sigma_A = I_A\,\vec\Omega$.
- **Énergie cinétique (König) :** $E_c = \frac12 m V_G^2 + \frac12\,\vec\Omega \cdot I_G\,\vec\Omega$. Pour une rotation autour d'un axe fixe $\Delta$, $E_c = \frac12 J_\Delta\,\omega^2$.

## 5. Dynamique

- **Principe fondamental** (dans un référentiel galiléen) : le torseur dynamique est égal au torseur des actions extérieures.
  - **Théorème de la résultante dynamique :** $m\,\vec a_G = \sum \vec F_\text{ext}$.
  - **Théorème du moment dynamique :** $\vec\delta_A = \sum \vec M_A(\vec F_\text{ext})$. En $G$ ou en un point fixe, $\vec\delta = \dfrac{\mathrm{d}\vec\sigma}{\mathrm{d}t}$.
- **Rotation autour d'un axe fixe :** $J_\Delta\,\ddot\theta = \mathcal{M}_\Delta$.
- **Théorème de l'énergie cinétique :** $\dfrac{\mathrm{d}E_c}{\mathrm{d}t} = \mathcal{P}_\text{ext} + \mathcal{P}_\text{int}$, avec $\mathcal{P}_\text{int} = 0$ pour un solide indéformable.
- **Intégrale première de l'énergie :** si toutes les actions sont conservatives ou ne travaillent pas, $E_c + E_p = \text{cte}$. C'est le cas du roulement sans glissement, du pivot parfait et d'une liaison sans frottement.
- **Lois de Coulomb :** $\|\vec T\| \le f\,\|\vec N\|$ s'il n'y a pas de glissement ; $\|\vec T\| = f\,\|\vec N\|$, avec $\vec T$ opposée à $\vec V_g$, s'il y a glissement.
- **Conservation du moment cinétique :** si le moment des actions extérieures par rapport à un axe fixe est nul, $\sigma_\Delta = J_\Delta\,\omega$ se conserve.

## 6. Méthode pour un problème de dynamique

1. Isoler le système et faire le **bilan des actions extérieures**, avec les inconnues de liaison.
2. Choisir le théorème selon l'objectif : le **moment** en un point où des inconnues ont un moment nul (pivot, point de contact), ou l'**énergie** pour obtenir directement une équation sans inconnue de liaison.
3. Ajouter les **relations cinématiques** (roulement sans glissement, liaisons).
4. Vérifier les hypothèses à la fin : condition de non-glissement $|T| \le f N$, maintien du contact $N > 0$.

## 7. Pièges fréquents

- Appliquer $\vec\delta_A = \dfrac{\mathrm{d}\vec\sigma_A}{\mathrm{d}t}$ en un point $A$ quelconque et mobile : c'est faux en général.
- Oublier Huygens quand l'axe ne passe pas par $G$.
- Supposer qu'une force de frottement vaut toujours $fN$ : c'est vrai seulement en cas de glissement.
- Confondre vitesse du point géométrique de contact et vitesse du point du solide en contact.
