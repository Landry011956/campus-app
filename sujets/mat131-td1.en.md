---
lang: en
ue: MAT 131
matiere: Introduction to computer science
ecole: Faculty of Science · University of Douala
filiere: Mathematics · Bachelor year 1
type: td
num: 1
titre: Encoding, logic, architecture and algorithms
annee: 2026-2027
citation: We can only see a short distance ahead, but we can see plenty there that needs to be done.
auteur: Alan Turing, Computing Machinery and Intelligence (1950)
---

# Sujet

**Goals:** change bases, encode integers and reals, simplify a Boolean expression, reason about memory and data rates, write and trace algorithms, estimate their complexity.

## Exercise 1 — Changing bases

1. Convert $203$ to binary, octal and hexadecimal.
2. Convert $3\text{F}_{16}$ and $1010.011_2$ to decimal.
3. Convert $0.375$ to binary.

## Exercise 2 — Two's complement

1. Encode $-77$ in two's complement on 8 bits. Check.
2. Which integer does $11100110$ represent in two's complement on 8 bits?
3. We compute $100 + 50$ on 8-bit signed integers. What result does the machine get? Explain.

## Exercise 3 — Floating point

Encode $-10.25$ in IEEE 754 single precision; give the result in hexadecimal.

## Exercise 4 — Boolean algebra

1. Simplify $F = \bar a\,b\,c + a\,b\,c + a\,\bar b\,c$.
2. Show how to obtain $\bar a$, then $a \cdot b$, using only NAND gates.
3. Write the truth table of the **majority** function $M(a, b, c)$, equal to 1 when at least two inputs are 1, and give a simplified expression.

## Exercise 5 — Memory, clock and data rate

1. A processor has a 16-bit address bus. How much memory can it address (one byte per address)?
2. What is the length of one clock cycle at 3.2 GHz?
3. How long does it take to download a 2 GB file over a 20 Mbit/s connection?

## Exercise 6 — Reading an algorithm

```
Read(n)
s ← 0
i ← 1
While i ≤ n Do
    s ← s + i * i
    i ← i + 2
EndWhile
Write(s)
```

1. Trace it for $n = 7$.
2. What does this algorithm compute? How many iterations does it make as a function of $n$?

## Exercise 7 — Writing an algorithm

1. Write an algorithm that reads an integer $n \ge 0$ and displays the integer obtained by reversing its digits (for example $2026$ gives $6202$).
2. Deduce an algorithm that tests whether $n$ is a palindrome.

## Exercise 8 — Binary search

We search for $x = 23$ in the sorted array `T = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` (indices 1 to 10). Give the successive values of `deb` (start), `fin` (end) and `mil` (middle), and the number of comparisons. At most how many would be needed for an array of $1{,}000$ elements?

## Exercise 9 — Bubble sort

Trace bubble sort on `[5, 1, 4, 2, 8]` (one pass = one full sweep swapping adjacent elements that are out of order). How many passes are needed?

## Exercise 10 — Python: perfect numbers

An integer $n \ge 2$ is **perfect** if it equals the sum of its proper divisors ($6 = 1 + 2 + 3$).

1. Write a Python function `somme_diviseurs(n)` that returns the sum of the proper divisors of $n$, testing divisors up to $\sqrt n$.
2. Deduce the list of perfect numbers below $10{,}000$, and give the complexity of the search.

# Corrigé

## Exercise 1 — Changing bases

**1.** $203 = 128 + 64 + 8 + 2 + 1$, so $203 = 11001011_2$.

- Groups of 3 bits: $011\,|\,001\,|\,011 \to 313_8$.
- Groups of 4 bits: $1100\,|\,1011 \to \text{CB}_{16}$.
- Check: $12 \times 16 + 11 = 203$.

**2.** $3\text{F}_{16} = 3 \times 16 + 15 = 63$. And $1010.011_2 = 8 + 2 + \frac14 + \frac18 = 10.375$.

**3.** $0.375 \times 2 = 0.75 \to 0$; $0.75 \times 2 = 1.5 \to 1$; $0.5 \times 2 = 1 \to 1$. So $0.375 = 0.011_2$.

## Exercise 2 — Two's complement

**1.** $77 = 01001101$; invert: $10110010$; add 1: $\boxed{10110011}$. Check: $-128 + 32 + 16 + 2 + 1 = -77$.

**2.** The leftmost bit is 1, so the number is negative: $-128 + 64 + 32 + 4 + 2 = -26$.

**3.** $150$ exceeds $127$, the largest representable integer: this is an **overflow**. The machine gets $10010110$, read as $-128 + 16 + 4 + 2 = -106$ (that is, $150 - 256$).

