---
ue: STI 1061
matiere: TP Laboratoire de physique 1
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 1
type: sn
annee: 2025-2026
date: 10 février 2026
duree: 2 h
examinateur: Dr Atouk
citation: Lorsque vous pouvez mesurer ce dont vous parlez et l'exprimer par un nombre, vous savez quelque chose de votre sujet.
auteur: Lord Kelvin, conférence « Electrical Units of Measurement » (1883)
---

# Sujet

**Consigne générale :** pour chaque résultat, déterminer la grandeur, son incertitude, et écrire correctement le résultat. La propreté de la copie est prise en compte.

## Exercice 1 — Calcul d'incertitudes (2 pts)

Un cylindre homogène a une masse $m = (805{,}0 \pm 0{,}1)$ g, un diamètre $d = (38{,}0 \pm 0{,}1)$ mm et une hauteur $h = (40{,}0 \pm 0{,}2)$ mm. Déterminer avec précision sa masse volumique.

## Exercice 2 — Lecture sur les appareils (3 pts)

Le cadran d'un ampèremètre est représenté ci-dessous (figure 1). L'appareil est sur le calibre 10 mA. Les autres calibres disponibles sont : 0,3 mA ; 1 mA ; 3 mA ; 30 mA. La classe de l'appareil est 1.

