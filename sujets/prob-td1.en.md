---
lang: en
ue: STI 2063
matiere: Probability and statistics
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: td
num: 1
titre: Probability, random variables, estimation and tests
annee: 2025-2026
citation: Probability theory is at bottom nothing but common sense reduced to calculation.
auteur: Pierre-Simon de Laplace, Philosophical Essay on Probabilities (1814)
---

# Sujet

**Goals:** apply Bayes' formula, recognise and use standard distributions, work with a density, approximate by the normal distribution, build a confidence interval and carry out a test.

**Useful values of the cumulative distribution function $\Phi$ of $\mathcal{N}(0, 1)$:** $\Phi(0.67) \approx 0.749$; $\Phi(1.28) \approx 0.900$; $\Phi(1.645) \approx 0.950$; $\Phi(1.73) \approx 0.958$; $\Phi(1.96) \approx 0.975$; $\Phi(2.33) \approx 0.990$.

## Exercise 1 — Screening and Bayes' formula

A disease affects 2% of a population. A screening test is positive for 95% of sick people, and for 5% of healthy people (false positives).

1. What is the probability that a randomly chosen person tests positive?
2. A person tests positive. What is the probability that they are sick? Comment.

## Exercise 2 — Waiting for the first six

A fair die is rolled until a 6 appears. Let $X$ be the number of rolls.

1. Find the distribution of $X$. Check that $\sum_k P(X = k) = 1$.
2. Compute $E(X)$ and $V(X)$.
3. Compute $P(X > n)$ and show that $P(X > n + m \mid X > n) = P(X > m)$. Interpret.

## Exercise 3 — Binomial and Poisson distributions

1. A multiple-choice test has 20 questions, each with 4 answers of which exactly one is correct. A student answers at random. Let $X$ be the number of correct answers. Give the distribution of $X$, its mean, its variance and $P(X = 0)$.
2. A machine produces 1% defective parts. A batch of 200 parts is sampled. Which distribution approximates the number $Y$ of defective parts? Compute approximately $P(Y = 0)$ and $P(Y \le 2)$.

## Exercise 4 — Random variable with a density

Let $f(x) = c\,x(1 - x)$ if $x \in [0, 1]$ and $f(x) = 0$ otherwise.

1. Find $c$ so that $f$ is a probability density.
2. Find the cumulative distribution function $F$ of $X$.
3. Compute $E(X)$, $V(X)$ and $P\!\left(X \le \frac13\right)$.

## Exercise 5 — Exponential lifetime

The lifetime $T$ (in hours) of a light bulb follows an exponential distribution with mean 1,000 h.

1. Give the parameter $\lambda$ and the density of $T$.
2. Compute $P(T > 1{,}500)$.
3. The bulb has been working for 1,000 h. What is the probability that it works 1,500 h more? Comment.

## Exercise 6 — Normal distribution

Exam marks follow a $\mathcal{N}(10, 3^2)$ distribution.

1. What proportion of students score at least 12/20?
2. What minimum mark is needed to be in the top 10%?

## Exercise 7 — Central limit theorem

A fair die is rolled 100 times; let $S$ be the sum of the points.

1. Compute $E(S)$ and $V(S)$.
2. Estimate $P(S \ge 380)$ using the central limit theorem (with continuity correction).

## Exercise 8 — Confidence intervals

1. In a sample of 100 students, the mean mark of an assignment is $\bar x = 12.4$ and the corrected standard deviation is $s = 2.5$. Give a 95% confidence interval for the mean $\mu$.
2. In a survey of 400 students, 160 are in favour of a new timetable. Give a 95% confidence interval for the proportion $p$ in favour.

## Exercise 9 — Test on a mean

A manufacturer claims that its batteries last 12 h on average. On 64 batteries tested, we measure $\bar x = 11.3$ h and $s = 2.4$ h. At the 5% level, can we claim that the mean lifetime is less than 12 h? Give the $p$-value.

