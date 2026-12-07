---
ue: STI 2033
matiere: Électrocinétique
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: td
num: 1
titre: Régime sinusoïdal, puissance, filtres, quadripôles et AO
annee: 2025-2026
citation: Rien n'est trop merveilleux pour être vrai, si cela est cohérent avec les lois de la nature.
auteur: Michael Faraday, journal de laboratoire (19 mars 1849)
---

# Sujet

**Objectifs :** utiliser les impédances complexes, étudier la résonance, relever un facteur de puissance, tracer un diagramme de Bode, manipuler les paramètres d'un quadripôle et analyser des montages à amplificateur opérationnel idéal.

## Exercice 1 — Circuit RLC série et résonance

Un circuit $RLC$ série ($R = 100\ \Omega$, $L = 0{,}1$ H, $C = 1\ \mu$F) est alimenté par une tension sinusoïdale de valeur efficace $U = 10$ V et de pulsation $\omega$ réglable.

1. Exprimer l'impédance complexe $\underline Z$ du circuit et la valeur efficace $I(\omega)$ du courant.
2. Calculer la pulsation de résonance $\omega_0$, la fréquence $f_0$ et le facteur de qualité $Q = \dfrac{L\omega_0}{R}$.
3. À la résonance, calculer $I$ et la tension efficace $U_C$ aux bornes du condensateur. Commenter.
4. Calculer la bande passante à $-3$ dB, $\Delta\omega$ et $\Delta f$.

## Exercice 2 — Relèvement du facteur de puissance

Une installation alimentée sous $U = 230$ V, $f = 50$ Hz, absorbe une puissance active $P = 2$ kW avec un facteur de puissance $\cos\varphi = 0{,}7$ (inductif).

1. Calculer l'intensité efficace $I$ et la puissance réactive $Q$.
2. On veut relever le facteur de puissance à $0{,}95$ en plaçant un condensateur en parallèle. Calculer sa capacité $C$.
3. Calculer la nouvelle intensité en ligne. Quel est l'intérêt pour le fournisseur d'électricité ?

## Exercice 3 — Filtre RC passe-bas

On considère le filtre $RC$ (sortie aux bornes de $C$), avec $R = 1\ \text{k}\Omega$ et $C = 100$ nF, à vide.

1. Établir la fonction de transfert $\underline H(j\omega) = \dfrac{\underline U_s}{\underline U_e}$ et la mettre sous forme canonique.
2. Calculer la pulsation et la fréquence de coupure.
3. Tracer le diagramme de Bode asymptotique (gain et phase) et placer les points réels à $\omega_c$.
4. On applique $u_e(t) = 2 + 3\cos(2\pi \cdot 100\,t) + \cos(2\pi \cdot 20\,000\,t)$ (en volts). Donner $u_s(t)$ en régime permanent. Quel est le rôle du filtre ?

## Exercice 4 — Filtre passe-bande RLC

On reprend le circuit de l'exercice 1 et l'on prend la sortie aux bornes de $R$.

1. Montrer que $\underline H = \dfrac{1}{1 + jQ\left(x - \frac1x\right)}$ avec $x = \dfrac{\omega}{\omega_0}$.
2. Étudier le gain : valeur maximale, comportements asymptotiques (pentes en dB/décade).
3. Retrouver l'expression de la bande passante et vérifier le résultat de l'exercice 1.

## Exercice 5 — Quadripôle en T

Un quadripôle en T est formé d'une résistance $Z_1 = 100\ \Omega$ en entrée, d'une résistance $Z_2 = 200\ \Omega$ transversale et d'une résistance $Z_3 = 100\ \Omega$ en sortie.

1. Déterminer sa matrice impédance $\begin{pmatrix} Z_{11} & Z_{12} \\ Z_{21} & Z_{22} \end{pmatrix}$ (courants entrants aux deux accès).
2. La sortie est chargée par $R_L = 300\ \Omega$. Calculer l'impédance d'entrée $Z_e$ et le gain en tension $A_v = \dfrac{V_2}{V_1}$.
3. Vérifier ces résultats par un calcul direct (associations de résistances, diviseurs de tension).

## Exercice 6 — Amplificateur opérationnel idéal

