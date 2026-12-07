---
lang: en
ue: STI 1021
matiere: Computer science 1: introduction to algorithms
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: rat
annee: 2025-2026
duree: 3 h
citation: We can only see a short distance ahead, but we can see plenty there that needs to be done.
auteur: Alan Turing, Computing Machinery and Intelligence (1950)
---

# Sujet

## Exercise 1 — Course questions and algorithms (10.25 pts)

a) State the main steps in writing an algorithm. *(1 pt)*
b) Consider the sequence $U_{n+1} = -1 + (p + 1)\,U_n$, with $U_0 = \dfrac{1.0}{p}$, where $p$ is a positive integer. Propose an algorithm computing $U_n$ as a function of $n$ and give its complexity. *(1 pt)*
c) Three **integers** are given, supposed to be the sides of a triangle. Write an algorithm that tells whether they really form a triangle and whether it is isosceles. Three reals represent a triangle if and only if they are all strictly positive and the sum of any two of them is always strictly greater than the third. *(3 pts)*
d) What are the difficulties in computing the harmonic series $\displaystyle\sum_{k=1}^{n} \frac1k$? *(2 pts)*
e) Give an algorithm that computes $a \times b$ in $O(\ln(\max(a, b)))$, where $a$ and $b$ are natural numbers, assuming the only available operations are comparisons, assignments, halving, doubling and modulo 2. *(2 pts)*
f) Give an example showing that addition is not associative on a computer. *(0.75 pt)*
g) Define the complexity of a problem. *(0.5 pt)*

## Exercise 2 — Natural language processing (3 pts)

We have a dictionary of $N$ words and a misspelt word $m$, and we want to find the correct word in the dictionary. A typing error can be of three kinds: substitution (one character typed instead of another), insertion (one extra character) or deletion (one missing character). We assume only one error is made per misspelt word.

In this problem, the only source of error considered is the **insertion** of one extra character somewhere in the word $m$. Propose **the principle** of an efficient algorithm to find the correct word, and give its complexity.

## Exercise 3 — Cutting bars (2 pts)

We want to cut the bars of an order from a stock of bars of given lengths.
- The stock is a set of pairs $(n_i, l_i)$: $n_i$ is the number of bars of length $l_i$.
- The order is a set of pairs $(n_j, l_j)$: $n_j$ is the number of ordered bars of length $l_j$.
- As soon as a stock bar has a length less than or equal to a threshold $l_m$, it can no longer be used: it is waste.
- Each cut loses a length equal to the thickness $e$ of the saw.

We want to write a program that performs this cutting. Propose suitable data structures to store the stock and the order, given the chosen heuristic.

## Exercise 4 — Complexities (5.25 pts)

1. Complete the following table of sorting algorithms. *(2.25 pts: 0.5 pt per correct row, 0.25 pt with one error, 0 pt with two errors or more.)*

| Sort | Average complexity | Best case | Worst case |
|---|---|---|---|
| Merge | | | |
| Insertion | | | |
| Bucket | | | |

2. Complete the table of complexities of collections. *(0.25 pt × 12 = 3 pts)*

| Structure | Search | Arbitrary insertion | Arbitrary deletion |
|---|---|---|---|
| Sorted dynamic array | | | |
| Binary search tree | | | |
| Hash table | | | |
| Doubly linked list | | | |

# Corrigé

## Exercise 1

**a)** The steps are as follows.
   1. Analyse the problem: data, results and constraints.
   2. Specify the algorithm (preconditions, postconditions).
   3. Design the method and choose the data structures.
   4. Write the algorithm: variable declarations, then body in pseudo-code.
   5. Check it with a trace on examples, then prove its termination and correctness.
   6. Evaluate its complexity.
   7. Translate it into a language and test it.

**b)**
```
Function sequence(n, p : integer) : real
Variables u : real; i : integer
Begin
   u ← 1.0 / p
   for i from 1 to n do
      u ← -1 + (p + 1) * u
   endfor
   return u
End
```

Complexity: **$O(n)$** in time, $O(1)$ in memory.

*Remark:* mathematically, the sequence is constant, equal to $\dfrac1p$, since $(p + 1) \cdot \dfrac1p - 1 = \dfrac1p$. But if $\dfrac1p$ is not exactly representable (for example for $p = 3$ or $p = 10$), the rounding error is multiplied by $p + 1$ at each step: the computation diverges (numerical instability).

**c)**
```
Procedure triangle(a, b, c : integer)
Begin
   if (a > 0) and (b > 0) and (c > 0)
      and (a + b > c) and (a + c > b) and (b + c > a) then
      if (a = b) or (b = c) or (a = c) then
         write("isosceles triangle")
      else
         write("non-isosceles triangle")
      endif
   else
      write("not a triangle")
   endif
End
```

**Examples:** $(5, 5, 8)$ is isosceles; $(3, 4, 5)$ is a non-isosceles triangle; $(1, 2, 3)$ is not a triangle. An equilateral triangle is also isosceles. Complexity: $O(1)$.

