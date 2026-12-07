---
lang: en
ue: STI 1061
matiere: Physics laboratory 1 (practical work)
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: sn
annee: 2025-2026
date: 10 February 2026
duree: 2 h
examinateur: Dr Atouk
citation: When you can measure what you are speaking about, and express it in numbers, you know something about it.
auteur: Lord Kelvin, lecture “Electrical Units of Measurement” (1883)
---

# Sujet

**General instruction:** for each result, determine the quantity and its uncertainty, and write the result correctly. Neatness of the script is taken into account.

## Exercise 1 — Uncertainty calculation (2 pts)

A homogeneous cylinder has mass $m = (805.0 \pm 0.1)$ g, diameter $d = (38.0 \pm 0.1)$ mm and height $h = (40.0 \pm 0.2)$ mm. Determine its density precisely.

## Exercise 2 — Reading instruments (3 pts)

The dial of an ammeter is shown below (figure 1). The meter is on the 10 mA range. The other available ranges are: 0.3 mA; 1 mA; 3 mA; 30 mA. The accuracy class of the meter is 1.

![Figure 1 — Ammeter dial (two scales: 0–100 and 0–30)](fig/tp-sn-ampere.svg)

For each scale, determine precisely the reading and the corresponding current. Comment on the results. Is the range appropriate?

## Exercise 3 — Oscilloscope reading (4 pts)

A series $R$–$C$ dipole is supplied by a function generator. We want to determine the frequency, then the capacitance, with their uncertainties, using an oscilloscope. Channel 1 shows the voltage $U_R$ across the resistor and channel 2 the voltage $U_{RC}$ across the $RC$ dipole (figure 2). Given: $R = 150\ \Omega$ (uncertainty of the resistance box negligible) and time base $2$ ms/div. The vertical sensitivities of the two channels are not given.

![Figure 2 — Oscillogram: channel 1, voltage across R; channel 2, voltage across the RC dipole](fig/tp-sn-osc.svg)

Draw the associated phasor (Fresnel) diagram, then determine the frequency and the capacitance precisely.

## Exercise 4 — Optics: focal length of a lens (5 pts)

The object–lens distance $|p|$ and the lens–screen distance $p'$ are measured (in mm). The results are:

| $\lvert p\rvert$ (mm) | 180 | 120 | 100 | 70 | 50 | 40 | 30 |
|---|---|---|---|---|---|---|---|
| $p'$ (mm) | 20 | 21 | 22 | 24 | 28 | 33 | 45 |

