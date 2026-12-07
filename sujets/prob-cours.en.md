---
lang: en
ue: STI 2063
matiere: Probability and statistics
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 2
type: cours
titre: Key points of the semester
annee: 2025-2026
citation: Probability theory is at bottom nothing but common sense reduced to calculation.
auteur: Pierre-Simon de Laplace, Philosophical Essay on Probabilities (1814)
---

# Sujet

**How to use this summary:** it gathers the definitions, distributions and methods you need to know. Then practise with tutorial sheet no. 1.

## 1. Probability spaces

- A model has a sample space $\Omega$, events (a σ-algebra) and a probability $P$: $P(\Omega) = 1$, and $P$ is (countably) additive over mutually exclusive events.
- $P(\bar A) = 1 - P(A)$ and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- **Conditional probability:** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
- **Law of total probability:** if $(B_i)$ is a partition, $P(A) = \sum_i P(A \mid B_i)\,P(B_i)$.
- **Bayes' formula:** $P(B_j \mid A) = \dfrac{P(A \mid B_j)\,P(B_j)}{\sum_i P(A \mid B_i)\,P(B_i)}$.
- **Independence:** $P(A \cap B) = P(A)\,P(B)$. For more than two events, **mutual** independence (all subfamilies) is needed, not only pairwise independence.
- **Counting:** $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ subsets of size $k$; $\frac{n!}{(n-k)!}$ arrangements; $n^k$ lists.

## 2. Random variables

- **Cumulative distribution function:** $F(x) = P(X \le x)$, non-decreasing, right-continuous, with limits 0 and 1.
- **Discrete case:** $E(X) = \sum x_k\,P(X = x_k)$. **Continuous case:** $P(a \le X \le b) = \int_a^b f$, $\int f = 1$, $f = F'$ and $E(X) = \int x f(x)\,\mathrm{d}x$.
- **Transfer theorem:** $E(g(X)) = \sum g(x_k)\,P(X = x_k)$ or $\int g(x) f(x)\,\mathrm{d}x$.
- **Variance:** $V(X) = E(X^2) - E(X)^2$; $V(aX + b) = a^2 V(X)$; $\sigma = \sqrt{V}$.
- **Linearity:** $E(X + Y) = E(X) + E(Y)$ always. If $X$ and $Y$ are **independent**, $V(X + Y) = V(X) + V(Y)$; in general, add $2\operatorname{Cov}(X, Y)$, with $\operatorname{Cov}(X, Y) = E(XY) - E(X)E(Y)$.
- **Inequalities:** Markov, $P(X \ge a) \le \frac{E(X)}{a}$ for $X \ge 0$; Chebyshev, $P(|X - E(X)| \ge \varepsilon) \le \frac{V(X)}{\varepsilon^2}$.

## 3. Standard distributions

| Distribution | Values, law | $E$ | $V$ |
|---|---|---|---|
| Bernoulli $\mathcal{B}(p)$ | $P(X = 1) = p$ | $p$ | $p(1 - p)$ |
| Binomial $\mathcal{B}(n, p)$ | $\binom nk p^k (1 - p)^{n-k}$ | $np$ | $np(1 - p)$ |
| Geometric $\mathcal{G}(p)$ | $(1 - p)^{k-1} p$, $k \ge 1$ | $\frac1p$ | $\frac{1 - p}{p^2}$ |
| Poisson $\mathcal{P}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |
| Uniform $\mathcal{U}[a, b]$ | $f = \frac{1}{b - a}$ on $[a, b]$ | $\frac{a + b}{2}$ | $\frac{(b - a)^2}{12}$ |
| Exponential $\mathcal{E}(\lambda)$ | $f = \lambda e^{-\lambda x}$, $x \ge 0$ | $\frac1\lambda$ | $\frac{1}{\lambda^2}$ |
| Normal $\mathcal{N}(\mu, \sigma^2)$ | $f = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x - \mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ |

- **When to use them:**
  - binomial: number of successes in $n$ independent trials;
  - geometric: rank of the first success (memoryless);
  - Poisson: rare events, or approximation of $\mathcal{B}(n, p)$ when $n$ is large, $p$ small and $np$ moderate;
  - exponential: lifetime without ageing (memoryless).
- **Standardising:** if $X \sim \mathcal{N}(\mu, \sigma^2)$, then $Z = \frac{X - \mu}{\sigma} \sim \mathcal{N}(0, 1)$, and $P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)$. We have $\Phi(-z) = 1 - \Phi(z)$. **To remember:** $P(|Z| \le 1.96) = 0.95$ and $P(|Z| \le 2.58) = 0.99$.

## 4. Limit theorems

- **Law of large numbers:** the mean $\bar X_n$ of $n$ independent identically distributed variables with mean $\mu$ tends to $\mu$.
- **Central limit theorem:** if moreover the variance $\sigma^2$ is finite, $\dfrac{\bar X_n - \mu}{\sigma / \sqrt n}$ is approximately $\mathcal{N}(0, 1)$ for large $n$ (in practice $n \ge 30$).
- **Normal approximation of the binomial:** $\mathcal{B}(n, p) \approx \mathcal{N}(np, np(1 - p))$ if $np \ge 5$ and $n(1 - p) \ge 5$. Apply a **continuity correction**: $P(X \le k) \approx \Phi\!\left(\frac{k + 0.5 - np}{\sqrt{np(1 - p)}}\right)$.

## 5. Statistical inference

- **Estimators:** the sample mean $\bar X$ is an unbiased estimator of $\mu$; $S^2 = \frac{1}{n - 1}\sum (X_i - \bar X)^2$ is an unbiased estimator of $\sigma^2$; the frequency $\hat p$ estimates $p$.
- **Confidence intervals at level $1 - \alpha$** (large samples):
$$\mu \in \left[\bar x \pm z_{\alpha/2}\frac{s}{\sqrt n}\right], \qquad p \in \left[\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p(1 - \hat p)}{n}}\right],$$
with $z_{0.025} = 1.96$ for 95%. For a small sample from a normal distribution with unknown variance, replace $z$ by the Student quantile with $n - 1$ degrees of freedom.
- **Steps of a test:**
  1. state $H_0$ (equality) and $H_1$ (one-sided or two-sided);
  2. choose the test statistic and its distribution under $H_0$;
  3. fix the level $\alpha$ and the rejection region;
  4. compute the observed value and conclude.

  The **$p$-value** is the probability, under $H_0$, of observing a value at least as extreme; reject $H_0$ if $p < \alpha$.
- **Errors:** the type I risk $\alpha$ is the risk of rejecting $H_0$ wrongly; the type II risk $\beta$ is the risk of keeping $H_0$ wrongly. Not rejecting $H_0$ does not prove that it is true.

## 6. Common mistakes

- Confusing $P(A \mid B)$ and $P(B \mid A)$: this is the screening test paradox.
- Adding variances of non-independent variables.
- Forgetting to centre **and** scale before using the table of $\Phi$.
- Using $\sigma$ instead of $\frac{\sigma}{\sqrt n}$ for the mean of a sample.