L'AO est idéal et fonctionne en régime linéaire, alimenté en $\pm 15$ V.

1. **Inverseur :** $R_1 = 10\ \text{k}\Omega$ à l'entrée, $R_2 = 47\ \text{k}\Omega$ en contre-réaction. Établir $\dfrac{v_s}{v_e}$ et l'impédance d'entrée.
2. **Non-inverseur :** mêmes résistances. Établir $\dfrac{v_s}{v_e}$. Quelle est l'impédance d'entrée ?
3. **Sommateur inverseur :** deux entrées $v_1$, $v_2$ par des résistances $R$, contre-réaction $R'$. Établir $v_s$.
4. **Intégrateur :** $R = 10\ \text{k}\Omega$ à l'entrée, $C = 100$ nF en contre-réaction. On applique un signal carré $\pm 1$ V de fréquence 500 Hz. Établir la relation entre $v_s$ et $v_e$, puis décrire $v_s(t)$ (forme, pentes, amplitude crête à crête). Pourquoi ajoute-t-on en pratique une résistance en parallèle sur $C$ ?

# Corrigé

## Exercice 1

**1.** $\underline Z = R + j\left(L\omega - \dfrac{1}{C\omega}\right)$ et
$$I(\omega) = \frac{U}{|\underline Z|} = \frac{U}{\sqrt{R^2 + \left(L\omega - \frac{1}{C\omega}\right)^2}}.$$

**2.** $I$ est maximale quand la partie imaginaire s'annule :
$$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0{,}1 \times 10^{-6}}} \approx 3\,162\ \text{rad/s}, \qquad f_0 = \frac{\omega_0}{2\pi} \approx 503\ \text{Hz},$$
$$Q = \frac{L\omega_0}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{316{,}2}{100} \approx 3{,}16.$$

**3.** À la résonance, $\underline Z = R$ : $I_0 = \dfrac{U}{R} = 0{,}1$ A. Puis
$$U_C = \frac{I_0}{C\omega_0} = \frac{0{,}1}{10^{-6} \times 3\,162} \approx 31{,}6\ \text{V} = Q\,U.$$
**Commentaire :** c'est la **surtension** à la résonance. Le condensateur supporte plus de trois fois la tension d'alimentation. Il faut en tenir compte pour choisir sa tension de service.

**4.** Les pulsations de coupure vérifient $I = \frac{I_0}{\sqrt2}$, c'est-à-dire $\left|L\omega - \frac{1}{C\omega}\right| = R$. Leur différence vaut
$$\Delta\omega = \frac{R}{L} = \frac{\omega_0}{Q} = 1\,000\ \text{rad/s}, \qquad \Delta f = \frac{\Delta\omega}{2\pi} \approx 159\ \text{Hz}.$$

## Exercice 2

**1.** $I = \dfrac{P}{U\cos\varphi} = \dfrac{2\,000}{230 \times 0{,}7} \approx \boxed{12{,}4\ \text{A}}$. Avec $\tan\varphi = \dfrac{\sqrt{1 - 0{,}49}}{0{,}7} \approx 1{,}020$ :
$$Q = P\tan\varphi \approx \boxed{2\,040\ \text{var}}.$$

**2.** Le condensateur ne change pas $P$ ; il fournit une puissance réactive $Q_C = C\omega U^2$. Avec $\tan\varphi' = \dfrac{\sqrt{1 - 0{,}95^2}}{0{,}95} \approx 0{,}329$ :
$$Q_C = P(\tan\varphi - \tan\varphi') \approx 2\,000 \times 0{,}691 \approx 1\,383\ \text{var},$$
$$C = \frac{Q_C}{U^2\omega} = \frac{1\,383}{230^2 \times 100\pi} \approx \boxed{83\ \mu\text{F}}.$$

**3.** $I' = \dfrac{P}{U\cos\varphi'} = \dfrac{2\,000}{230 \times 0{,}95} \approx \boxed{9{,}2\ \text{A}}$. Le courant en ligne baisse de 26 % pour la même puissance utile. Les pertes par effet Joule dans les lignes ($R_\text{ligne} I^2$) baissent d'environ 45 %, et l'on peut utiliser des câbles et des transformateurs moins chers. C'est pourquoi les fournisseurs pénalisent un mauvais $\cos\varphi$.

