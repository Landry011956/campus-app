---
ue: STI 2033
matiere: Électrocinétique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: cours
titre: L'essentiel du semestre
annee: 2025-2026
citation: Rien n'est trop merveilleux pour être vrai, si cela est cohérent avec les lois de la nature.
auteur: Michael Faraday, journal de laboratoire (19 mars 1849)
---

# Sujet

**Comment utiliser cette fiche :** elle résume les lois, les formules et les méthodes à connaître. Entraîne-toi ensuite avec le TD n°1.

## 1. Lois générales (ARQS)

- **Loi des nœuds :** $\sum i_\text{entrants} = \sum i_\text{sortants}$. **Loi des mailles :** $\sum \pm u_k = 0$ le long d'une maille.
- **Dipôles :** $u = Ri$ ; $u = L\dfrac{\mathrm{d}i}{\mathrm{d}t}$ ; $i = C\dfrac{\mathrm{d}u}{\mathrm{d}t}$ (en convention récepteur). Le courant dans une bobine et la tension aux bornes d'un condensateur sont **continus**.
- **Associations :** en série, les impédances s'ajoutent ; en parallèle, les admittances s'ajoutent.
- **Diviseur de tension :** $u_k = \dfrac{Z_k}{\sum Z}\,u$. **Diviseur de courant :** $i_k = \dfrac{Y_k}{\sum Y}\,i$.
- **Thévenin-Norton :** un réseau linéaire vu de deux bornes équivaut à $(E_{th}, Z_{th})$, ou à $(I_N, Z_{th})$ avec $E_{th} = Z_{th}I_N$. On calcule $Z_{th}$ en éteignant les sources indépendantes.
- **Millman :** $V = \dfrac{\sum V_k / Z_k}{\sum 1 / Z_k}$. **Superposition** pour plusieurs sources indépendantes.

## 2. Régime sinusoïdal forcé

- $u(t) = U\sqrt2\cos(\omega t + \varphi)$ est représenté par $\underline U = U e^{j\varphi}$ (amplitude complexe en valeur efficace).
- **Impédances :** $Z_R = R$, $Z_L = jL\omega$, $Z_C = \dfrac{1}{jC\omega}$. La bobine se comporte comme un fil à basse fréquence et comme un interrupteur ouvert à haute fréquence ; c'est l'inverse pour le condensateur.
- **Puissances :**
  - active : $P = UI\cos\varphi$ (W), seule $R$ en consomme ;
  - réactive : $Q = UI\sin\varphi$ (var) ;
  - apparente : $S = UI$ (VA), avec $S^2 = P^2 + Q^2$ ;
  - **facteur de puissance** $\cos\varphi$.
- **Boucherot :** les puissances actives et réactives s'ajoutent, mais pas les puissances apparentes.
- **Relèvement du facteur de puissance :** un condensateur en parallèle fournit $Q_C = C\omega U^2$, d'où $C = \dfrac{P(\tan\varphi - \tan\varphi')}{U^2\omega}$.

## 3. Résonance du RLC série

- $\omega_0 = \dfrac{1}{\sqrt{LC}}$ et $Q = \dfrac{L\omega_0}{R} = \dfrac{1}{RC\omega_0} = \dfrac1R\sqrt{\dfrac LC}$.
- **Résonance en intensité** à $\omega_0$ exactement : $Z = R$, $I_\text{max} = \frac UR$. Bande passante à $-3$ dB : $\Delta\omega = \dfrac{\omega_0}{Q}$.
- **Surtension :** $U_C(\omega_0) = U_L(\omega_0) = Q\,U$.
- **Résonance en tension** aux bornes de $C$ : elle n'existe que si $Q > \frac{1}{\sqrt 2}$, et se produit légèrement en dessous de $\omega_0$.

## 4. Filtres et diagrammes de Bode

- **Fonction de transfert** $\underline H(j\omega) = \frac{\underline U_s}{\underline U_e}$ ; gain $G_\text{dB} = 20\log|\underline H|$ ; phase $\varphi = \arg \underline H$. On trace en fonction de $\log\omega$.
- **Formes canoniques**, avec $x = \frac{\omega}{\omega_0}$ :