The points $\left(\dfrac{1}{|p|},\ \dfrac{1}{p'}\right)$ are plotted in an orthogonal frame.

1. Check that these points are roughly aligned.
2. Show that the line obtained gives the focal length.
3. Determine the focal length. What kind of lens is it?

## Exercise 5 — Simple pendulum (6 pts)

Using the laboratory's simple pendulum, we want to determine the limiting angle for isochronous oscillations.

1. Express the period $T$ of the motion in terms of the duration $t$ of $n$ oscillations. Determine its uncertainty.
2. For various angles $\theta$, the duration $t$ of $n = 20$ oscillations is measured:

| $\theta$ (°) | 50 | 40 | 30 | 20 | 15 | 10 | 5 |
|---|---|---|---|---|---|---|---|
| $t$ (s) | 41.9 | 41.2 | 40.7 | 40.3 | 40.2 | 40.1 | 40.0 |
| $\Delta T$ (s) | | | | | | | |
| $T$ (s) | | | | | | | |

3. After completing the table, plot the graph $T = f(\theta)$. Given: $\Delta\theta = 1°$, $\Delta t = 0.5$ s, $\Delta n = 0$.
4. Use this graph to determine the angle $\theta_{\max}$ corresponding to the limit of isochronous oscillations.

# Corrigé

## Exercise 1

**Expression.** The volume of the cylinder is $V = \pi \left(\dfrac{d}{2}\right)^2 h = \dfrac{\pi d^2 h}{4}$, so
$$\rho = \frac{m}{V} = \frac{4m}{\pi d^2 h}.$$

**Uncertainty** (logarithmic differential): $\ln\rho = \ln 4 + \ln m - \ln \pi - 2\ln d - \ln h$, hence
$$\frac{\Delta\rho}{\rho} = \frac{\Delta m}{m} + 2\,\frac{\Delta d}{d} + \frac{\Delta h}{h}.$$

**Numerical values** (in cm): $V = \dfrac{\pi \times 3.80^2 \times 4.00}{4} = 45.36\ \text{cm}^3$ and
$$\rho = \frac{805.0}{45.36} = 17.75\ \text{g·cm}^{-3}.$$
$$\frac{\Delta\rho}{\rho} = \frac{0.1}{805} + 2\times\frac{0.1}{38} + \frac{0.2}{40} = 0.00012 + 0.00526 + 0.00500 = 0.0104,$$
that is $\Delta\rho = 17.75 \times 0.0104 = 0.18 \approx 0.2\ \text{g·cm}^{-3}$.

**Result:** $\rho = (17.7 \pm 0.2)\ \text{g·cm}^{-3} = (17.7 \pm 0.2) \times 10^{3}\ \text{kg·m}^{-3}$ (relative uncertainty 1 %).

Note that the mass is measured very precisely; it is the diameter (counted twice) and the height that limit the precision.

## Exercise 2

**Readings.** The needle shows:
- on the 0–100 scale (one division = 1): $L_1 = 25.5$ divisions;
- on the 0–30 scale (one division = 0.5): $L_2 = 7.6$ divisions.

The reading uncertainty is half the smallest division: $\Delta L_1 = 0.5$ and $\Delta L_2 = 0.25$.

**Current.** $I = \dfrac{\text{range} \times L}{E}$, where $E$ is the total number of divisions of the scale.
$$I_1 = \frac{10 \times 25.5}{100} = 2.55\ \text{mA}, \qquad I_2 = \frac{10 \times 7.6}{30} = 2.53\ \text{mA}.$$

**Uncertainty.** It combines the class uncertainty and the reading uncertainty:
$$\Delta I = \frac{\text{class} \times \text{range}}{100} + \frac{\text{range} \times \Delta L}{E}.$$
- Scale 0–100: $\Delta I_1 = \dfrac{1 \times 10}{100} + \dfrac{10 \times 0.5}{100} = 0.10 + 0.05 = 0.15\ \text{mA}$;
- Scale 0–30: $\Delta I_2 = 0.10 + \dfrac{10 \times 0.25}{30} = 0.10 + 0.08 = 0.18\ \text{mA}$.

**Results:** $I = (2.6 \pm 0.2)$ mA on both scales.

**Comment.** Both scales give the same value within uncertainties; the 0–100 scale, more finely graduated, is slightly more precise. But the needle deflects only a quarter of the dial: the relative uncertainty reaches $0.15/2.55 \approx 6\ \%$, because the class uncertainty is computed on the range and not on the reading.

**The 10 mA range is not appropriate.** Choose the smallest range above the measured value, here **3 mA** ($2.55 < 3$). The needle would then deflect to $85\ \%$ of the dial, and $\Delta I = \dfrac{1\times 3}{100} + \dfrac{3\times 0.5}{100} = 0.045$ mA, a relative uncertainty of about $1.8\ \%$.

## Exercise 3

**Phasor diagram.** In a series circuit the current $i$ is common; take it as the phase reference. $U_R = RI$ is in phase with $i$; $U_C = \dfrac{I}{C\omega}$ lags $i$ by $\dfrac{\pi}{2}$; $\vec U_{RC} = \vec U_R + \vec U_C$ lags $i$ by an angle $\varphi$.

![Phasor diagram of the RC dipole (angle not to scale)](fig/tp-sn-fresnel.svg)

Hence
$$\tan\varphi = \frac{U_C}{U_R} = \frac{1}{RC\omega} = \frac{1}{2\pi R f C}, \qquad \text{so} \qquad C = \frac{1}{2\pi R f \tan\varphi}.$$

On the oscillogram, $U_R$ reaches its maxima before $U_{RC}$: $U_{RC}$ does lag, as the diagram predicts.

**Frequency.** One period spans $2.7$ divisions: $T = 2.7 \times 2 = 5.4$ ms. The reading uncertainty is half a subdivision: $\Delta T = \dfrac{1}{2} \times 0.2 \times 2 = 0.2$ ms.
$$f = \frac{1}{T} = \frac{1}{5.4 \times 10^{-3}} = 185\ \text{Hz}, \qquad \Delta f = \frac{\Delta T}{T^2} = f\,\frac{\Delta T}{T} = 185 \times \frac{0.2}{5.4} = 7\ \text{Hz}.$$
**Result:** $f = (185 \pm 7)$ Hz.

**Phase shift.** The shift between two corresponding maxima is $\Delta t = 0.6\ \text{div} \times 2 = 1.2$ ms, with $\delta(\Delta t) = 0.2$ ms.
$$\varphi = 2\pi\,\frac{\Delta t}{T} = 360° \times \frac{1.2}{5.4} = 80°, \qquad \frac{\Delta\varphi}{\varphi} = \frac{\delta(\Delta t)}{\Delta t} + \frac{\Delta T}{T} = 0.167 + 0.037 = 0.20,$$
that is $\Delta\varphi = 16° \approx 0.28$ rad. **Result:** $\varphi = (80 \pm 16)°$.

**Capacitance.**
$$C = \frac{1}{2\pi \times 150 \times 185 \times \tan 80°} = \frac{1}{2\pi \times 150 \times 185 \times 5.67} \approx 1.0 \times 10^{-6}\ \text{F}.$$
Uncertainty ($\Delta R = 0$): since $\dfrac{\mathrm d}{\mathrm d\varphi}\left(\dfrac{1}{\tan\varphi}\right) = -\dfrac{1}{\sin^2\varphi}$,
$$\frac{\Delta C}{C} = \frac{\Delta f}{f} + \frac{\Delta\varphi}{\sin\varphi\cos\varphi} = 0.037 + \frac{0.28}{0.985 \times 0.174} \approx 0.04 + 1.65 = 1.7.$$
**Result:** $C \approx 1\ \mu\text{F}$, with $\Delta C \approx 1.7\ \mu\text{F}$.

**Comment.** The uncertainty exceeds the value: the measurement is inconclusive. The phase shift is close to $90°$, where $\tan\varphi$ varies very fast, and the shift $\Delta t$ covers only 0.6 division. To do better: reduce the time base (e.g. 0.5 ms/div) to spread out $\Delta t$; choose a frequency giving $\varphi$ near $45°$ ($f \approx \dfrac{1}{2\pi R C} \approx 1$ kHz); or use the Lissajous method (XY mode).

## Exercise 4

**1. Alignment.** Compute the reciprocals (in $10^{-3}\ \text{mm}^{-1}$):

| $1/\lvert p\rvert$ | 5.56 | 8.33 | 10.0 | 14.3 | 20.0 | 25.0 | 33.3 |
|---|---|---|---|---|---|---|---|
| $1/p'$ | 50.0 | 47.6 | 45.5 | 41.7 | 35.7 | 30.3 | 22.2 |

![Plot of 1/p′ against 1/|p| with the best-fit line](fig/tp-sn-lentille.svg)

The points are roughly aligned on a decreasing line (linear regression gives a slope of $-1.01$, very close to $-1$).

**2. Why the line gives the focal length.** Descartes' conjugation formula, with $\overline{OA} = -|p|$ (real object) and $\overline{OA'} = p'$:
$$\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'} \quad\Longrightarrow\quad \frac{1}{p'} = -\frac{1}{|p|} + \frac{1}{f'}.$$
The graph of $\dfrac{1}{p'}$ against $\dfrac{1}{|p|}$ is therefore a line of slope $-1$, whose $y$-intercept (and also $x$-intercept) is $\dfrac{1}{f'}$.

**3. Focal length.** The $y$-intercept read on the line is $55.8 \times 10^{-3}\ \text{mm}^{-1}$, so $f' = \dfrac{1}{0.0558} = 17.9$ mm. Point-by-point check: $f' = \left(\dfrac{1}{|p|} + \dfrac{1}{p'}\right)^{-1}$ gives 18.0; 17.9; 18.0; 17.9; 17.9; 18.1; 18.0 mm.

**Result:** $f' = (18.0 \pm 0.2)$ mm. Since $f' > 0$ (and the image forms on a screen, so it is real), the lens is **converging**.

## Exercise 5

**1. Period.** $n$ oscillations last $t$, so
$$T = \frac{t}{n}, \qquad \frac{\Delta T}{T} = \frac{\Delta t}{t} + \frac{\Delta n}{n} \quad\Longrightarrow\quad \Delta T = \frac{\Delta t}{n} \ \ (\text{since } \Delta n = 0).$$
Timing 20 oscillations divides the uncertainty by 20: that is the whole point of the method.

**2. Completed table** ($\Delta T = 0.5/20 = 0.025$ s for all measurements):

| $\theta$ (°) | 50 | 40 | 30 | 20 | 15 | 10 | 5 |
|---|---|---|---|---|---|---|---|
| $t$ (s) | 41.9 | 41.2 | 40.7 | 40.3 | 40.2 | 40.1 | 40.0 |
| $\Delta T$ (s) | 0.025 | 0.025 | 0.025 | 0.025 | 0.025 | 0.025 | 0.025 |
| $T$ (s) | 2.095 | 2.060 | 2.035 | 2.015 | 2.010 | 2.005 | 2.000 |

**3. Graph** (error bars $\pm\Delta T$; $\Delta\theta = 1°$ is too small to be visible):

![Period of the pendulum against amplitude](fig/tp-sn-pendule.svg)

**4. Limiting angle.** At small angles the curve shows a plateau: $T_0 = (2.000 \pm 0.025)$ s. Oscillations are called isochronous as long as the difference $T - T_0$ stays below the uncertainty $\Delta T$, that is as long as the curve stays below the line $T = T_0 + \Delta T = 2.025$ s. It crosses it between $20°$ (difference $0.015$ s) and $30°$ (difference $0.035$ s), around $\theta \approx 25°$.

**Result:** $\theta_{\max} \approx 25°$; in practice, work with $\theta \le 20°$.

**Remark.** Borda's formula, $T \approx T_0\left(1 + \dfrac{\theta^2}{16}\right)$ ($\theta$ in radians), reproduces all the measurements: for example $2.000 \times (1 + 0.873^2/16) = 2.095$ s for $50°$. The condition $\theta^2/16 < \Delta T/T_0 = 1.25\ \%$ gives $\theta < 0.45$ rad $\approx 26°$, which confirms the graphical reading. Finally, $T_0 = 2\pi\sqrt{L/g}$ would give $g$ if the length $L$ of the string were given; with $T_0 = 2.00$ s, we find $L \approx 0.99$ m for $g = 9.81\ \text{m·s}^{-2}$.