## Exercice 3

**1.** Diviseur de tension à vide :
$$\underline H = \frac{1/(jC\omega)}{R + 1/(jC\omega)} = \frac{1}{1 + jRC\omega} = \frac{1}{1 + j\dfrac{\omega}{\omega_c}}, \qquad \omega_c = \frac{1}{RC}.$$

**2.** $\omega_c = \dfrac{1}{10^3 \times 10^{-7}} = 10^4\ \text{rad/s}$ et $f_c = \dfrac{\omega_c}{2\pi} \approx 1\,592$ Hz.

**3.** Avec $x = \frac{\omega}{\omega_c}$ : $G_\text{dB} = -10\log(1 + x^2)$ et $\varphi = -\arctan x$.
- **Basses fréquences** ($x \ll 1$) : asymptote $G = 0$ dB, $\varphi = 0$.
- **Hautes fréquences** ($x \gg 1$) : $G \approx -20\log x$, asymptote de pente **$-20$ dB/décade** ; $\varphi \to -90°$.
- **À la coupure** ($x = 1$) : $G = -3$ dB (les asymptotes se coupent en 0 dB) et $\varphi = -45°$.

**4.** On traite chaque composante séparément (linéarité) :
- **Continu** ($\omega = 0$) : $\underline H = 1$, la composante continue 2 V passe intégralement.
- **100 Hz** ($x \approx 0{,}063$) : $|\underline H| \approx 0{,}998$ et $\varphi \approx -3{,}6°$.
- **20 kHz** ($x \approx 12{,}6$) : $|\underline H| = \frac{1}{\sqrt{1 + 12{,}6^2}} \approx 0{,}079$ et $\varphi \approx -85{,}5°$.
$$\begin{aligned} u_s(t) \approx{}& 2 + 3{,}0\cos(2\pi \cdot 100\,t - 3{,}6°) \\ &+ 0{,}079\cos(2\pi \cdot 20\,000\,t - 85{,}5°).\end{aligned}$$
Le filtre **élimine presque entièrement la composante haute fréquence** (parasite, bruit) et conserve le signal utile basse fréquence.

## Exercice 4

**1.** $\underline H = \dfrac{R}{R + j\left(L\omega - \frac{1}{C\omega}\right)}$. On divise par $R$, et l'on utilise $\frac{L\omega}{R} = Q x$ et $\frac{1}{RC\omega} = \frac{Q}{x}$ (car $\frac{1}{RC\omega_0} = \frac{L\omega_0}{R} = Q$) :
$$\underline H = \frac{1}{1 + jQ\left(x - \frac1x\right)}.$$

**2.** $|\underline H| = \dfrac{1}{\sqrt{1 + Q^2\left(x - \frac1x\right)^2}} \le 1$, avec le maximum $1$ (0 dB) atteint pour $x = 1$.
- Si $x \ll 1$, $\underline H \approx \frac{jx}{Q}$ : $G \approx 20\log x - 20\log Q$, pente **$+20$ dB/décade**.
- Si $x \gg 1$, $\underline H \approx \frac{1}{jQx}$ : pente **$-20$ dB/décade**.

C'est un **passe-bande** d'ordre 2.

**3.** Coupure à $-3$ dB : $Q\left|x - \frac1x\right| = 1$, c'est-à-dire $x^2 \mp \frac{x}{Q} - 1 = 0$. Les racines positives sont $x_{1,2} = \mp\frac{1}{2Q} + \sqrt{\frac{1}{4Q^2} + 1}$, d'où $x_2 - x_1 = \frac1Q$ et
$$\Delta\omega = \frac{\omega_0}{Q} = \frac{3\,162}{3{,}16} \approx 1\,000\ \text{rad/s},$$
ce qui confirme l'exercice 1. Plus $Q$ est grand, plus le filtre est **sélectif**.

## Exercice 5

