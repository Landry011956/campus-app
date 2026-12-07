---
lang: en
ue: STI 2053
matiere: Physics lab 2
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: tp
num: 3
titre: Diode, rectification and smoothing
annee: 2025-2026
citation: When the fact we meet contradicts a prevailing theory, we must accept the fact and abandon the theory.
auteur: Claude Bernard, Introduction to the Study of Experimental Medicine (1865)
---

# Sujet

**Aim of the lab:** measure the characteristic of a diode, build half-wave then full-wave (Graetz bridge) rectifiers, smooth with a capacitor and measure the ripple factor.

**Typical equipment:** 230 V / 12 V transformer, 1N4007 diodes, diode bridge, electrolytic capacitors, load resistors, oscilloscope, multimeters.

**Safety:** never touch the transformer primary (230 V). Respect the **polarity** of electrolytic capacitors. Beware: the two oscilloscope channels share a **common ground**. With a Graetz bridge, you cannot observe the input and the output at the same time without short-circuiting a diode.

## Reminders

- Silicon diode: it conducts for $u_D \gtrsim 0.6$ to $0.7$ V (threshold $V_0$) and blocks in reverse.
- Mean value of a rectified sine of amplitude $V_m$: $\dfrac{V_m}{\pi}$ for half-wave and $\dfrac{2V_m}{\pi}$ for full-wave.
- Smoothing by $C$ with a load $R$: between two recharges, $C$ discharges at a nearly constant current $I \approx \dfrac{V_m}{R}$. The peak-to-peak ripple is $\Delta V \approx \dfrac{I}{C f'}$, where $f'$ is the recharge frequency (50 Hz for half-wave, 100 Hz for full-wave).

## Question 1 — Characteristic (preparation)

1. Suggest a circuit to measure $I_D = f(U_D)$ in forward bias, with a protection resistor. Why is it essential?
2. How can you display the characteristic directly on the oscilloscope (XY mode)?

## Question 2 — Rectification (preparation)

The secondary delivers 12 V RMS at 50 Hz; the load is $R = 1\ \text{k}\Omega$. Take $V_0 = 0.7$ V.

1. Compute the amplitude $V_m$ at the secondary.
2. **Half-wave** (one diode): amplitude and mean value of the voltage across $R$.
3. **Full-wave** (Graetz bridge): same questions. Why do we lose $2V_0$?

## Question 3 — Smoothing (preparation)

Add $C = 470\ \mu$F in parallel with $R$, full-wave.

1. Estimate the peak-to-peak ripple $\Delta V$ and the mean output voltage.
2. Compute the ripple factor $\tau = \dfrac{\Delta V}{V_\text{mean}}$.
3. What capacitance would give $\Delta V \le 0.1$ V? What is the drawback for the diodes?

# Corrigé

## Question 1

**1.** A variable DC supply, a resistor $R_p$ (for example $100\ \Omega$) and the diode in series. Put a voltmeter across the diode and an ammeter in series. $R_p$ **limits the current**: above the threshold, the diode has a very low resistance, and the current would be limited only by the supply. The diode would be destroyed.

**2.** Supply $R_p$ + diode with an **AC** voltage. Channel X receives $u_D$ and channel Y receives $u_{R_p}$, which is proportional to $I_D$. Since the ground is common, put the ground between the diode and $R_p$ and **invert** channel Y.

## Question 2

**1.** $V_m = 12\sqrt2 \approx 17.0$ V.

**2.** In half-wave, the diode conducts during positive half-cycles only. The amplitude is $V_m - V_0 \approx 16.3$ V and the mean value
$$V_\text{mean} \approx \frac{V_m - V_0}{\pi} \approx 5.2\ \text{V}.$$

**3.** In the Graetz bridge, the current flows through **two diodes** in each half-cycle, hence a loss of $2V_0$. The amplitude is $V_m - 2V_0 \approx 15.6$ V and the mean value
$$V_\text{mean} \approx \frac{2(V_m - 2V_0)}{\pi} \approx 9.9\ \text{V}.$$
The frequency of the rectified voltage is **100 Hz**.

## Question 3

**1.** We have $I \approx \dfrac{15.6}{1{,}000} = 15.6$ mA and $f' = 100$ Hz:
$$\Delta V \approx \frac{I}{C f'} = \frac{15.6 \times 10^{-3}}{470 \times 10^{-6} \times 100} \approx \boxed{0.33\ \text{V}}, \qquad V_\text{mean} \approx 15.6 - \frac{0.33}{2} \approx 15.4\ \text{V}.$$

**2.** $\tau \approx \dfrac{0.33}{15.4} \approx \boxed{2.2\%}$. Some lab manuals use $\frac{\Delta V}{2V_\text{mean}}$, which gives 1.1%: always state your definition in the report.

**3.** $C \ge \dfrac{I}{f'\,\Delta V} = \dfrac{15.6 \times 10^{-3}}{100 \times 0.1} \approx 1{,}560\ \mu$F, so a standard value of **2,200 µF**. **Drawback:** the diodes conduct only for a very short time near each peak. They must supply all the lost charge in a short time, hence high **current peaks**, especially at switch-on, when $C$ is discharged.
