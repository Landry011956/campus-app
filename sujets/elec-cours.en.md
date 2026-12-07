---
lang: en
ue: STI 2033
matiere: Circuit theory
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: cours
titre: Key points of the semester
annee: 2025-2026
citation: Nothing is too wonderful to be true, if it be consistent with the laws of nature.
auteur: Michael Faraday, laboratory diary (19 March 1849)
---

# Sujet

**How to use this summary:** it gathers the laws, formulas and methods you need to know. Then practise with tutorial sheet no. 1.

## 1. General laws (quasi-static approximation)

- **Kirchhoff's current law:** $\sum i_\text{in} = \sum i_\text{out}$. **Voltage law:** $\sum \pm u_k = 0$ around a loop.
- **Components:** $u = Ri$; $u = L\dfrac{\mathrm{d}i}{\mathrm{d}t}$; $i = C\dfrac{\mathrm{d}u}{\mathrm{d}t}$ (receiver convention). The current in an inductor and the voltage across a capacitor are **continuous**.
- **Combinations:** in series, impedances add; in parallel, admittances add.
- **Voltage divider:** $u_k = \dfrac{Z_k}{\sum Z}\,u$. **Current divider:** $i_k = \dfrac{Y_k}{\sum Y}\,i$.
- **Thévenin–Norton:** a linear network seen from two terminals is equivalent to $(E_{th}, Z_{th})$, or to $(I_N, Z_{th})$ with $E_{th} = Z_{th}I_N$. $Z_{th}$ is computed with the independent sources switched off.
- **Millman:** $V = \dfrac{\sum V_k / Z_k}{\sum 1 / Z_k}$. **Superposition** for several independent sources.

## 2. Sinusoidal steady state

- $u(t) = U\sqrt2\cos(\omega t + \varphi)$ is represented by $\underline U = U e^{j\varphi}$ (complex RMS amplitude).
- **Impedances:** $Z_R = R$, $Z_L = jL\omega$, $Z_C = \dfrac{1}{jC\omega}$. An inductor behaves like a wire at low frequency and like an open switch at high frequency; a capacitor does the opposite.
- **Powers:**
  - active: $P = UI\cos\varphi$ (W), consumed only by $R$;
  - reactive: $Q = UI\sin\varphi$ (var);
  - apparent: $S = UI$ (VA), with $S^2 = P^2 + Q^2$;
  - **power factor** $\cos\varphi$.
- **Boucherot's theorem:** active and reactive powers add up, but apparent powers do not.
- **Power factor correction:** a capacitor in parallel supplies $Q_C = C\omega U^2$, hence $C = \dfrac{P(\tan\varphi - \tan\varphi')}{U^2\omega}$.

## 3. Series RLC resonance

- $\omega_0 = \dfrac{1}{\sqrt{LC}}$ and $Q = \dfrac{L\omega_0}{R} = \dfrac{1}{RC\omega_0} = \dfrac1R\sqrt{\dfrac LC}$.
- **Current resonance** exactly at $\omega_0$: $Z = R$, $I_\text{max} = \frac UR$. Bandwidth at $-3$ dB: $\Delta\omega = \dfrac{\omega_0}{Q}$.
- **Overvoltage:** $U_C(\omega_0) = U_L(\omega_0) = Q\,U$.
- **Voltage resonance** across $C$: it only exists if $Q > \frac{1}{\sqrt 2}$, and occurs slightly below $\omega_0$.

## 4. Filters and Bode plots

- **Transfer function** $\underline H(j\omega) = \frac{\underline U_s}{\underline U_e}$; gain $G_\text{dB} = 20\log|\underline H|$; phase $\varphi = \arg \underline H$. They are plotted against $\log\omega$.
- **Canonical forms**, with $x = \frac{\omega}{\omega_0}$:

| Filter | $\underline H$ | Asymptotes |
|---|---|---|
| First-order low-pass | $\dfrac{H_0}{1 + jx}$ | 0, then $-20$ dB/dec |
| First-order high-pass | $\dfrac{H_0\,jx}{1 + jx}$ | $+20$ dB/dec, then 0 |
| Second-order low-pass | $\dfrac{H_0}{1 - x^2 + j\frac xQ}$ | 0, then $-40$ dB/dec |
| Second-order band-pass | $\dfrac{H_0}{1 + jQ\left(x - \frac1x\right)}$ | $+20$, then $-20$ dB/dec |

- **Cut-off at $-3$ dB:** $|\underline H| = \dfrac{H_\text{max}}{\sqrt2}$. For first order, $\varphi = \mp 45°$ at cut-off.
- **How a filter acts:** each harmonic of a periodic signal is multiplied by $|\underline H(\omega_k)|$ and phase-shifted by $\varphi(\omega_k)$.
- A low-pass filter acts as an **integrator** well above its cut-off; a high-pass filter acts as a **differentiator** well below.
- **Beware of the load:** a transfer function computed with no load changes as soon as a load is connected. A voltage follower can isolate the stages.

## 5. Two-port networks

- **Impedance parameters:** $V_1 = Z_{11}I_1 + Z_{12}I_2$ and $V_2 = Z_{21}I_1 + Z_{22}I_2$, with currents entering. $Z_{11}$ and $Z_{21}$ are measured with the output open ($I_2 = 0$).
- **Other parameter sets:** admittance $[Y] = [Z]^{-1}$; hybrid $[h]$ (transistors); transmission $[T]$ (chain), convenient for **cascades**, since the matrices multiply.
- **Reciprocity:** $Z_{12} = Z_{21}$ for a passive network of $R$, $L$, $C$. **Symmetry:** $Z_{11} = Z_{22}$.
- **Useful quantities** with a load $Z_L$:
$$Z_e = Z_{11} - \frac{Z_{12}Z_{21}}{Z_{22} + Z_L}, \qquad A_v = \frac{Z_{21}Z_L}{Z_{11}(Z_{22} + Z_L) - Z_{12}Z_{21}}.$$

## 6. Operational amplifier

- **Ideal op-amp:** $i_+ = i_- = 0$; in the **linear** region, which requires negative feedback to the $-$ input, $v_+ = v_-$. In **saturation**, $v_s = \pm V_\text{sat}$ depending on the sign of $v_+ - v_-$.
- **Basic circuits:**

| Circuit | Relation |
|---|---|
| Voltage follower | $v_s = v_e$ |
| Inverting amplifier | $v_s = -\dfrac{R_2}{R_1}v_e$ |
| Non-inverting amplifier | $v_s = \left(1 + \dfrac{R_2}{R_1}\right)v_e$ |
| Inverting summer | $v_s = -R'\sum \dfrac{v_k}{R_k}$ |
| Integrator | $v_s = -\dfrac{1}{RC}\int v_e\,\mathrm{d}t$ |
| Differentiator | $v_s = -RC\,\dfrac{\mathrm{d}v_e}{\mathrm{d}t}$ |
| Comparator (no feedback) | $v_s = \pm V_\text{sat}$ |

- **Method:** write Kirchhoff's current law (or Millman) at $v_-$ and $v_+$, then set $v_+ = v_-$.
- **Real limitations:** saturation ($\approx$ supply voltage), slew rate, gain–bandwidth product and offset voltage.

## 7. Common mistakes

- Mixing RMS values and amplitudes: $U_\text{max} = U\sqrt2$ for a sinusoid.
- Forgetting that $\cos\varphi$ refers to the phase of $u$ **relative to $i$** (positive for an inductive circuit).
- Writing $v_+ = v_-$ for a circuit without negative feedback.
- Using a no-load transfer function when the output is loaded.
