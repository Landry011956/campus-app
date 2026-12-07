---
ue: STI 2053
matiere: TP Laboratoire de physique 2
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: tp
num: 3
titre: Diode, redressement et filtrage
annee: 2025-2026
citation: Quand le fait qu'on rencontre est en opposition avec une théorie régnante, il faut accepter le fait et abandonner la théorie.
auteur: Claude Bernard, Introduction à l'étude de la médecine expérimentale (1865)
---

# Sujet

**But du TP :** relever la caractéristique d'une diode, réaliser un redressement simple alternance puis double alternance (pont de Graetz), filtrer par un condensateur et mesurer le taux d'ondulation.

**Matériel type :** transformateur 230 V / 12 V, diodes 1N4007, pont de diodes, condensateurs électrochimiques, résistances de charge, oscilloscope, multimètres.

**Sécurité :** ne jamais toucher le primaire du transformateur (230 V). Respecter la **polarité** des condensateurs électrochimiques. Attention : les deux voies de l'oscilloscope ont une **masse commune**. Avec un pont de Graetz, on ne peut pas observer à la fois l'entrée et la sortie sans court-circuiter une diode.

## Rappels

- Diode au silicium : elle conduit pour $u_D \gtrsim 0{,}6$ à $0{,}7$ V (seuil $V_0$) et se bloque en inverse.
- Valeur moyenne d'une sinusoïde redressée d'amplitude $V_m$ : $\dfrac{V_m}{\pi}$ en simple alternance et $\dfrac{2V_m}{\pi}$ en double alternance.
- Filtrage par $C$ avec une charge $R$ : entre deux recharges, $C$ se décharge à courant quasi constant $I \approx \dfrac{V_m}{R}$. L'ondulation crête à crête vaut $\Delta V \approx \dfrac{I}{C f'}$, où $f'$ est la fréquence des recharges (50 Hz en simple alternance, 100 Hz en double).

## Question 1 — Caractéristique (préparation)

1. Proposer un montage pour relever $I_D = f(U_D)$ en direct, avec une résistance de protection. Pourquoi est-elle indispensable ?
2. Comment obtenir directement la caractéristique à l'oscilloscope (mode XY) ?

## Question 2 — Redressement (préparation)

Le secondaire délivre 12 V efficaces à 50 Hz ; la charge est $R = 1\ \text{k}\Omega$. On prend $V_0 = 0{,}7$ V.

1. Calculer l'amplitude $V_m$ au secondaire.
2. **Simple alternance** (une diode) : amplitude et valeur moyenne de la tension aux bornes de $R$.
3. **Double alternance** (pont de Graetz) : mêmes questions. Pourquoi perd-on $2V_0$ ?

## Question 3 — Filtrage (préparation)

On ajoute $C = 470\ \mu$F en parallèle sur $R$, en double alternance.

1. Estimer l'ondulation crête à crête $\Delta V$ et la tension moyenne de sortie.
2. Calculer le taux d'ondulation $\tau = \dfrac{\Delta V}{V_\text{moy}}$.
3. Quelle capacité faudrait-il pour $\Delta V \le 0{,}1$ V ? Quelle contrepartie pour les diodes ?

# Corrigé

## Question 1

**1.** Une alimentation continue réglable, une résistance $R_p$ (par exemple $100\ \Omega$) et la diode sont en série. On place un voltmètre aux bornes de la diode et un ampèremètre en série. $R_p$ **limite le courant** : au-delà du seuil, la diode a une résistance très faible, et le courant serait limité seulement par l'alimentation. La diode serait détruite.

**2.** On alimente l'ensemble $R_p$ + diode par une tension **alternative**. La voie X reçoit $u_D$ et la voie Y reçoit $u_{R_p}$, qui est proportionnelle à $I_D$. Comme la masse est commune, on place la masse entre la diode et $R_p$ et l'on **inverse** la voie Y.

## Question 2

**1.** $V_m = 12\sqrt2 \approx 17{,}0$ V.

**2.** En simple alternance, la diode conduit pendant les alternances positives seulement. L'amplitude vaut $V_m - V_0 \approx 16{,}3$ V et la valeur moyenne
$$V_\text{moy} \approx \frac{V_m - V_0}{\pi} \approx 5{,}2\ \text{V}.$$

**3.** Dans le pont de Graetz, le courant traverse **deux diodes** à chaque alternance, d'où une perte de $2V_0$. L'amplitude vaut $V_m - 2V_0 \approx 15{,}6$ V et la valeur moyenne
$$V_\text{moy} \approx \frac{2(V_m - 2V_0)}{\pi} \approx 9{,}9\ \text{V}.$$
La fréquence de la tension redressée est **100 Hz**.

## Question 3

**1.** On a $I \approx \dfrac{15{,}6}{1\,000} = 15{,}6$ mA et $f' = 100$ Hz :
$$\Delta V \approx \frac{I}{C f'} = \frac{15{,}6 \times 10^{-3}}{470 \times 10^{-6} \times 100} \approx \boxed{0{,}33\ \text{V}}, \qquad V_\text{moy} \approx 15{,}6 - \frac{0{,}33}{2} \approx 15{,}4\ \text{V}.$$

**2.** $\tau \approx \dfrac{0{,}33}{15{,}4} \approx \boxed{2{,}2\ \%}$. Certains fascicules utilisent $\frac{\Delta V}{2V_\text{moy}}$, qui donne 1,1 % : indique toujours ta définition dans le compte rendu.

**3.** $C \ge \dfrac{I}{f'\,\Delta V} = \dfrac{15{,}6 \times 10^{-3}}{100 \times 0{,}1} \approx 1\,560\ \mu$F, soit une valeur normalisée de **2 200 µF**. **Contrepartie :** les diodes ne conduisent que pendant un temps très court près de chaque crête. Elles doivent fournir toute la charge perdue en un temps bref, d'où des **pics de courant** élevés, surtout à la mise sous tension, quand $C$ est déchargé.
