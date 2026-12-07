---
ue: STI 2053
matiere: TP Laboratoire de physique 2
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: tp
num: 5
titre: Utiliser le papier semi-logarithmique et log-log
annee: 2025-2026
citation: Ce grand livre qu'est l'univers est écrit dans la langue mathématique.
auteur: Galilée, L'Essayeur (1623)
---

# Sujet

**But :** savoir choisir le bon type de papier (ou d'échelle) pour transformer une loi exponentielle ou une loi de puissance en droite, puis en tirer les paramètres. Ce savoir-faire sert dans tous les TP : diagrammes de Bode, charge et décharge d'un condensateur, cinétique chimique, radioactivité.

## Rappels

- **Papier semi-log :** l'axe des abscisses est linéaire, l'axe des ordonnées est logarithmique (ou l'inverse). Une loi $y = A\,e^{kx}$ donne $\ln y = \ln A + kx$ : c'est une **droite**.
- **Papier log-log :** les deux axes sont logarithmiques. Une loi de puissance $y = K x^n$ donne $\log y = \log K + n\log x$ : c'est une **droite de pente $n$**.
- **Une décade** correspond à un facteur 10. Sur l'axe logarithmique, on ne place jamais 0, et les graduations ne sont pas régulières : entre 1 et 10, la graduation 2 est à 30 % de la décade, 3 à 48 %, 5 à 70 %.

## Question 1 — Décharge d'un condensateur

Un condensateur chargé sous $E = 10$ V se décharge dans une résistance. On relève :

| $t$ (s) | 0 | 0,5 | 1 | 1,5 | 2 | 3 |
|---|---|---|---|---|---|---|
| $u$ (V) | 10 | 6,07 | 3,68 | 2,23 | 1,35 | 0,50 |

1. Quelle loi attend-on ? Quel papier choisir ? Combien de décades faut-il sur l'axe logarithmique ?
2. Déterminer la constante de temps $\tau$ à partir de la droite.
3. Donner une méthode graphique rapide pour lire $\tau$ sur le papier semi-log.

## Question 2 — Diagramme de Bode

1. Pourquoi trace-t-on un diagramme de Bode sur papier semi-log ? Que porte-t-on sur chaque axe ?
2. Combien de décades faut-il pour un filtre de fréquence de coupure 1,6 kHz étudié de 20 Hz à 200 kHz ?

## Question 3 — Loi de puissance

On mesure la période $T$ d'un pendule simple pour plusieurs longueurs $\ell$, et l'on obtient une droite de pente $0{,}50$ sur papier log-log. Que peut-on en conclure ?

# Corrigé

## Question 1

**1.** On attend une décharge exponentielle $u = E\,e^{-t/\tau}$, d'où $\ln u = \ln E - \dfrac{t}{\tau}$. On choisit le **papier semi-log**, avec $t$ en abscisse linéaire et $u$ en ordonnée logarithmique. Les valeurs vont de 0,5 à 10 V : il faut **deux décades** (de 0,1 à 1 et de 1 à 10).

**2.** Les points sont alignés. Avec les points extrêmes :
$$\frac1\tau = \frac{\ln(10 / 0{,}50)}{3 - 0} = \frac{\ln 20}{3} \approx 0{,}999\ \text{s}^{-1} \quad\Longrightarrow\quad \boxed{\tau \approx 1{,}00\ \text{s}}.$$
On améliore la précision en traçant la **meilleure droite** à travers tous les points, ou par une régression linéaire de $\ln u$ en fonction de $t$.

**3.** On peut lire $\tau$ de deux façons :
- c'est le temps pour que $u$ soit divisée par $e \approx 2{,}718$ : de 10 V à 3,68 V, on lit $t = 1$ s ;
- le temps pour une **décade** (division par 10) vaut $\tau\ln 10 \approx 2{,}30\,\tau$. On lit l'abscisse où la droite passe de 10 V à 1 V, puis on divise par 2,30.

## Question 2

**1.** La fréquence varie sur plusieurs ordres de grandeur, et les asymptotes du gain sont des droites en fonction de $\log f$. On porte donc $f$ en abscisse **logarithmique**, et le gain en dB (déjà logarithmique) ou la phase en degrés en ordonnée **linéaire**.

**2.** De 20 Hz à 200 kHz, il y a un facteur $10^4$ : il faut **4 décades** (de 10 Hz à 100 kHz, plus le début de la cinquième). On choisit donc un papier à 5 décades. Une bonne pratique est de centrer la fréquence de coupure.

## Question 3

Une droite en log-log signifie une loi de puissance $T = K\,\ell^{\,n}$, de pente $n = 0{,}50$ : $T \propto \sqrt\ell$. C'est conforme à $T = 2\pi\sqrt{\dfrac{\ell}{g}}$. L'ordonnée à l'origine $\log K$, avec $K = \dfrac{2\pi}{\sqrt g}$, permet ensuite d'estimer $g$.
