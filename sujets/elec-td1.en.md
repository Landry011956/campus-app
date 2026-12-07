---
lang: en
ue: STI 2033
matiere: Circuit theory
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: td
num: 1
titre: Sinusoidal steady state, power, filters, two-ports and op-amps
annee: 2025-2026
citation: Nothing is too wonderful to be true, if it be consistent with the laws of nature.
auteur: Michael Faraday, laboratory diary (19 March 1849)
---

# Sujet

**Goals:** use complex impedances, study resonance, correct a power factor, draw a Bode plot, use the parameters of a two-port network and analyse circuits built around an ideal operational amplifier.

## Exercise 1 — Series RLC circuit and resonance

A series $RLC$ circuit ($R = 100\ \Omega$, $L = 0.1$ H, $C = 1\ \mu$F) is supplied by a sinusoidal voltage of RMS value $U = 10$ V and adjustable angular frequency $\omega$.

1. Express the complex impedance $\underline Z$ of the circuit and the RMS current $I(\omega)$.
2. Compute the resonant angular frequency $\omega_0$, the frequency $f_0$ and the quality factor $Q = \dfrac{L\omega_0}{R}$.
3. At resonance, compute $I$ and the RMS voltage $U_C$ across the capacitor. Comment.
4. Compute the $-3$ dB bandwidth, $\Delta\omega$ and $\Delta f$.

## Exercise 2 — Power factor correction

An installation supplied at $U = 230$ V, $f = 50$ Hz, draws an active power $P = 2$ kW with a power factor $\cos\varphi = 0.7$ (inductive).

1. Compute the RMS current $I$ and the reactive power $Q$.
2. We want to raise the power factor to $0.95$ with a capacitor in parallel. Compute its capacitance $C$.
3. Compute the new line current. What is the benefit for the electricity supplier?

## Exercise 3 — RC low-pass filter

Consider the $RC$ filter (output across $C$), with $R = 1\ \text{k}\Omega$ and $C = 100$ nF, with no load.

1. Derive the transfer function $\underline H(j\omega) = \dfrac{\underline U_s}{\underline U_e}$ and write it in canonical form.
2. Compute the cut-off angular frequency and frequency.
3. Draw the asymptotic Bode plot (gain and phase) and mark the actual values at $\omega_c$.
4. We apply $u_e(t) = 2 + 3\cos(2\pi \cdot 100\,t) + \cos(2\pi \cdot 20\,000\,t)$ (in volts). Give $u_s(t)$ in steady state. What does the filter do?

## Exercise 4 — RLC band-pass filter

Take the circuit of exercise 1 again, with the output across $R$.

1. Show that $\underline H = \dfrac{1}{1 + jQ\left(x - \frac1x\right)}$ with $x = \dfrac{\omega}{\omega_0}$.
2. Study the gain: maximum value, asymptotic behaviour (slopes in dB/decade).
3. Derive the bandwidth and check the result of exercise 1.

## Exercise 5 — T network

A T two-port consists of a resistor $Z_1 = 100\ \Omega$ at the input, a shunt resistor $Z_2 = 200\ \Omega$ and a resistor $Z_3 = 100\ \Omega$ at the output.

1. Find its impedance matrix $\begin{pmatrix} Z_{11} & Z_{12} \\ Z_{21} & Z_{22} \end{pmatrix}$ (currents entering both ports).
2. The output is loaded by $R_L = 300\ \Omega$. Compute the input impedance $Z_e$ and the voltage gain $A_v = \dfrac{V_2}{V_1}$.
3. Check these results by a direct calculation (series/parallel resistors, voltage dividers).

## Exercise 6 — Ideal operational amplifier

The op-amp is ideal and works in its linear region, supplied with $\pm 15$ V.

1. **Inverting amplifier:** $R_1 = 10\ \text{k}\Omega$ at the input, $R_2 = 47\ \text{k}\Omega$ in the feedback path. Derive $\dfrac{v_s}{v_e}$ and the input impedance.
2. **Non-inverting amplifier:** same resistors. Derive $\dfrac{v_s}{v_e}$. What is the input impedance?
3. **Inverting summer:** two inputs $v_1$, $v_2$ through resistors $R$, feedback $R'$. Derive $v_s$.
4. **Integrator:** $R = 10\ \text{k}\Omega$ at the input, $C = 100$ nF in the feedback path. A $\pm 1$ V square wave at 500 Hz is applied. Derive the relation between $v_s$ and $v_e$, then describe $v_s(t)$ (shape, slopes, peak-to-peak amplitude). Why is a resistor added in parallel with $C$ in practice?

# Corrigé

## Exercise 1

**1.** $\underline Z = R + j\left(L\omega - \dfrac{1}{C\omega}\right)$ and
$$I(\omega) = \frac{U}{|\underline Z|} = \frac{U}{\sqrt{R^2 + \left(L\omega - \frac{1}{C\omega}\right)^2}}.$$

