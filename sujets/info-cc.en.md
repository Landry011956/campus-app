---
lang: en
ue: STI 1021
matiere: Computer science 1: introduction to algorithms
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: cc
annee: 2025-2026
citation: Premature optimization is the root of all evil.
auteur: Donald Knuth, Structured Programming with go to Statements (1974)
---

# Sujet

## Question 1 — Algorithmic approach

Give the main steps for designing and implementing an algorithm.

## Question 2 — Elementary types

For an elementary type, define the notions of range, local precision and size.

## Question 3 — Representation in C

Give the number of bits used to represent the following data types in C: `int`, `long`, `double`.

## Question 4 — Range overflow

Explain, with an example, the possible consequences of a range overflow.

## Question 5 — Triangle

Given three integers $a$, $b$ and $c$, propose an algorithm that tells whether these three integers define a triangle. Each must be strictly less than the sum of the other two, and all must be valid side lengths.

## Question 6 — Computing a sequence

Consider the sequence defined by $U_{n+1} = -1 + 13\,U_n$, with $U_0 = \dfrac{1}{12}$. Propose a program that returns $U_n$ for a given $n$.

## Question 7 — Square root

Propose a function algorithm that computes the square root of a given positive real $x$. The square root of $x$ is the limit of the sequence
$$U_{n+1} = \frac{U_n^2 + x}{2\,U_n}, \qquad U_0 = \frac{x}{2}.$$

## Question 8 — Operations in Java or C

What are the results of the following operations in Java or C?
$$Y = (1/2)*3, \qquad Y = 1*3/2, \qquad Y = 1*(3/2), \qquad Y = 1.0*3/2.$$

## Question 9 — Fibonacci sequence

Consider the sequence $U_{n+2} = U_{n+1} + U_n$. Propose a function algorithm that computes $U_n$ in $O(n)$.

## Question 10 — Adding reals

Give an example showing that addition of reals is not associative on a computer.

## Question 11 — Fast power

Propose an algorithm that computes $x^n$ in $O(\ln n)$, where $x$ is a real and $n$ an integer.

# Corrigé

## Question 1

1. **Problem analysis:** identify precisely the data (inputs), the expected results (outputs) and the constraints.
2. **Specification:** state formally what the algorithm must do (preconditions and postconditions).
3. **Design:** choose a solving method, split the problem into sub-problems and choose the data structures.
4. **Writing the algorithm** in pseudo-code (variable declarations, then instructions).
5. **Validation:** run the algorithm by hand on examples (trace or *dry run*), then justify its termination and correctness.
6. **Complexity analysis** in time and memory.
7. **Translation** into a programming language, then **testing** and **maintenance**.

## Question 2

- **Range:** the interval of values the type can represent, from the smallest to the largest. For example, $[-2^{31}, 2^{31} - 1]$ for a signed 32-bit integer.
- **Local precision:** the gap between two consecutive representable values near a given value. It is 1 for integers. For floating-point numbers it depends on the magnitude: about $|x| \times 2^{-52}$ for a `double`.
- **Size:** the number of bits (or bytes) a value of the type occupies in memory.

## Question 3

On current machines:
- `int`: **32 bits** (the standard requires at least 16 bits);
- `long`: **64 bits** on Linux and macOS, **32 bits** on Windows (the standard requires at least 32 bits);
- `double`: **64 bits** (IEEE 754 standard: 1 sign bit, 11 exponent bits, 52 mantissa bits).

This can be checked with `sizeof(type) * 8`.

## Question 4

An overflow occurs when the result of an operation falls outside the range of the type. The program does not always stop: it may go on with a **wrong value**.

**Example:** with 32-bit `int`s, $2\,147\,483\,647 + 1$ is not $2\,147\,483\,648$. In practice we get $-2\,147\,483\,648$ (in C it is even undefined behaviour). A counter, a bank balance or a checksum then becomes negative or absurd.

**Real case:** in 1996, the Ariane 5 rocket was destroyed 37 seconds after lift-off. The conversion of a 64-bit float into a 16-bit integer had overflowed in the navigation software.

## Question 5

We need $a, b, c > 0$, and each side strictly less than the sum of the other two.

