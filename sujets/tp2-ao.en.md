---
lang: en
ue: STI 2053
matiere: Physics lab 2
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: tp
num: 2
titre: Operational amplifier
annee: 2025-2026
citation: It doesn't matter how beautiful your theory is, it doesn't matter how smart you are. If it doesn't agree with experiment, it's wrong.
auteur: Richard Feynman, The Character of Physical Law (1965)
---

# Sujet

**Aim of the lab:** build and characterise inverting, non-inverting, integrator and differentiator circuits; observe the limits of a real op-amp (saturation, slew rate).

**Typical equipment:** op-amp (TL081 or µA741) on a breadboard, $\pm 15$ V dual supply, function generator, oscilloscope, resistors and capacitors.

**Wiring safety:** wire with the **supply off**; connect $+15$ V, $-15$ V and ground **before** applying an input signal.

## Reminders

- Ideal op-amp in the linear region: $v_+ = v_-$ and $i_+ = i_- = 0$.
- Saturation voltage: $V_\text{sat} \approx 13.5$ V with $\pm 15$ V, depending on the model.
- **Slew rate** $SR$: the output cannot change faster than $SR$. Typical values: $0.5\ \text{V}/\mu\text{s}$ for the 741, $13\ \text{V}/\mu\text{s}$ for the TL081.

## Question 1 — Amplifiers (preparation)

Take $R_1 = 10\ \text{k}\Omega$ and $R_2 = 100\ \text{k}\Omega$.

1. Give the gain of the inverting and of the non-inverting amplifier.
2. Inverting amplifier, 1 kHz sine input: what is the output amplitude for an input amplitude of 1 V? of 2 V? Describe what you will see on the screen in the second case.
3. Keep an input amplitude of 1 V (output 10 V) and increase the frequency. With a 741, above which frequency does the output become distorted (triangular)? And with a TL081?

## Question 2 — Integrator and differentiator (preparation)

1. **Integrator** ($R = 10\ \text{k}\Omega$ at the input, $C = 10$ nF in the feedback path): a $\pm 1$ V square wave at 1 kHz is applied. Predict the shape and peak-to-peak amplitude of the output.
2. Why must a resistor $R_p$ (for example $1\ \text{M}\Omega$) be added in parallel with $C$?
3. **Differentiator** ($C = 10$ nF at the input, $R = 10\ \text{k}\Omega$ in the feedback path): a 2 V peak-to-peak triangle wave at 1 kHz is applied. Predict the output.

## Question 3 — Analysis

1. How do you measure the gain of a circuit in dB and check its sign (inversion)?
2. How do you show and measure the slew rate?

# Corrigé

## Question 1

**1.** Inverting: $A = -\dfrac{R_2}{R_1} = -10$. Non-inverting: $A = 1 + \dfrac{R_2}{R_1} = 11$.

**2.** For 1 V, the output is **10 V** in amplitude, in antiphase with the input. For 2 V, we expect 20 V, which exceeds $V_\text{sat} \approx 13.5$ V: the output is **clipped**. You see a sine wave “cut off” at top and bottom, with flat parts at about $\pm 13.5$ V.

**3.** The maximum slope of $V_m\sin(\omega t)$ is $V_m\omega$. The output follows as long as $V_m \cdot 2\pi f \le SR$, hence
$$f_\text{max} = \frac{SR}{2\pi V_m}.$$
- 741: $f_\text{max} = \dfrac{0.5 \times 10^6}{2\pi \times 10} \approx \boxed{8\ \text{kHz}}$.
- TL081: $f_\text{max} \approx \dfrac{13 \times 10^6}{2\pi \times 10} \approx \boxed{200\ \text{kHz}}$. In practice, the gain–bandwidth product (about 3 MHz) limits first: with a gain of 10, the bandwidth is about 300 kHz.

## Question 2

**1.** $v_s = -\dfrac{1}{RC}\displaystyle\int v_e\,\mathrm{d}t$, with $RC = 10^{-4}$ s. Over each half-period (0.5 ms), $v_e = \pm 1$ V is constant: the output varies linearly, with a slope of $\mp 10^4$ V/s. The result is a **triangle wave** of $10^4 \times 0.5 \times 10^{-3} = 5$ V **peak to peak**.

**2.** Without $R_p$, the DC gain is infinite: the smallest offset (op-amp offset, DC component of the generator) is integrated and the output **drifts until it saturates**. $R_p$ limits the DC gain to $-\dfrac{R_p}{R} = -100$. The circuit integrates correctly for $f \gg \dfrac{1}{2\pi R_p C} \approx 16$ Hz, which is the case at 1 kHz.

**3.** $v_s = -RC\,\dfrac{\mathrm{d}v_e}{\mathrm{d}t}$. The 2 V peak-to-peak triangle rises by 2 V in 0.5 ms, a slope of $\pm 4{,}000$ V/s. The output is a **square wave** of $\pm RC \times 4{,}000 = \pm 0.4$ V. In practice, spurious oscillations appear at the slope changes: they are damped with a small resistor in series with $C$.

## Question 3

**1.** Measure the peak-to-peak amplitudes of both channels with suitable ranges, then $G_\text{dB} = 20\log\dfrac{V_s}{V_e}$. Inversion shows when the channels are overlaid (antiphase) or in XY mode: you get a segment with a negative slope.

**2.** Apply a large enough **square wave** to the follower or the inverting amplifier: the output shows sloped edges instead of vertical ones. The slope of these edges, $\dfrac{\Delta V}{\Delta t}$ measured on the oscilloscope, gives $SR$.