**d)**
   - The series diverges very slowly ($H_n \approx \ln n + 0.577$).
   - **Absorption:** as soon as $\frac1k$ is less than half the gap between two floats near the sum, it changes nothing. The computed sum stalls: in `float`, it gets stuck around 15.4.
   - Rounding errors accumulate.
   - Integer division trap: `1/k` is 0 if `k` is an integer; write `1.0/k`.

**Remedies:** add the small terms first (from $k = n$ down to $1$), use Kahan summation, or use $H_n \approx \ln n + \gamma + \frac{1}{2n}$.

**e)** Use **Russian peasant multiplication**. It relies on $a \times b = (2a) \times \frac b2$ if $b$ is even, and $a \times b = a + a \times (b - 1)$ if $b$ is odd.

```
Function product(a, b : integer) : integer
Variables r : integer
Begin
   r ← 0
   while b > 0 do
      if b mod 2 = 1 then r ← r + a endif
      a ← a * 2
      b ← b div 2
   endwhile
   return r
End
```

The invariant $r + a \times b = a_0 \times b_0$ holds at each step, and the loop stops when $b = 0$: then $r = a_0 b_0$. There are $\lfloor \log_2 b \rfloor + 1$ passes, so the complexity is **$O(\ln b) \subset O(\ln \max(a, b))$**. One can also swap $a$ and $b$ so that the loop runs on the smaller of the two. *Adding to the accumulator is still needed: it is implicitly allowed.*

**f)** In `double`, with $a = 10^{20}$, $b = -10^{20}$ and $c = 1$: $(a + b) + c = 1$, whereas $a + (b + c) = 0$, because $-10^{20} + 1$ is rounded to $-10^{20}$.

**g)** The **complexity of a problem** is the worst-case complexity of the best possible algorithm that solves it. It is a lower bound valid for all algorithms. For example, sorting $n$ elements by comparisons is a $\Theta(n \log n)$ problem: no comparison sort does better, and merge sort reaches this bound.

## Exercise 2

The correct word $w$ is obtained by **deleting one character** from $m$; so it has length $L - 1$, where $L = |m|$.

**Principle:**
1. *Preprocessing*, done once: store the $N$ dictionary words in a **hash table**, which costs $O(N \cdot \ell)$ where $\ell$ is the average word length.
2. *Query:* for $i = 1, \dots, L$, build $m_i$, the word $m$ without its $i$-th character, then test whether $m_i$ is in the table. The first $m_i$ found is the correct word. All candidates can be collected if there are several.

**Complexity of a query:** $L$ candidates, each built and hashed in $O(L)$, that is **$O(L^2)$**, independently of $N$. Identical candidates (doubled letters) can be skipped.

*Variant without hashing:* compare $m$ with each dictionary word of length $L - 1$ using two indices, allowing a single skip. This costs $O(N \cdot L)$: correct, but less efficient.

## Exercise 3

**Chosen heuristic:** best fit decreasing. First cut the longest ordered bars. For each one, take from the stock the **smallest sufficient bar**, that is of length $\ge l_j + e$, to limit offcuts.

**Data structures:**
- **Order:** array of pairs $(n_j, l_j)$ **sorted by decreasing length**, or a priority queue (max-heap) on $l_j$. Bars are processed one by one, decrementing $n_j$.
- **Stock:** **balanced binary search tree** (ordered map, like `TreeMap` in Java), whose keys are lengths and values the number of bars of that length. The key operation, “smallest length $\ge l_j + e$”, costs $O(\log n)$. Insertions and deletions also cost $O(\log n)$.

**Processing one cut:**
1. Remove the chosen bar, of length $l$, from the stock.
2. Compute the remainder $r = l - l_j - e$.
3. If $r > l_m$, put a bar of length $r$ back in the tree; otherwise count it as waste.

The total complexity is $O(P \log S)$, where $P$ is the number of ordered pieces and $S$ the size of the stock. A sorted array would require $O(S)$ shifts every time an offcut is put back.

## Exercise 4

**1. Sorting**

| Sort | Average complexity | Best case | Worst case |
|---|---|---|---|
| Merge | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ |
| Insertion | $O(n^2)$ | $O(n)$ (array already sorted) | $O(n^2)$ (array sorted in reverse) |
| Bucket | $O(n + k)$, that is $O(n)$ for uniform keys | $O(n + k)$ | $O(n^2)$ (all keys in the same bucket) |

Here $k$ is the number of buckets. If “paquet” in the original French paper means heapsort (*tas*), all three cases are $O(n \log n)$.

**2. Collections**

| Structure | Search | Arbitrary insertion | Arbitrary deletion |
|---|---|---|---|
| Sorted dynamic array | $O(\log n)$ (binary search) | $O(n)$ (shifts) | $O(n)$ (shifts) |
| Binary search tree | $O(\log n)$ on average, $O(n)$ worst case | $O(\log n)$ on average, $O(n)$ worst case | $O(\log n)$ on average, $O(n)$ worst case |
| Hash table | $O(1)$ on average, $O(n)$ worst case | $O(1)$ on average | $O(1)$ on average |
| Doubly linked list | $O(n)$ | $O(1)$ if the position is known | $O(1)$ if the node is known |

For the list, if the position must first be searched for, insertion and deletion cost $O(n)$.