**2.** $I$ is maximal when the imaginary part vanishes:
$$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0.1 \times 10^{-6}}} \approx 3\,162\ \text{rad/s}, \qquad f_0 = \frac{\omega_0}{2\pi} \approx 503\ \text{Hz},$$
$$Q = \frac{L\omega_0}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{316.2}{100} \approx 3.16.$$

**3.** At resonance, $\underline Z = R$: $I_0 = \dfrac{U}{R} = 0.1$ A. Then
$$U_C = \frac{I_0}{C\omega_0} = \frac{0.1}{10^{-6} \times 3\,162} \approx 31.6\ \text{V} = Q\,U.$$
**Comment:** this is the **overvoltage** at resonance. The capacitor withstands more than three times the supply voltage. This must be taken into account when choosing its rated voltage.

**4.** The cut-off angular frequencies satisfy $I = \frac{I_0}{\sqrt2}$, that is $\left|L\omega - \frac{1}{C\omega}\right| = R$. Their difference is
$$\Delta\omega = \frac{R}{L} = \frac{\omega_0}{Q} = 1\,000\ \text{rad/s}, \qquad \Delta f = \frac{\Delta\omega}{2\pi} \approx 159\ \text{Hz}.$$

## Exercise 2

**1.** $I = \dfrac{P}{U\cos\varphi} = \dfrac{2\,000}{230 \times 0.7} \approx \boxed{12.4\ \text{A}}$. With $\tan\varphi = \dfrac{\sqrt{1 - 0.49}}{0.7} \approx 1.020$:
$$Q = P\tan\varphi \approx \boxed{2\,040\ \text{var}}.$$

**2.** The capacitor does not change $P$; it supplies a reactive power $Q_C = C\omega U^2$. With $\tan\varphi' = \dfrac{\sqrt{1 - 0.95^2}}{0.95} \approx 0.329$:
$$Q_C = P(\tan\varphi - \tan\varphi') \approx 2\,000 \times 0.691 \approx 1\,383\ \text{var},$$
$$C = \frac{Q_C}{U^2\omega} = \frac{1\,383}{230^2 \times 100\pi} \approx \boxed{83\ \mu\text{F}}.$$

**3.** $I' = \dfrac{P}{U\cos\varphi'} = \dfrac{2\,000}{230 \times 0.95} \approx \boxed{9.2\ \text{A}}$. The line current drops by 26% for the same useful power. Joule losses in the lines ($R_\text{line} I^2$) drop by about 45%, and cheaper cables and transformers can be used. That is why suppliers penalise a poor $\cos\varphi$.

## Exercise 3

**1.** Voltage divider with no load:
$$\underline H = \frac{1/(jC\omega)}{R + 1/(jC\omega)} = \frac{1}{1 + jRC\omega} = \frac{1}{1 + j\dfrac{\omega}{\omega_c}}, \qquad \omega_c = \frac{1}{RC}.$$

**2.** $\omega_c = \dfrac{1}{10^3 \times 10^{-7}} = 10^4\ \text{rad/s}$ and $f_c = \dfrac{\omega_c}{2\pi} \approx 1{,}592$ Hz.

**3.** With $x = \frac{\omega}{\omega_c}$: $G_\text{dB} = -10\log(1 + x^2)$ and $\varphi = -\arctan x$.
- **Low frequencies** ($x \ll 1$): asymptote $G = 0$ dB, $\varphi = 0$.
- **High frequencies** ($x \gg 1$): $G \approx -20\log x$, asymptote with slope **$-20$ dB/decade**; $\varphi \to -90°$.
- **At cut-off** ($x = 1$): $G = -3$ dB (the asymptotes meet at 0 dB) and $\varphi = -45°$.

**4.** Each component is treated separately (linearity):
- **DC** ($\omega = 0$): $\underline H = 1$, the 2 V DC component passes entirely.
- **100 Hz** ($x \approx 0.063$): $|\underline H| \approx 0.998$ and $\varphi \approx -3.6°$.
- **20 kHz** ($x \approx 12.6$): $|\underline H| = \frac{1}{\sqrt{1 + 12.6^2}} \approx 0.079$ and $\varphi \approx -85.5°$.
$$\begin{aligned} u_s(t) \approx{}& 2 + 3.0\cos(2\pi \cdot 100\,t - 3.6°) \\ &+ 0.079\cos(2\pi \cdot 20\,000\,t - 85.5°).\end{aligned}$$
The filter **almost entirely removes the high-frequency component** (interference, noise) and keeps the useful low-frequency signal.

## Exercise 4

**1.** $\underline H = \dfrac{R}{R + j\left(L\omega - \frac{1}{C\omega}\right)}$. Divide by $R$, and use $\frac{L\omega}{R} = Q x$ and $\frac{1}{RC\omega} = \frac{Q}{x}$ (since $\frac{1}{RC\omega_0} = \frac{L\omega_0}{R} = Q$):
$$\underline H = \frac{1}{1 + jQ\left(x - \frac1x\right)}.$$