```
Function isTriangle(a, b, c : integer) : boolean
Begin
   if (a > 0) and (b > 0) and (c > 0)
      and (a < b + c) and (b < a + c) and (c < a + b) then
      return TRUE
   else
      return FALSE
   endif
End
```

**Examples:** for $(3, 4, 5)$ the algorithm returns TRUE; for $(1, 2, 3)$ it returns FALSE because $3 = 1 + 2$ (flat triangle). **Complexity:** $O(1)$.

## Question 6

```
Function sequence(n : integer) : real
Variables u : real; i : integer
Begin
   u ← 1.0 / 12
   for i from 1 to n do
      u ← 13 * u - 1
   endfor
   return u
End
```

Complexity: $O(n)$.

**Important remark:** mathematically, the sequence is constant, since $13 \times \dfrac{1}{12} - 1 = \dfrac{1}{12}$. But $\dfrac{1}{12}$ cannot be represented exactly in binary: the initial error $\varepsilon$ is multiplied by 13 at each iteration and equals $13^n \varepsilon$ after $n$ iterations. After about fifteen iterations, the displayed result has nothing to do with $\dfrac{1}{12}$. This is a classic example of **numerical instability**.

## Question 7

We iterate Heron's method until two successive terms are close enough (relative criterion, precision `eps`, for example $10^{-12}$).

```
Function root(x, eps : real) : real
Variables u, v : real
Begin
   if x = 0 then return 0 endif
   u ← x / 2
   v ← (u * u + x) / (2 * u)
   while |v - u| > eps * v do
      u ← v
      v ← (u * u + x) / (2 * u)
   endwhile
   return v
End
```

**Justification:** this is Newton's method applied to $f(u) = u^2 - x$. From index 1 on, the sequence decreases towards $\sqrt x$ and convergence is quadratic: the number of correct digits roughly doubles at each iteration.

## Question 8

Between two integers, `/` is **integer division**.
- `Y = (1/2)*3`: `1/2 = 0`, so $Y = 0$.
- `Y = 1*3/2`: evaluation goes left to right, `3/2 = 1`, so $Y = 1$.
- `Y = 1*(3/2)`: `3/2 = 1`, so $Y = 1$.
- `Y = 1.0*3/2`: `1.0*3 = 3.0` (real), then `3.0/2 = 1.5`, so $Y = 1.5$.

If $Y$ is declared real, we get 0.0, 1.0, 1.0 and 1.5 respectively.

## Question 9

We keep only the last two terms ($U_0$ and $U_1$ are given; by default $U_0 = 0$ and $U_1 = 1$).

```
Function fibo(n : integer; u0, u1 : integer) : integer
Variables a, b, t, i : integer
Begin
   if n = 0 then return u0 endif
   a ← u0; b ← u1
   for i from 2 to n do
      t ← a + b
      a ← b
      b ← t
   endfor
   return b
End
```

The loop makes $n - 1$ constant-cost iterations: **$O(n)$** in time and $O(1)$ in memory. The naive recursive version is exponential.

## Question 10

In `double`, with $a = 10^{20}$, $b = -10^{20}$ and $c = 1$:
$$(a + b) + c = 0 + 1 = 1, \qquad a + (b + c) = 10^{20} + (-10^{20}) = 0,$$
because $-10^{20} + 1$ is rounded to $-10^{20}$: the 1 is “absorbed” by the 52-bit mantissa. The two results differ, so floating-point addition is not associative.

## Question 11

**Fast exponentiation:** use $x^n = (x^2)^{n/2}$ if $n$ is even, and $x^n = x \cdot x^{n-1}$ if $n$ is odd.

```
Function power(x : real; n : integer) : real
Variables r : real; m : integer
Begin
   if n < 0 then return 1 / power(x, -n) endif
   r ← 1; m ← n
   while m > 0 do
      if m mod 2 = 1 then r ← r * x endif
      x ← x * x
      m ← m div 2
   endwhile
   return r
End
```

Each pass through the loop halves $m$: there are $\lfloor \log_2 n \rfloor + 1$ passes, so the complexity is **$O(\ln n)$**. For example, $x^{13}$ needs only 4 passes instead of 12 multiplications.
