---
lang: en
ue: STI 2053
matiere: Physics lab 2
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: tp
num: 4
titre: Passive two-port networks
annee: 2025-2026
citation: If I have seen further it is by standing on the shoulders of giants.
auteur: Isaac Newton, letter to Robert Hooke (5 February 1676)
---

# Sujet

**Aim of the lab:** measure the impedance parameters of an $RC$ two-port, its loaded input impedance and its voltage gain, then compare with theory.

**Typical equipment:** function generator, dual-channel oscilloscope, sensing resistor $R_s = 100\ \Omega$, resistance and capacitance boxes, multimeter.

## Reminders

- Impedance parameters (currents entering): $V_1 = Z_{11}I_1 + Z_{12}I_2$ and $V_2 = Z_{21}I_1 + Z_{22}I_2$.
- $Z_{11} = \left.\dfrac{V_1}{I_1}\right|_{I_2 = 0}$ and $Z_{21} = \left.\dfrac{V_2}{I_1}\right|_{I_2 = 0}$ (output open); $Z_{22}$ and $Z_{12}$ are obtained by driving the output, with the input open.
- **Measuring a current with the oscilloscope:** put a small resistor $R_s$ in series and measure the voltage across it: $I = \dfrac{U_{R_s}}{R_s}$.

## Question 1 — The two-port studied (preparation)

The two-port consists of a resistor $R = 1\ \text{k}\Omega$ in series (input to output) and a capacitor $C = 100$ nF between the output and ground.

1. Derive the impedance matrix in terms of $R$, $C$ and $\omega$. Is the two-port reciprocal? symmetric?
2. Compute the magnitudes of the four parameters at $f = 1$ kHz.
3. The output is loaded by $R_L = 1\ \text{k}\Omega$. Derive, then compute at 1 kHz, the input impedance and the gain $A_v = \dfrac{V_2}{V_1}$.

## Question 2 — Procedure (preparation)

1. Where should $R_s$ and the oscilloscope ground be placed to measure $V_1$ and $I_1$ at the same time? Why must $R_s$ be small?
2. How do you measure the argument of $Z_{11}$?

## Question 3 — Analysis

How can reciprocity $Z_{12} = Z_{21}$ be checked experimentally?

# Corrigé

## Question 1

**1.** Let $Z_C = \dfrac{1}{jC\omega}$. With the output open, $I_1$ flows through $R$ then $C$: $Z_{11} = R + Z_C$ and $V_2 = Z_C I_1$, so $Z_{21} = Z_C$. With the input open, the current $I_2$ entering the output flows only through $C$ (no current in $R$): $Z_{22} = Z_C$ and $V_1 = V_2$, so $Z_{12} = Z_C$.
$$[Z] = \begin{pmatrix} R + \frac{1}{jC\omega} & \frac{1}{jC\omega} \\ \frac{1}{jC\omega} & \frac{1}{jC\omega} \end{pmatrix}.$$
It is **reciprocal** ($Z_{12} = Z_{21}$) but **not symmetric** ($Z_{11} \neq Z_{22}$).

**2.** At 1 kHz, $|Z_C| = \dfrac{1}{10^{-7} \times 2\pi \times 10^3} \approx 1{,}592\ \Omega$. So $|Z_{12}| = |Z_{21}| = |Z_{22}| \approx 1{,}592\ \Omega$ and
$$|Z_{11}| = \sqrt{1\,000^2 + 1\,592^2} \approx 1\,880\ \Omega.$$

**3.** The loaded output is $Z_p = R_L \parallel Z_C = \dfrac{R_L}{1 + jR_LC\omega}$. With $R_LC\omega = 0.628$:
$$Z_p = \frac{1\,000}{1 + 0.628j} \approx 717 - 450j\ \ (\Omega), \qquad Z_e = R + Z_p \approx 1\,717 - 450j, \quad |Z_e| \approx 1\,775\ \Omega.$$
$$A_v = \frac{Z_p}{R + Z_p} = \frac{717 - 450j}{1\,717 - 450j}, \qquad |A_v| \approx \frac{846}{1\,775} \approx 0.48.$$
This can be checked with the general formula $A_v = \dfrac{Z_{21}R_L}{Z_{11}(Z_{22} + R_L) - Z_{12}Z_{21}}$.

## Question 2

**1.** Place $R_s$ **on the ground side** (between the lower terminal of the two-port and the generator ground) and the oscilloscope ground at the common point. Channel 1 measures $V_1 + U_{R_s} \approx V_1$ (or exactly, by difference) and channel 2 measures $U_{R_s} = R_s I_1$. We need $R_s \ll |Z_{11}|$ so as not to disturb the circuit; with $100\ \Omega$ against $1{,}880\ \Omega$, the error is about 5%, to be corrected if needed.

**2.** $\arg Z_{11}$ is the phase shift of $V_1$ relative to $I_1$, so relative to $U_{R_s}$. It is measured from the time shift: $\varphi = 360° \times \dfrac{\Delta t}{T}$. Here, $V_1$ is expected to lag $I_1$: $\arg Z_{11} = -\arctan\dfrac{1{,}592}{1{,}000} \approx -58°$.

## Question 3

Measure $Z_{21}$ by driving the input with the output open, then $Z_{12}$ by driving the output with the input open. Compare **magnitudes and arguments** within the measurement uncertainties. A more direct method: with the same generator, the current injected on one side and the voltage measured on the other must give the same ratio in both directions.