**1.** Si l'accès 2 est ouvert ($I_2 = 0$), $I_1$ traverse $Z_1$ et $Z_2$ : $Z_{11} = Z_1 + Z_2 = 300\ \Omega$, et $V_2$ est la tension aux bornes de $Z_2$ : $Z_{21} = Z_2 = 200\ \Omega$. Par symétrie du raisonnement, $Z_{22} = Z_2 + Z_3 = 300\ \Omega$ et $Z_{12} = Z_2 = 200\ \Omega$.
$$[Z] = \begin{pmatrix} 300 & 200 \\ 200 & 300 \end{pmatrix}\ \Omega.$$
Le quadripôle est **réciproque** ($Z_{12} = Z_{21}$) et **symétrique** ($Z_{11} = Z_{22}$).

**2.** Avec $V_2 = -R_L I_2$ :
$$V_2 = Z_{21}I_1 + Z_{22}I_2 \ \Rightarrow\ V_2 = \frac{Z_{21}R_L}{R_L + Z_{22}}\,I_1, \qquad V_1 = \left(Z_{11} - \frac{Z_{12}Z_{21}}{Z_{22} + R_L}\right)I_1.$$
$$Z_e = 300 - \frac{200^2}{300 + 300} \approx \boxed{233{,}3\ \Omega}, \qquad A_v = \frac{Z_{21}R_L}{Z_{11}(Z_{22} + R_L) - Z_{12}Z_{21}} = \frac{60\,000}{140\,000} \approx \boxed{0{,}429}.$$

**3.** **Calcul direct :** $Z_3 + R_L = 400\ \Omega$ est en parallèle avec $Z_2 = 200\ \Omega$, ce qui donne $133{,}3\ \Omega$ ; donc $Z_e = 100 + 133{,}3 = 233{,}3\ \Omega$. Deux diviseurs de tension successifs donnent
$$A_v = \frac{133{,}3}{233{,}3} \times \frac{300}{400} \approx 0{,}571 \times 0{,}75 \approx 0{,}429.$$

## Exercice 6

AO idéal en régime linéaire : $v_+ = v_-$ et les courants d'entrée sont nuls.

**1.** $v_- = v_+ = 0$ (masse virtuelle). Le même courant traverse $R_1$ et $R_2$ : $\dfrac{v_e}{R_1} = -\dfrac{v_s}{R_2}$, donc
$$\frac{v_s}{v_e} = -\frac{R_2}{R_1} = -4{,}7.$$
L'impédance d'entrée vaut $R_1 = 10\ \text{k}\Omega$.

**2.** $v_- = v_e$ et $v_- = \dfrac{R_1}{R_1 + R_2}\,v_s$ (diviseur de tension), donc
$$\frac{v_s}{v_e} = 1 + \frac{R_2}{R_1} = 5{,}7.$$
L'impédance d'entrée est infinie pour un AO idéal (très grande en pratique) : le montage ne perturbe pas la source.

**3.** Loi des nœuds en $v_- = 0$ : $\dfrac{v_1}{R} + \dfrac{v_2}{R} + \dfrac{v_s}{R'} = 0$, donc
$$v_s = -\frac{R'}{R}\,(v_1 + v_2).$$

**4.** Le courant $i = \frac{v_e}{R}$ charge $C$ : $i = -C\dfrac{\mathrm{d}v_s}{\mathrm{d}t}$, donc
$$v_s(t) = -\frac{1}{RC}\int v_e\,\mathrm{d}t + \text{cte}, \qquad RC = 10^{-3}\ \text{s}.$$
Sur une demi-période ($T/2 = 1$ ms), $v_e = \pm 1$ V est constante : $v_s$ varie linéairement, avec une pente $\mp\dfrac{1}{RC} = \mp 1\,000$ V/s. On obtient un **signal triangulaire** de variation $1\,000 \times 10^{-3} = 1$ V par demi-période, soit **1 V crête à crête**, en opposition avec le carré (pente négative quand $v_e = +1$ V).
**En pratique**, la moindre tension continue d'entrée (décalage de l'AO) est intégrée indéfiniment et finit par saturer la sortie à $\pm 15$ V. Une résistance en parallèle sur $C$ limite le gain en continu ; le montage reste intégrateur pour les fréquences très supérieures à $\frac{1}{2\pi R_p C}$.
