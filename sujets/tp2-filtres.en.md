---
lang: en
ue: STI 2053
matiere: Physics lab 2
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: tp
num: 1
titre: First- and second-order passive filters
annee: 2025-2026
citation: In the fields of observation, chance favours only the prepared mind.
auteur: Louis Pasteur, address at the Faculty of Science of Lille (7 December 1854)
---

# Sujet

**Aim of the lab:** plot experimentally the Bode diagram of an $RC$ low-pass filter and an $RLC$ band-pass filter, and measure a cut-off frequency, a quality factor and a phase shift with the oscilloscope.

**Typical equipment:** low-frequency function generator, dual-channel oscilloscope, resistance and capacitance boxes, an inductor of inductance $L$ and internal resistance $r$, leads.

**Before the session:** answer the preparation questions below. The solutions let you check your answers.

## Reminders

- Gain in decibels: $G_\text{dB} = 20\log\dfrac{U_{s}}{U_{e}}$ (peak or RMS values, but the same for both channels).
- Phase shift on the oscilloscope: if $u_s$ lags $u_e$ by $\Delta t$, then $\varphi = -360° \times \dfrac{\Delta t}{T}$.
- Measure at constant $U_e$ and choose frequencies **evenly spaced on a logarithmic scale**: for example 1; 2; 5; 10; 20; 50… (in Hz, kHz).

## Question 1 — RC low-pass filter (preparation)

Take $R = 10\ \text{k}\Omega$ and $C = 10$ nF, with the output across $C$.

1. Recall $\underline H$ and compute the cut-off frequency $f_c$.
2. What gain (in dB) and phase shift do you expect at $f_c$, at $f_c/10$ and at $10 f_c$?
3. At $f_c$, what time shift $\Delta t$ should you read between the two channels?
4. Why does the oscilloscope (input impedance $1\ \text{M}\Omega$) barely disturb the measurement?

## Question 2 — RLC band-pass filter (preparation)

Take $R = 100\ \Omega$, $L = 10$ mH, $C = 100$ nF, with the output across $R$.

1. Compute $f_0$, the quality factor $Q$ and the bandwidth $\Delta f$, neglecting $r$.
2. The inductor actually has a resistance $r = 20\ \Omega$. How are $Q$ and the maximum gain changed?
3. Suggest a quick method to locate $f_0$ on the oscilloscope without plotting the whole curve.

## Question 3 — Analysis

1. How do you measure $f_c$ accurately on the experimental curve?
2. How do you check the slope of the high-frequency asymptote?
3. Give two sources of discrepancy between theory and experiment.

# Corrigé

## Question 1

**1.** $\underline H = \dfrac{1}{1 + jRC\omega}$ and
$$f_c = \frac{1}{2\pi RC} = \frac{1}{2\pi \times 10^4 \times 10^{-8}} \approx 1\,592\ \text{Hz}.$$

**2.**

| Frequency | $\lvert \underline H \rvert$ | $G$ (dB) | $\varphi$ |
|---|---|---|---|
| $f_c/10$ | $\approx 0.995$ | $\approx -0.04$ | $\approx -5.7°$ |
| $f_c$ | $0.707$ | $-3$ | $-45°$ |
| $10 f_c$ | $\approx 0.0995$ | $\approx -20$ | $\approx -84.3°$ |

**3.** $\varphi = -45°$, that is one eighth of a period: $\Delta t = \dfrac{T}{8} = \dfrac{1}{8 f_c} \approx 79\ \mu\text{s}$, with the output **lagging** the input.

**4.** The oscilloscope is a $1\ \text{M}\Omega$ load in parallel with $C$. It is very large compared with $R = 10\ \text{k}\Omega$ and with $|Z_C|$ in the useful range: the current it draws is negligible. *Note:* the coaxial cable adds about 100 pF, which is still negligible compared with 10 nF.

## Question 2

**1.** $\omega_0 = \dfrac{1}{\sqrt{LC}} = \dfrac{1}{\sqrt{10^{-2} \times 10^{-7}}} \approx 31{,}600\ \text{rad/s}$, so $f_0 \approx 5{,}030$ Hz. Then
$$Q = \frac1R\sqrt{\frac LC} = \frac{316}{100} \approx 3.2, \qquad \Delta f = \frac{f_0}{Q} \approx 1\,590\ \text{Hz}.$$

**2.** The total resistance of the circuit becomes $R + r = 120\ \Omega$. So $Q = \dfrac{L\omega_0}{R + r} \approx 2.6$: the filter is **less selective**. At resonance, the output is taken across $R$ alone: $H_\text{max} = \dfrac{R}{R + r} \approx 0.83$, that is about $-1.6$ dB instead of 0 dB.

**3.** At resonance, $u_R$ is **in phase** with $u_e$. Adjust the frequency until the two traces are in phase. In **XY mode**, the ellipse then collapses into a **straight line segment**: this is very precise.

## Question 3

**1.** Find the maximum gain $G_\text{max}$ (the plateau), then the frequency where $G = G_\text{max} - 3$ dB. You can also look directly for the frequency where $\varphi = -45°$, which is often more precise.

**2.** On the logarithmic plot, measure the gain at two frequencies one decade apart, well above $f_c$: the difference should be close to $-20$ dB (first order) or $-40$ dB (second order).

**3.** Possible sources:
- component tolerances (often 5 to 10%);
- the output resistance of the function generator (about $50\ \Omega$), in series with the filter;
- the internal resistance of the inductor;
- reading errors on the oscilloscope (badly chosen ranges, traces too small).