**2.** $|\underline H| = \dfrac{1}{\sqrt{1 + Q^2\left(x - \frac1x\right)^2}} \le 1$, with the maximum $1$ (0 dB) reached at $x = 1$.
- If $x \ll 1$, $\underline H \approx \frac{jx}{Q}$: $G \approx 20\log x - 20\log Q$, slope **$+20$ dB/decade**.
- If $x \gg 1$, $\underline H \approx \frac{1}{jQx}$: slope **$-20$ dB/decade**.

It is a second-order **band-pass** filter.

**3.** Cut-off at $-3$ dB: $Q\left|x - \frac1x\right| = 1$, that is $x^2 \mp \frac{x}{Q} - 1 = 0$. The positive roots are $x_{1,2} = \mp\frac{1}{2Q} + \sqrt{\frac{1}{4Q^2} + 1}$, so $x_2 - x_1 = \frac1Q$ and
$$\Delta\omega = \frac{\omega_0}{Q} = \frac{3\,162}{3.16} \approx 1\,000\ \text{rad/s},$$
which confirms exercise 1. The larger $Q$, the more **selective** the filter.

## Exercise 5

**1.** With port 2 open ($I_2 = 0$), $I_1$ flows through $Z_1$ and $Z_2$: $Z_{11} = Z_1 + Z_2 = 300\ \Omega$, and $V_2$ is the voltage across $Z_2$: $Z_{21} = Z_2 = 200\ \Omega$. By the same reasoning from the other side, $Z_{22} = Z_2 + Z_3 = 300\ \Omega$ and $Z_{12} = Z_2 = 200\ \Omega$.
$$[Z] = \begin{pmatrix} 300 & 200 \\ 200 & 300 \end{pmatrix}\ \Omega.$$
The two-port is **reciprocal** ($Z_{12} = Z_{21}$) and **symmetric** ($Z_{11} = Z_{22}$).

**2.** With $V_2 = -R_L I_2$:
$$V_2 = Z_{21}I_1 + Z_{22}I_2 \ \Rightarrow\ V_2 = \frac{Z_{21}R_L}{R_L + Z_{22}}\,I_1, \qquad V_1 = \left(Z_{11} - \frac{Z_{12}Z_{21}}{Z_{22} + R_L}\right)I_1.$$
$$Z_e = 300 - \frac{200^2}{300 + 300} \approx \boxed{233.3\ \Omega}, \qquad A_v = \frac{Z_{21}R_L}{Z_{11}(Z_{22} + R_L) - Z_{12}Z_{21}} = \frac{60\,000}{140\,000} \approx \boxed{0.429}.$$

**3.** **Direct calculation:** $Z_3 + R_L = 400\ \Omega$ is in parallel with $Z_2 = 200\ \Omega$, giving $133.3\ \Omega$; so $Z_e = 100 + 133.3 = 233.3\ \Omega$. Two successive voltage dividers give
$$A_v = \frac{133.3}{233.3} \times \frac{300}{400} \approx 0.571 \times 0.75 \approx 0.429.$$

## Exercise 6

Ideal op-amp in the linear region: $v_+ = v_-$ and the input currents are zero.

**1.** $v_- = v_+ = 0$ (virtual ground). The same current flows through $R_1$ and $R_2$: $\dfrac{v_e}{R_1} = -\dfrac{v_s}{R_2}$, so
$$\frac{v_s}{v_e} = -\frac{R_2}{R_1} = -4.7.$$
The input impedance is $R_1 = 10\ \text{k}\Omega$.

**2.** $v_- = v_e$ and $v_- = \dfrac{R_1}{R_1 + R_2}\,v_s$ (voltage divider), so
$$\frac{v_s}{v_e} = 1 + \frac{R_2}{R_1} = 5.7.$$
The input impedance is infinite for an ideal op-amp (very large in practice): the circuit does not load the source.

**3.** Kirchhoff's current law at $v_- = 0$: $\dfrac{v_1}{R} + \dfrac{v_2}{R} + \dfrac{v_s}{R'} = 0$, so
$$v_s = -\frac{R'}{R}\,(v_1 + v_2).$$

**4.** The current $i = \frac{v_e}{R}$ charges $C$: $i = -C\dfrac{\mathrm{d}v_s}{\mathrm{d}t}$, so
$$v_s(t) = -\frac{1}{RC}\int v_e\,\mathrm{d}t + \text{const}, \qquad RC = 10^{-3}\ \text{s}.$$
Over each half-period ($T/2 = 1$ ms), $v_e = \pm 1$ V is constant: $v_s$ varies linearly, with a slope of $\mp\dfrac{1}{RC} = \mp 1{,}000$ V/s. The result is a **triangular wave** changing by $1{,}000 \times 10^{-3} = 1$ V per half-period, that is **1 V peak to peak**, in antiphase with the square wave (negative slope when $v_e = +1$ V).
**In practice**, the smallest DC input voltage (op-amp offset) is integrated indefinitely and eventually saturates the output at $\pm 15$ V. A resistor in parallel with $C$ limits the DC gain; the circuit still integrates at frequencies well above $\frac{1}{2\pi R_p C}$.