| Filtre | $\underline H$ | Asymptotes |
|---|---|---|
| Passe-bas d'ordre 1 | $\dfrac{H_0}{1 + jx}$ | 0, puis $-20$ dB/déc |
| Passe-haut d'ordre 1 | $\dfrac{H_0\,jx}{1 + jx}$ | $+20$ dB/déc, puis 0 |
| Passe-bas d'ordre 2 | $\dfrac{H_0}{1 - x^2 + j\frac xQ}$ | 0, puis $-40$ dB/déc |
| Passe-bande d'ordre 2 | $\dfrac{H_0}{1 + jQ\left(x - \frac1x\right)}$ | $+20$, puis $-20$ dB/déc |

- **Coupure à $-3$ dB :** $|\underline H| = \dfrac{H_\text{max}}{\sqrt2}$. Pour l'ordre 1, $\varphi = \mp 45°$ à la coupure.
- **Comportement d'un filtre :** chaque harmonique d'un signal périodique est multiplié par $|\underline H(\omega_k)|$ et déphasé de $\varphi(\omega_k)$.
- Un passe-bas se comporte en **intégrateur** loin au-delà de sa coupure ; un passe-haut se comporte en **dérivateur** loin en deçà.
- **Attention à la charge :** une fonction de transfert calculée à vide change dès qu'on branche une charge. On peut mettre un suiveur pour isoler les étages.

## 5. Quadripôles

- **Paramètres impédance :** $V_1 = Z_{11}I_1 + Z_{12}I_2$ et $V_2 = Z_{21}I_1 + Z_{22}I_2$, avec les courants entrants. On mesure $Z_{11}$ et $Z_{21}$ avec la sortie ouverte ($I_2 = 0$).
- **Autres jeux de paramètres :** admittance $[Y] = [Z]^{-1}$ ; hybrides $[h]$ (transistor) ; transfert $[T]$ (chaîne), pratique pour les **mises en cascade**, car les matrices se multiplient.
- **Réciprocité :** $Z_{12} = Z_{21}$ pour un réseau passif de $R$, $L$, $C$. **Symétrie :** $Z_{11} = Z_{22}$.
- **Grandeurs utiles** avec une charge $Z_L$ :
$$Z_e = Z_{11} - \frac{Z_{12}Z_{21}}{Z_{22} + Z_L}, \qquad A_v = \frac{Z_{21}Z_L}{Z_{11}(Z_{22} + Z_L) - Z_{12}Z_{21}}.$$

## 6. Amplificateur opérationnel

- **AO idéal :** $i_+ = i_- = 0$ ; en régime **linéaire**, nécessairement avec une contre-réaction sur l'entrée $-$, on a $v_+ = v_-$. En régime **saturé**, $v_s = \pm V_\text{sat}$ selon le signe de $v_+ - v_-$.
- **Montages de base :**

| Montage | Relation |
|---|---|
| Suiveur | $v_s = v_e$ |
| Inverseur | $v_s = -\dfrac{R_2}{R_1}v_e$ |
| Non-inverseur | $v_s = \left(1 + \dfrac{R_2}{R_1}\right)v_e$ |
| Sommateur inverseur | $v_s = -R'\sum \dfrac{v_k}{R_k}$ |
| Intégrateur | $v_s = -\dfrac{1}{RC}\int v_e\,\mathrm{d}t$ |
| Dérivateur | $v_s = -RC\,\dfrac{\mathrm{d}v_e}{\mathrm{d}t}$ |
| Comparateur (sans contre-réaction) | $v_s = \pm V_\text{sat}$ |

- **Méthode :** écrire la loi des nœuds (ou Millman) en $v_-$ et en $v_+$, puis poser $v_+ = v_-$.
- **Limites réelles :** saturation ($\approx$ tension d'alimentation), vitesse de balayage (*slew rate*), produit gain-bande et tension de décalage.

## 7. Pièges fréquents

- Mélanger valeurs efficaces et amplitudes : $U_\text{max} = U\sqrt2$ en sinusoïdal.
- Oublier que $\cos\varphi$ se rapporte au déphasage **de $u$ par rapport à $i$** (positif pour un circuit inductif).
- Écrire $v_+ = v_-$ pour un montage sans contre-réaction négative.
- Utiliser une fonction de transfert « à vide » alors que la sortie est chargée.
