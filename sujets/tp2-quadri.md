---
ue: STI 2053
matiere: TP Laboratoire de physique 2
ecole: ENSPY · Université de Yaoundé I
filiere: MSP · Niveau 2
type: tp
num: 4
titre: Quadripôles passifs
annee: 2025-2026
citation: Si j'ai vu plus loin, c'est en me tenant sur les épaules de géants.
auteur: Isaac Newton, lettre à Robert Hooke (5 février 1676)
---

# Sujet

**But du TP :** mesurer les paramètres impédance d'un quadripôle $RC$, son impédance d'entrée en charge et son gain en tension, puis comparer à la théorie.

**Matériel type :** GBF, oscilloscope bicourbe, résistance de mesure $R_s = 100\ \Omega$, boîtes de résistances et de capacités, multimètre.

## Rappels

- Paramètres impédance (courants entrants) : $V_1 = Z_{11}I_1 + Z_{12}I_2$ et $V_2 = Z_{21}I_1 + Z_{22}I_2$.
- $Z_{11} = \left.\dfrac{V_1}{I_1}\right|_{I_2 = 0}$ et $Z_{21} = \left.\dfrac{V_2}{I_1}\right|_{I_2 = 0}$ (sortie ouverte) ; $Z_{22}$ et $Z_{12}$ s'obtiennent en alimentant par la sortie, avec l'entrée ouverte.
- **Mesure d'un courant à l'oscilloscope :** on place une petite résistance $R_s$ en série et l'on mesure la tension à ses bornes : $I = \dfrac{U_{R_s}}{R_s}$.

## Question 1 — Le quadripôle étudié (préparation)

Le quadripôle est formé d'une résistance $R = 1\ \text{k}\Omega$ en série (entrée vers sortie) et d'un condensateur $C = 100$ nF entre la sortie et la masse.

1. Établir la matrice impédance en fonction de $R$, $C$ et $\omega$. Le quadripôle est-il réciproque ? symétrique ?
2. Calculer les modules des quatre paramètres à $f = 1$ kHz.
3. On charge la sortie par $R_L = 1\ \text{k}\Omega$. Établir puis calculer à 1 kHz l'impédance d'entrée et le gain $A_v = \dfrac{V_2}{V_1}$.

## Question 2 — Protocole (préparation)

1. Où placer $R_s$ et la masse de l'oscilloscope pour mesurer en même temps $V_1$ et $I_1$ ? Pourquoi $R_s$ doit-elle être petite ?
2. Comment mesurer l'argument de $Z_{11}$ ?

## Question 3 — Exploitation

Comment vérifier expérimentalement la réciprocité $Z_{12} = Z_{21}$ ?

# Corrigé

## Question 1

**1.** On pose $Z_C = \dfrac{1}{jC\omega}$. Avec la sortie ouverte, $I_1$ traverse $R$ puis $C$ : $Z_{11} = R + Z_C$ et $V_2 = Z_C I_1$, donc $Z_{21} = Z_C$. Avec l'entrée ouverte, le courant $I_2$ entrant par la sortie traverse seulement $C$ (aucun courant dans $R$) : $Z_{22} = Z_C$ et $V_1 = V_2$, donc $Z_{12} = Z_C$.
$$[Z] = \begin{pmatrix} R + \frac{1}{jC\omega} & \frac{1}{jC\omega} \\ \frac{1}{jC\omega} & \frac{1}{jC\omega} \end{pmatrix}.$$
Il est **réciproque** ($Z_{12} = Z_{21}$), mais **pas symétrique** ($Z_{11} \neq Z_{22}$).

**2.** À 1 kHz, $|Z_C| = \dfrac{1}{10^{-7} \times 2\pi \times 10^3} \approx 1\,592\ \Omega$. Donc $|Z_{12}| = |Z_{21}| = |Z_{22}| \approx 1\,592\ \Omega$ et
$$|Z_{11}| = \sqrt{1\,000^2 + 1\,592^2} \approx 1\,880\ \Omega.$$

**3.** La sortie chargée vaut $Z_p = R_L \parallel Z_C = \dfrac{R_L}{1 + jR_LC\omega}$. Avec $R_LC\omega = 0{,}628$ :
$$Z_p = \frac{1\,000}{1 + 0{,}628j} \approx 717 - 450j\ \ (\Omega), \qquad Z_e = R + Z_p \approx 1\,717 - 450j, \quad |Z_e| \approx 1\,775\ \Omega.$$
$$A_v = \frac{Z_p}{R + Z_p} = \frac{717 - 450j}{1\,717 - 450j}, \qquad |A_v| \approx \frac{846}{1\,775} \approx 0{,}48.$$
On peut vérifier avec la formule générale $A_v = \dfrac{Z_{21}R_L}{Z_{11}(Z_{22} + R_L) - Z_{12}Z_{21}}$.

## Question 2

**1.** On place $R_s$ **côté masse** (entre la borne basse du quadripôle et la masse du GBF) et la masse de l'oscilloscope au point commun. La voie 1 mesure $V_1 + U_{R_s} \approx V_1$ (ou exactement, par différence) et la voie 2 mesure $U_{R_s} = R_s I_1$. Il faut $R_s \ll |Z_{11}|$ pour ne pas perturber le circuit ; avec $100\ \Omega$ pour $1\,880\ \Omega$, l'erreur reste de l'ordre de 5 %, à corriger si besoin.

**2.** $\arg Z_{11}$ est le déphasage de $V_1$ par rapport à $I_1$, donc par rapport à $U_{R_s}$. On le mesure par le décalage temporel : $\varphi = 360° \times \dfrac{\Delta t}{T}$. Ici, on attend $V_1$ en retard sur $I_1$ : $\arg Z_{11} = -\arctan\dfrac{1\,592}{1\,000} \approx -58°$.

## Question 3

On mesure $Z_{21}$ en alimentant l'entrée, sortie ouverte, puis $Z_{12}$ en alimentant la sortie, entrée ouverte. On compare **modules et arguments** aux incertitudes de mesure près. Une méthode plus directe : avec le même GBF, le courant injecté d'un côté et la tension mesurée de l'autre doivent donner le même rapport dans les deux sens.