# Corrigé

## Exercise 1

Let $M$ be the event “sick” and $T$ the event “positive test”. We have $P(M) = 0.02$, $P(T \mid M) = 0.95$ and $P(T \mid \bar M) = 0.05$.

**1.** By the law of total probability:
$$P(T) = 0.95 \times 0.02 + 0.05 \times 0.98 = 0.019 + 0.049 = \boxed{0.068}.$$

**2.** By Bayes' formula:
$$P(M \mid T) = \frac{P(T \mid M)\,P(M)}{P(T)} = \frac{0.019}{0.068} \approx \boxed{0.28}.$$
**Comment:** only 28% of people who test positive are sick. The disease is rare: false positives, drawn from the 98% of healthy people, outnumber true positives. That is why a positive test must be confirmed by a second examination.

## Exercise 2

**1.** Rolls are independent, and each gives a 6 with probability $p = \frac16$. $X = k$ means $k - 1$ failures then a success:
$$P(X = k) = \left(\frac56\right)^{k-1} \frac16, \qquad k \ge 1.$$
$X$ follows the **geometric distribution** $\mathcal{G}\!\left(\frac16\right)$, and $\sum_{k \ge 1} \frac16 \left(\frac56\right)^{k-1} = \frac16 \cdot \frac{1}{1 - 5/6} = 1$.

**2.** For $\mathcal{G}(p)$: $E(X) = \frac1p = \boxed{6}$ and $V(X) = \frac{1 - p}{p^2} = \frac{5/6}{1/36} = \boxed{30}$.

**3.** $X > n$ means “$n$ failures”: $P(X > n) = \left(\frac56\right)^n$. Then
$$P(X > n + m \mid X > n) = \frac{P(X > n + m)}{P(X > n)} = \left(\frac56\right)^m = P(X > m).$$
**Interpretation:** the geometric distribution is **memoryless**. The die does not “remember” past failures: after 10 rolls without a 6, we still wait 6 rolls on average.

## Exercise 3

**1.** There are 20 independent trials with success probability $p = \frac14$: $X \sim \mathcal{B}\!\left(20, \frac14\right)$.
$$E(X) = np = 5, \qquad V(X) = np(1 - p) = 3.75, \qquad P(X = 0) = \left(\frac34\right)^{20} \approx 0.0032.$$

**2.** $n = 200$ is large, $p = 0.01$ is small and $np = 2$: we approximate $\mathcal{B}(200,\ 0.01)$ by the **Poisson distribution** $\mathcal{P}(2)$.
$$P(Y = 0) \approx e^{-2} \approx 0.135, \qquad P(Y \le 2) \approx e^{-2}\left(1 + 2 + \frac{2^2}{2}\right) = 5e^{-2} \approx 0.677.$$

## Exercise 4

**1.** $f \ge 0$ requires $c \ge 0$, and
$$\int_0^1 c\,x(1 - x)\,\mathrm{d}x = c\left(\frac12 - \frac13\right) = \frac{c}{6} = 1, \quad\text{so}\quad \boxed{c = 6}.$$

**2.** $F(x) = 0$ if $x < 0$; $F(x) = \int_0^x 6t(1 - t)\,\mathrm{d}t = 3x^2 - 2x^3$ if $0 \le x \le 1$; $F(x) = 1$ if $x > 1$.

**3.** The density is symmetric about $\frac12$, so $E(X) = \frac12$. Then
$$E(X^2) = 6\int_0^1 (x^3 - x^4)\,\mathrm{d}x = 6\left(\frac14 - \frac15\right) = \frac{3}{10}, \qquad V(X) = \frac{3}{10} - \frac14 = \boxed{\frac{1}{20}}.$$
$$P\!\left(X \le \tfrac13\right) = F\!\left(\tfrac13\right) = \frac39 - \frac{2}{27} = \frac{7}{27} \approx 0.259.$$

## Exercise 5