![Figure 1 — Cadran de l'ampèremètre (deux échelles : 0–100 et 0–30)](fig/tp-sn-ampere.svg)

Déterminer avec précision, pour chaque échelle, la valeur lue et l'intensité correspondante. Commenter les résultats. Le calibre est-il approprié ?

## Exercice 3 — Lecture à l'oscilloscope (4 pts)

On alimente un dipôle $R$ série $C$ à l'aide d'un GBF. On veut déterminer la fréquence, puis la capacité, ainsi que leurs incertitudes, à l'aide d'un oscilloscope. On visualise sur la voie 1 la tension $U_R$ aux bornes de la résistance et sur la voie 2 la tension $U_{RC}$ aux bornes du dipôle $RC$ (figure 2). On donne $R = 150\ \Omega$ (incertitude de la boîte de résistances négligeable) et la base de temps $2$ ms/div. Les sensibilités verticales des deux voies ne sont pas données.

![Figure 2 — Oscillogramme : voie 1, tension aux bornes de R ; voie 2, tension aux bornes du dipôle RC](fig/tp-sn-osc.svg)

Représenter le diagramme de Fresnel associé, puis déterminer avec précision la fréquence et la capacité.

## Exercice 4 — Optique : focale d'une lentille (5 pts)

On mesure (en mm) la distance objet-lentille $|p|$ et la distance lentille-écran $p'$. On obtient :

| $\lvert p\rvert$ (mm) | 180 | 120 | 100 | 70 | 50 | 40 | 30 |
|---|---|---|---|---|---|---|---|
| $p'$ (mm) | 20 | 21 | 22 | 24 | 28 | 33 | 45 |

On porte les points $\left(\dfrac{1}{|p|},\ \dfrac{1}{p'}\right)$ dans un repère orthogonal.

1. Vérifier que ces points sont sensiblement alignés.
2. Montrer que la droite ainsi obtenue permet de déterminer la distance focale.
3. Déterminer la distance focale. Quelle est la nature de la lentille ?

## Exercice 5 — Pendule simple (6 pts)

On désire déterminer, à l'aide du pendule simple du laboratoire, l'angle limite des oscillations isochrones.

1. Donner l'expression de la période $T$ du mouvement en fonction de la durée $t$ de $n$ oscillations. Déterminer son incertitude.
2. Pour différents angles $\theta$, on mesure la durée $t$ de $n = 20$ oscillations :

| $\theta$ (°) | 50 | 40 | 30 | 20 | 15 | 10 | 5 |
|---|---|---|---|---|---|---|---|
| $t$ (s) | 41,9 | 41,2 | 40,7 | 40,3 | 40,2 | 40,1 | 40,0 |
| $\Delta T$ (s) | | | | | | | |
| $T$ (s) | | | | | | | |

3. Après avoir complété le tableau, tracer le graphe $T = f(\theta)$. On donne $\Delta\theta = 1°$, $\Delta t = 0{,}5$ s, $\Delta n = 0$.
4. Exploiter ce graphe pour déterminer l'angle $\theta_{\max}$ correspondant à la limite des oscillations isochrones.

# Corrigé

## Exercice 1

**Expression.** Le volume du cylindre est $V = \pi \left(\dfrac{d}{2}\right)^2 h = \dfrac{\pi d^2 h}{4}$, donc
$$\rho = \frac{m}{V} = \frac{4m}{\pi d^2 h}.$$

**Incertitude** (différentielle logarithmique) : $\ln\rho = \ln 4 + \ln m - \ln \pi - 2\ln d - \ln h$, d'où
$$\frac{\Delta\rho}{\rho} = \frac{\Delta m}{m} + 2\,\frac{\Delta d}{d} + \frac{\Delta h}{h}.$$

**Application numérique** (en cm) : $V = \dfrac{\pi \times 3{,}80^2 \times 4{,}00}{4} = 45{,}36\ \text{cm}^3$ et
$$\rho = \frac{805{,}0}{45{,}36} = 17{,}75\ \text{g·cm}^{-3}.$$
$$\frac{\Delta\rho}{\rho} = \frac{0{,}1}{805} + 2\times\frac{0{,}1}{38} + \frac{0{,}2}{40} = 0{,}00012 + 0{,}00526 + 0{,}00500 = 0{,}0104,$$
soit $\Delta\rho = 17{,}75 \times 0{,}0104 = 0{,}18 \approx 0{,}2\ \text{g·cm}^{-3}$.

**Résultat :** $\rho = (17{,}7 \pm 0{,}2)\ \text{g·cm}^{-3} = (17{,}7 \pm 0{,}2) \times 10^{3}\ \text{kg·m}^{-3}$ (incertitude relative de 1 %).

On remarque que la masse est mesurée très précisément ; ce sont le diamètre (compté deux fois) et la hauteur qui limitent la précision.

## Exercice 2

**Lectures.** L'aiguille indique :
- sur l'échelle 0–100 (une division = 1) : $L_1 = 25{,}5$ divisions ;
- sur l'échelle 0–30 (une division = 0,5) : $L_2 = 7{,}6$ divisions.

L'incertitude de lecture vaut une demi-plus-petite-division : $\Delta L_1 = 0{,}5$ et $\Delta L_2 = 0{,}25$.

**Intensité.** $I = \dfrac{\text{calibre} \times L}{E}$, où $E$ est le nombre total de divisions de l'échelle.
$$I_1 = \frac{10 \times 25{,}5}{100} = 2{,}55\ \text{mA}, \qquad I_2 = \frac{10 \times 7{,}6}{30} = 2{,}53\ \text{mA}.$$

**Incertitude.** Elle cumule l'incertitude de classe et l'incertitude de lecture :
$$\Delta I = \frac{\text{classe} \times \text{calibre}}{100} + \frac{\text{calibre} \times \Delta L}{E}.$$
- Échelle 0–100 : $\Delta I_1 = \dfrac{1 \times 10}{100} + \dfrac{10 \times 0{,}5}{100} = 0{,}10 + 0{,}05 = 0{,}15\ \text{mA}$ ;
- Échelle 0–30 : $\Delta I_2 = 0{,}10 + \dfrac{10 \times 0{,}25}{30} = 0{,}10 + 0{,}08 = 0{,}18\ \text{mA}$.

**Résultats :** $I = (2{,}6 \pm 0{,}2)$ mA sur les deux échelles.

**Commentaire.** Les deux échelles donnent la même valeur, aux incertitudes près ; l'échelle 0–100, plus finement graduée, est un peu plus précise. Mais l'aiguille ne dévie qu'au quart du cadran : l'incertitude relative atteint $0{,}15/2{,}55 \approx 6\ \%$, car l'incertitude de classe est calculée sur le calibre et non sur la valeur lue.

**Le calibre 10 mA n'est pas approprié.** Il faut choisir le plus petit calibre supérieur à la valeur mesurée, ici **3 mA** ($2{,}55 < 3$). L'aiguille dévierait alors aux $85\ \%$ du cadran, et $\Delta I = \dfrac{1\times 3}{100} + \dfrac{3\times 0{,}5}{100} = 0{,}045$ mA, soit une incertitude relative d'environ $1{,}8\ \%$.

## Exercice 3

**Diagramme de Fresnel.** Dans un circuit série, l'intensité $i$ est commune ; on la prend comme origine des phases. $U_R = RI$ est en phase avec $i$ ; $U_C = \dfrac{I}{C\omega}$ est en retard de $\dfrac{\pi}{2}$ sur $i$ ; $\vec U_{RC} = \vec U_R + \vec U_C$ est en retard d'un angle $\varphi$ sur $i$.

![Diagramme de Fresnel du dipôle RC (angle non à l'échelle)](fig/tp-sn-fresnel.svg)

On en tire
$$\tan\varphi = \frac{U_C}{U_R} = \frac{1}{RC\omega} = \frac{1}{2\pi R f C}, \qquad \text{d'où} \qquad C = \frac{1}{2\pi R f \tan\varphi}.$$

Sur l'oscillogramme, $U_R$ atteint ses maxima avant $U_{RC}$ : c'est bien $U_{RC}$ qui est en retard, comme le prévoit le diagramme.

**Fréquence.** Une période occupe $2{,}7$ divisions : $T = 2{,}7 \times 2 = 5{,}4$ ms. L'incertitude de lecture est d'une demi-sous-division : $\Delta T = \dfrac{1}{2} \times 0{,}2 \times 2 = 0{,}2$ ms.
$$f = \frac{1}{T} = \frac{1}{5{,}4 \times 10^{-3}} = 185\ \text{Hz}, \qquad \Delta f = \frac{\Delta T}{T^2} = f\,\frac{\Delta T}{T} = 185 \times \frac{0{,}2}{5{,}4} = 7\ \text{Hz}.$$
**Résultat :** $f = (185 \pm 7)$ Hz.

**Déphasage.** Le décalage entre deux maxima correspondants est $\Delta t = 0{,}6\ \text{div} \times 2 = 1{,}2$ ms, avec $\delta(\Delta t) = 0{,}2$ ms.
$$\varphi = 2\pi\,\frac{\Delta t}{T} = 360° \times \frac{1{,}2}{5{,}4} = 80°, \qquad \frac{\Delta\varphi}{\varphi} = \frac{\delta(\Delta t)}{\Delta t} + \frac{\Delta T}{T} = 0{,}167 + 0{,}037 = 0{,}20,$$
soit $\Delta\varphi = 16° \approx 0{,}28$ rad. **Résultat :** $\varphi = (80 \pm 16)°$.

**Capacité.**
$$C = \frac{1}{2\pi \times 150 \times 185 \times \tan 80°} = \frac{1}{2\pi \times 150 \times 185 \times 5{,}67} \approx 1{,}0 \times 10^{-6}\ \text{F}.$$
Incertitude ($\Delta R = 0$) : comme $\dfrac{\mathrm d}{\mathrm d\varphi}\left(\dfrac{1}{\tan\varphi}\right) = -\dfrac{1}{\sin^2\varphi}$,
$$\frac{\Delta C}{C} = \frac{\Delta f}{f} + \frac{\Delta\varphi}{\sin\varphi\cos\varphi} = 0{,}037 + \frac{0{,}28}{0{,}985 \times 0{,}174} \approx 0{,}04 + 1{,}65 = 1{,}7.$$
**Résultat :** $C \approx 1\ \mu\text{F}$, avec $\Delta C \approx 1{,}7\ \mu\text{F}$.

**Commentaire.** L'incertitude dépasse la valeur : la mesure ne permet pas de conclure. Le déphasage est proche de $90°$, là où $\tan\varphi$ varie très vite, et le décalage $\Delta t$ ne couvre que 0,6 division. Pour mieux faire : réduire la base de temps (ex. 0,5 ms/div) pour étaler $\Delta t$ ; choisir une fréquence qui donne $\varphi$ voisin de $45°$ ($f \approx \dfrac{1}{2\pi R C} \approx 1$ kHz) ; ou utiliser la méthode de Lissajous (mode XY).

## Exercice 4

**1. Alignement.** On calcule les inverses (en $10^{-3}\ \text{mm}^{-1}$) :

| $1/\lvert p\rvert$ | 5,56 | 8,33 | 10,0 | 14,3 | 20,0 | 25,0 | 33,3 |
|---|---|---|---|---|---|---|---|
| $1/p'$ | 50,0 | 47,6 | 45,5 | 41,7 | 35,7 | 30,3 | 22,2 |

![Tracé de 1/p′ en fonction de 1/|p| et droite moyenne](fig/tp-sn-lentille.svg)

Les points sont sensiblement alignés sur une droite décroissante (la régression donne une pente $-1{,}01$, très proche de $-1$).

**2. Pourquoi la droite donne la focale.** Relation de conjugaison de Descartes, avec $\overline{OA} = -|p|$ (objet réel) et $\overline{OA'} = p'$ :
$$\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'} \quad\Longrightarrow\quad \frac{1}{p'} = -\frac{1}{|p|} + \frac{1}{f'}.$$
Le graphe de $\dfrac{1}{p'}$ en fonction de $\dfrac{1}{|p|}$ est donc une droite de pente $-1$, dont l'ordonnée à l'origine (et aussi l'abscisse à l'origine) vaut $\dfrac{1}{f'}$.

**3. Focale.** L'ordonnée à l'origine lue sur la droite est $55{,}8 \times 10^{-3}\ \text{mm}^{-1}$, d'où $f' = \dfrac{1}{0{,}0558} = 17{,}9$ mm. Vérification point par point : $f' = \left(\dfrac{1}{|p|} + \dfrac{1}{p'}\right)^{-1}$ donne 18,0 ; 17,9 ; 18,0 ; 17,9 ; 17,9 ; 18,1 ; 18,0 mm.

**Résultat :** $f' = (18{,}0 \pm 0{,}2)$ mm. Comme $f' > 0$ (et que l'image se forme sur un écran, donc est réelle), la lentille est **convergente**.

## Exercice 5

**1. Période.** $n$ oscillations durent $t$, donc
$$T = \frac{t}{n}, \qquad \frac{\Delta T}{T} = \frac{\Delta t}{t} + \frac{\Delta n}{n} \quad\Longrightarrow\quad \Delta T = \frac{\Delta t}{n} \ \ (\text{car } \Delta n = 0).$$
Mesurer 20 oscillations divise l'incertitude par 20 : c'est tout l'intérêt de la méthode.

**2. Tableau complété** ($\Delta T = 0{,}5/20 = 0{,}025$ s pour toutes les mesures) :

| $\theta$ (°) | 50 | 40 | 30 | 20 | 15 | 10 | 5 |
|---|---|---|---|---|---|---|---|
| $t$ (s) | 41,9 | 41,2 | 40,7 | 40,3 | 40,2 | 40,1 | 40,0 |
| $\Delta T$ (s) | 0,025 | 0,025 | 0,025 | 0,025 | 0,025 | 0,025 | 0,025 |
| $T$ (s) | 2,095 | 2,060 | 2,035 | 2,015 | 2,010 | 2,005 | 2,000 |

**3. Graphe** (barres d'incertitude $\pm\Delta T$ ; $\Delta\theta = 1°$ trop petit pour être visible) :

![Période du pendule en fonction de l'amplitude](fig/tp-sn-pendule.svg)

**4. Angle limite.** Aux petits angles, la courbe présente un palier : $T_0 = (2{,}000 \pm 0{,}025)$ s. On parle d'oscillations isochrones tant que l'écart $T - T_0$ reste inférieur à l'incertitude $\Delta T$, c'est-à-dire tant que la courbe reste sous la droite $T = T_0 + \Delta T = 2{,}025$ s. Elle la franchit entre $20°$ (écart $0{,}015$ s) et $30°$ (écart $0{,}035$ s), vers $\theta \approx 25°$.

**Résultat :** $\theta_{\max} \approx 25°$ ; en pratique, on travaille avec $\theta \le 20°$.

**Remarque.** La formule de Borda, $T \approx T_0\left(1 + \dfrac{\theta^2}{16}\right)$ ($\theta$ en radians), redonne toutes les mesures : par exemple $2{,}000 \times (1 + 0{,}873^2/16) = 2{,}095$ s pour $50°$. La condition $\theta^2/16 < \Delta T/T_0 = 1{,}25\ \%$ donne $\theta < 0{,}45$ rad $\approx 26°$, ce qui confirme la lecture graphique. Enfin, $T_0 = 2\pi\sqrt{L/g}$ permettrait d'obtenir $g$ si la longueur $L$ du fil était donnée ; avec $T_0 = 2{,}00$ s, on trouve $L \approx 0{,}99$ m pour $g = 9{,}81\ \text{m·s}^{-2}$.