## Exercise 3 — Floating point

$10.25 = 1010.01_2 = 1.01001 \times 2^3$.

- Sign: $s = 1$.
- Stored exponent: $3 + 127 = 130 = 10000010_2$.
- Mantissa: $01001$ followed by 18 zeros.

Result: $1\,|\,10000010\,|\,0100100\dots0$; grouping by 4: $1100\ 0001\ 0010\ 0100\ 0000\dots$, so $\boxed{\text{C}1240000_{16}}$.

## Exercise 4 — Boolean algebra

**1.** Factor $b\,c$ out of the first two terms:

$$F = b\,c\,(\bar a + a) + a\,\bar b\,c = b\,c + a\,\bar b\,c = c\,(b + a\,\bar b) = c\,(a + b),$$

using the identity $b + \bar b\,a = b + a$.

**2.** $\bar a = \text{NAND}(a, a)$ since $\overline{a \cdot a} = \bar a$. Then $a \cdot b = \overline{\overline{a \cdot b}} = \text{NAND}\big(\text{NAND}(a, b), \text{NAND}(a, b)\big)$.

**3.** $M$ equals 1 on rows $011$, $101$, $110$ and $111$:

| $a$ | $b$ | $c$ | $M$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Grouping each minterm with $a\,b\,c$: $M = a\,b + a\,c + b\,c$.

## Exercise 5 — Memory, clock and data rate

**1.** $2^{16} = 65{,}536$ bytes, i.e. $64$ KiB.

**2.** $T = \dfrac{1}{3.2 \times 10^9} \approx 3.1 \times 10^{-10}$ s, about $0.31$ ns.

**3.** $2$ GB $= 2 \times 10^9 \times 8 = 1.6 \times 10^{10}$ bits. Time: $\dfrac{1.6 \times 10^{10}}{2 \times 10^7} = 800$ s, i.e. **13 min 20 s**.

## Exercise 6 — Reading an algorithm

**1.** Trace for $n = 7$:

| Iteration | $i$ before | $s$ after |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 3 | 10 |
| 3 | 5 | 35 |
| 4 | 7 | 84 |

Then $i = 9 > 7$: it displays $84$.

**2.** The algorithm computes the sum of the squares of the **odd** integers up to $n$: $1^2 + 3^2 + 5^2 + 7^2 = 84$. The loop runs $\left\lceil \frac n2 \right\rceil$ times.

## Exercise 7 — Writing an algorithm

**1.** Remove the last digit with `mod 10` and append it on the right of the result:

```
Read(n)
r ← 0
While n > 0 Do
    r ← r * 10 + n mod 10
    n ← n div 10
EndWhile
Write(r)
```

For $n = 2026$: $r$ takes the values $6$, $62$, $620$, $6202$.

**2.** Keep a copy $m$ of $n$, compute $r$ as above, then: `If r = m Then Write("palindrome") Else Write("no") EndIf`.

## Exercise 8 — Binary search

| Step | `deb` | `fin` | `mil` | `T[mil]` | Decision |
|---|---|---|---|---|---|
| 1 | 1 | 10 | 5 | 16 | $16 < 23$: `deb ← 6` |
| 2 | 6 | 10 | 8 | 56 | $56 > 23$: `fin ← 7` |
| 3 | 6 | 7 | 6 | 23 | found |

Three comparisons are enough. For $1{,}000$ elements, at most $10$ are needed, since $2^{10} = 1{,}024 \ge 1{,}000$.

## Exercise 9 — Bubble sort

- Pass 1: $[1, 5, 4, 2, 8] \to [1, 4, 5, 2, 8] \to [1, 4, 2, 5, 8]$; the $8$ is in place.
- Pass 2: $[1, 2, 4, 5, 8]$ (a single swap: $4$ and $2$).
- Pass 3: no swap, we stop.

So **3 passes** are needed, the last one only confirming that the array is sorted.

## Exercise 10 — Python: perfect numbers

**1.** If $d$ divides $n$ with $d \le \sqrt n$, then $n / d$ is also a divisor:

```python
def somme_diviseurs(n):
    s = 1                      # 1 always divides n (n >= 2)
    d = 2
    while d * d <= n:
        if n % d == 0:
            s = s + d
            if d != n // d:    # do not count the square root twice
                s = s + n // d
        d = d + 1
    return s
```

**2.**

```python
parfaits = [n for n in range(2, 10000) if somme_diviseurs(n) == n]
print(parfaits)    # [6, 28, 496, 8128]
```

Each call costs $O(\sqrt n)$; for all $n < N$, the search costs $O(N\sqrt N)$, about $10^6$ operations for $N = 10^4$.