**1.** $E(T) = \frac1\lambda = 1{,}000$, so $\lambda = 10^{-3}\ \text{h}^{-1}$, and the density is $f(t) = \lambda e^{-\lambda t}$ for $t \ge 0$.

**2.** $P(T > t) = e^{-\lambda t}$, so $P(T > 1{,}500) = e^{-1.5} \approx \boxed{0.223}$.

**3.** $P(T > 2{,}500 \mid T > 1{,}000) = \dfrac{e^{-2.5}}{e^{-1}} = e^{-1.5} \approx 0.223$, as in question 2.
**Comment:** the exponential distribution is **memoryless** (the continuous version of exercise 2). It models components that do not wear out and fail “by accident”. For parts that age, other distributions are used, such as the Weibull distribution.

## Exercise 6

Let $Z = \dfrac{X - 10}{3} \sim \mathcal{N}(0, 1)$.

**1.** $P(X \ge 12) = P\!\left(Z \ge \frac23\right) = 1 - \Phi(0.67) \approx 1 - 0.749 = \boxed{0.251}$, about one student in four.

**2.** We want $x$ such that $P(X \ge x) = 0.10$, that is $\Phi\!\left(\frac{x - 10}{3}\right) = 0.90$. So $\frac{x - 10}{3} = 1.28$ and $x = 10 + 3 \times 1.28 \approx \boxed{13.8}$.

## Exercise 7

**1.** For one roll $D$: $E(D) = \frac{1 + \dots + 6}{6} = 3.5$, $E(D^2) = \frac{91}{6}$ and $V(D) = \frac{91}{6} - \frac{49}{4} = \frac{35}{12}$. The rolls are independent:
$$E(S) = 350, \qquad V(S) = 100 \times \frac{35}{12} \approx 291.7, \qquad \sigma_S \approx 17.08.$$

**2.** By the CLT, $S$ is approximately $\mathcal{N}(350, 17.08^2)$. $S$ only takes integer values, hence the continuity correction: $P(S \ge 380) = P(S \ge 379.5)$.
$$P(S \ge 380) \approx 1 - \Phi\!\left(\frac{379.5 - 350}{17.08}\right) = 1 - \Phi(1.73) \approx \boxed{0.042}.$$

## Exercise 8

**1.** $n = 100$ is large: the 95% interval is $\bar x \pm 1.96\,\dfrac{s}{\sqrt n}$, with $\frac{s}{\sqrt n} = 0.25$:
$$12.4 \pm 0.49, \qquad \text{i.e.} \qquad \boxed{[11.91,\ 12.89]}.$$

**2.** $\hat p = \frac{160}{400} = 0.4$. The interval is $\hat p \pm 1.96\sqrt{\dfrac{\hat p(1 - \hat p)}{n}}$, with $\sqrt{\frac{0.24}{400}} \approx 0.0245$:
$$0.40 \pm 0.048, \qquad \text{i.e.} \qquad \boxed{[0.352,\ 0.448]}.$$
The conditions $n\hat p \ge 5$ and $n(1 - \hat p) \ge 5$ are comfortably met.

## Exercise 9

**Hypotheses:** $H_0 : \mu = 12$ against $H_1 : \mu < 12$ (left-tailed test). Under $H_0$, since $n = 64$ is large,
$$Z = \frac{\bar X - 12}{s / \sqrt n} \approx \mathcal{N}(0, 1).$$
**Observed statistic:** $z = \dfrac{11.3 - 12}{2.4 / 8} = \dfrac{-0.7}{0.3} \approx -2.33$.

**Rejection region at the 5% level:** $z < -1.645$. Since $-2.33 < -1.645$, **we reject $H_0$**: at the 5% risk level, the mean lifetime is less than 12 h.

**$p$-value:** $P(Z \le -2.33) = 1 - \Phi(2.33) \approx 0.01$. We would reject $H_0$ at any level above 1%.
