---
lang: en
ue: STI 2053
matiere: Physics lab 2
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: tp
num: 5
titre: Using semi-log and log-log graph paper
annee: 2025-2026
citation: This grand book, the universe, is written in the language of mathematics.
auteur: Galileo Galilei, The Assayer (1623)
---

# Sujet

**Aim:** know how to choose the right type of graph paper (or scale) to turn an exponential law or a power law into a straight line, and then extract the parameters. This skill is used in every lab: Bode plots, charging and discharging a capacitor, chemical kinetics, radioactivity.

## Reminders

- **Semi-log paper:** the horizontal axis is linear, the vertical axis is logarithmic (or the reverse). A law $y = A\,e^{kx}$ gives $\ln y = \ln A + kx$: a **straight line**.
- **Log-log paper:** both axes are logarithmic. A power law $y = K x^n$ gives $\log y = \log K + n\log x$: a **straight line of slope $n$**.
- **One decade** is a factor of 10. On a logarithmic axis, 0 never appears, and the graduations are not evenly spaced: between 1 and 10, graduation 2 is at 30% of the decade, 3 at 48%, 5 at 70%.

## Question 1 — Discharging a capacitor

A capacitor charged to $E = 10$ V discharges through a resistor. The readings are:

| $t$ (s) | 0 | 0.5 | 1 | 1.5 | 2 | 3 |
|---|---|---|---|---|---|---|
| $u$ (V) | 10 | 6.07 | 3.68 | 2.23 | 1.35 | 0.50 |

1. Which law do you expect? Which paper should you choose? How many decades are needed on the logarithmic axis?
2. Find the time constant $\tau$ from the straight line.
3. Give a quick graphical method to read $\tau$ on semi-log paper.

## Question 2 — Bode plot

1. Why is a Bode plot drawn on semi-log paper? What goes on each axis?
2. How many decades are needed for a filter with a 1.6 kHz cut-off studied from 20 Hz to 200 kHz?

## Question 3 — Power law

The period $T$ of a simple pendulum is measured for several lengths $\ell$, and a straight line of slope $0.50$ is obtained on log-log paper. What can you conclude?

# Corrigé

## Question 1

**1.** We expect an exponential discharge $u = E\,e^{-t/\tau}$, so $\ln u = \ln E - \dfrac{t}{\tau}$. Choose **semi-log paper**, with $t$ on the linear horizontal axis and $u$ on the logarithmic vertical axis. The values range from 0.5 to 10 V: **two decades** are needed (0.1 to 1 and 1 to 10).

**2.** The points are aligned. Using the end points:
$$\frac1\tau = \frac{\ln(10 / 0.50)}{3 - 0} = \frac{\ln 20}{3} \approx 0.999\ \text{s}^{-1} \quad\Longrightarrow\quad \boxed{\tau \approx 1.00\ \text{s}}.$$
The precision improves by drawing the **best-fit line** through all points, or by a linear regression of $\ln u$ against $t$.

**3.** $\tau$ can be read in two ways:
- it is the time for $u$ to be divided by $e \approx 2.718$: from 10 V to 3.68 V, we read $t = 1$ s;
- the time for one **decade** (division by 10) is $\tau\ln 10 \approx 2.30\,\tau$. Read the time at which the line goes from 10 V to 1 V, then divide by 2.30.

## Question 2

**1.** The frequency varies over several orders of magnitude, and the gain asymptotes are straight lines as functions of $\log f$. So $f$ goes on a **logarithmic** horizontal axis, and the gain in dB (already logarithmic) or the phase in degrees on a **linear** vertical axis.

**2.** From 20 Hz to 200 kHz there is a factor of $10^4$: **4 decades** are needed (10 Hz to 100 kHz, plus the start of a fifth). So choose 5-decade paper. Good practice is to centre the cut-off frequency.

## Question 3

A straight line on log-log paper means a power law $T = K\,\ell^{\,n}$, with slope $n = 0.50$: $T \propto \sqrt\ell$. This agrees with $T = 2\pi\sqrt{\dfrac{\ell}{g}}$. The intercept $\log K$, with $K = \dfrac{2\pi}{\sqrt g}$, then gives an estimate of $g$.
