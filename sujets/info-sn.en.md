---
lang: en
ue: STI 1021
matiere: Computer science 1: introduction to algorithms
ecole: ENSPY · University of Yaoundé I
filiere: MSP · Level 1
type: sn
annee: 2025-2026
date: January 2026
duree: 3 h
citation: Simplicity is prerequisite for reliability.
auteur: Edsger W. Dijkstra, EWD 498 (1975)
---

# Sujet

## Question 1 — Algorithmic approach (1.75 pt)

Give the main steps for designing and implementing an algorithm.

## Question 2 — Comparing two reals (1 pt)

How do you compare two reals on a computer to check whether they are equal?

## Question 3 — Harmonic series (2 pts)

What are the difficulties in computing the harmonic series $\displaystyle H_n = \sum_{k=1}^{n} \frac1k$?

## Question 4 — Computing a sequence (0.5 pt)

Consider the sequence defined by $U_{n+1} = -1 + 13\,U_n$, with $U_0 = \dfrac{1}{12}$. Propose a program that returns $U_n$ for a given $n$.

## Question 5 — Collections (1.5 pt)

What are the three main families of collections (name, operating principle)?

## Question 6 — Multiplying reals (1 pt)

Give an example showing that multiplication is not associative on a computer.

## Question 7 — Complexity of data structures (2.25 pts)

Give the complexity of the listed operations for the structures below.

| Structure | Search | Insertion | Deletion |
|---|---|---|---|
| Binary search tree | | | |
| Hash table | | | |
| Sorted dynamic array | | | |

## Question 8 — Ranking by merit (2 pts)

Propose a method to rank students by merit using a linear-time sort, given that averages lie between 0 and 20 and have at most two decimal places.

## Question 9 — Cube root (3 pts)

Propose a function algorithm that computes the cube root of a given positive real $a$. For $a \neq 0$, this root is the limit of the sequence
$$U_{n+1} = \frac{2\,U_n}{3} + \frac{a}{3\,U_n^2}, \qquad U_0 = \frac a3.$$
The complexity analysis is not required.

## Question 10 — Word frequencies in a speech (2 pts)

We want to count how many times each word appears in the Head of State's speech. Propose a suitable data structure, the principle of the algorithm and its complexity.

## Question 11 — Problem: matchings (3 pts)

Consider a file containing words. Words $a$ and $b$ are said to be **matched** if an ending of $a$ is a beginning of $b$: in other words, $a$ is written $\alpha x$ and $b$ is written $x\beta$, where $x$ is a string of length at least 1. Examples (French words): (bobo, bonté), (vanité, têtu), (voiture, entrée), (mont, monture).

Propose the principle of an algorithm running in $O(n \ln n)$ that computes all pairs from an array of the $n$ words of the file. Estimate the complexity to prove that it is $O(n \ln n)$, and give, from the principle, a theoretical proof that it works correctly.

# Corrigé

## Question 1

1. **Problem analysis:** identify the data, the expected results and the constraints.
2. **Specification:** preconditions and postconditions.
3. **Design:** choose a method, split into sub-problems and choose the data structures.
4. **Writing** the algorithm in pseudo-code.
5. **Validation:** hand trace on examples, proof of termination and correctness.
6. **Complexity analysis** in time and memory.
7. **Programming, testing and maintenance.**

## Question 2

**Never** test `a == b` on reals: because of rounding errors, two mathematically equal computations often give different floats (for example, `0.1 + 0.2 == 0.3` is false). Compare the difference with a tolerance $\varepsilon$:
$$|a - b| \le \varepsilon \cdot \max(|a|, |b|) \quad \text{(relative tolerance)},$$
together with an absolute test $|a - b| \le \varepsilon_0$ when $a$ and $b$ are close to 0. Typically $\varepsilon \approx 10^{-9}$ to $10^{-12}$ in `double`.

## Question 3

- **Very slow divergence:** $H_n \approx \ln n + 0.5772$. Billions of terms are needed to reach only 22 or 23: a stopping rule such as “until the sum exceeds $M$” may take an enormous time.
- **Absorption:** when $\frac1k$ becomes smaller than half the gap between two floats near $H_k$, adding it no longer changes the sum. In `float`, the sum gets stuck around 15.4 (near $k \approx 2 \times 10^6$): it seems to converge although the series diverges.
- **Accumulation of rounding errors** over the $n$ additions.
- **Integer division trap:** if `k` is an integer, `1/k` is 0 as soon as $k \ge 2$. Write `1.0/k`.

**Remedies:** sum from $k = n$ down to $k = 1$ (small terms first), use Kahan compensated summation, or, for large $n$, use the approximation $H_n \approx \ln n + \gamma + \frac{1}{2n}$.

## Question 4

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

Complexity: $O(n)$. Mathematically $U_n = \dfrac{1}{12}$ for all $n$, but the rounding error on $\dfrac{1}{12}$ is multiplied by 13 at each step: the computed result diverges (numerical instability).

## Question 5

1. **Sequences (lists):** elements are stored in an order and located by their position (index). Examples: dynamic arrays, linked lists, and special cases such as stacks (LIFO) and queues (FIFO).
2. **Sets:** collection without duplicates and without positions. The key operation is the membership test (add, remove, “contains?”). Implementations: hash table or balanced tree.
3. **Dictionaries (associative arrays):** a set of **key → value** pairs, with access to the value through its key, each key being unique. Implementations: hash table or balanced tree.

## Question 6

In `double`, with $a = 10^{200}$, $b = 10^{200}$ and $c = 10^{-200}$:
$$(a \times b) \times c = (+\infty) \times 10^{-200} = +\infty, \qquad a \times (b \times c) = 10^{200} \times 1 = 10^{200}.$$
The product $a \times b = 10^{400}$ exceeds the largest representable value (about $1.8 \times 10^{308}$): there is an overflow in one order of evaluation and not in the other.

## Question 7

$n$ is the number of elements and $h$ the height of the tree.

| Structure | Search | Insertion | Deletion |
|---|---|---|---|
| Binary search tree | $O(h)$: $O(\log n)$ on average, $O(n)$ worst case | $O(h)$ | $O(h)$ |
| Hash table | $O(1)$ on average, $O(n)$ worst case | $O(1)$ on average | $O(1)$ on average |
| Sorted dynamic array | $O(\log n)$ by binary search | $O(n)$ (shifts) | $O(n)$ (shifts) |

If the tree is balanced (AVL, red-black tree), $h = O(\log n)$ in every case.

## Question 8

An average with two decimals between 0 and 20 corresponds to an **integer** $k = 100 \times m$ between 0 and 2000: there are only 2001 possible keys. Use a **counting sort**:
1. Create an array `C` of 2001 lists (or counters), initially empty.
2. For each student with average $m$, append the student to the list `C[round(100 * m)]`. Total cost $O(n)$.
3. Scan `C` from index 2000 down to index 0 and read the students in order: this gives the ranking by decreasing merit. Cost $O(n + 2001)$.

Total complexity: $O(n + K)$ with $K = 2001$ constant, that is **$O(n)$**. The sort is stable: ties keep their initial order, for example alphabetical order.

## Question 9

This is Newton's method applied to $f(u) = u^3 - a$:
$$u - \frac{u^3 - a}{3u^2} = \frac{2u}{3} + \frac{a}{3u^2}.$$

```
Function cubeRoot(a, eps : real) : real
Variables u, v : real
Begin
   if a = 0 then return 0 endif
   u ← a / 3
   v ← 2 * u / 3 + a / (3 * u * u)
   while |v - u| > eps * v do
      u ← v
      v ← 2 * u / 3 + a / (3 * u * u)
   endwhile
   return v
End
```

The test $a = 0$ avoids division by zero. The stopping rule is relative, with for example `eps` $= 10^{-12}$. Since $f$ is convex on $]0, +\infty[$, the sequence converges to $\sqrt[3]{a}$ for every $U_0 > 0$, decreasing from index 1 on.

## Question 10

**Structure:** a **dictionary implemented as a hash table**, mapping each word (the key) to its number of occurrences (the value).

**Principle:**
1. Split the text into words, ignoring punctuation and converting everything to lower case.
2. For each word $w$: if it is already in the table, do `table[w] ← table[w] + 1`, otherwise do `table[w] ← 1`.
3. Scan the table to display the (word, count) pairs. To get the most frequent words, then sort the $d$ distinct words by frequency.

**Complexity:** each access costs $O(L)$ on average, where $L$ is the length of the word (computing the hash). The total is $O(N \cdot L)$, that is **linear** in the size of the text ($N$ words). The optional final sort costs $O(d \log d)$. A balanced tree would give $O(N \log d)$.

## Question 11

**Restatement:** $a$ and $b$ are matched if and only if some non-empty suffix $s$ of $a$ is a prefix of $b$.

**Principle:**
1. **Sort** the array $T$ of the $n$ words in lexicographic order.
2. For each word $a$ and each of its non-empty suffixes $s$ (at most $L$ suffixes, where $L$ is the maximum word length):
   - find by **binary search** in $T$ the first index $i$ such that $T[i] \ge s$;
   - find by binary search the first index $j$ such that $T[j]$ no longer starts with $s$;
   - all the words $T[i..j-1]$ start with $s$: output the pairs $(a, T[k])$ for $i \le k < j$.
3. Remove any duplicates, if the same pair is found for two different suffixes.

**Proof of correctness:**
- In lexicographic order, all words starting with $s$ form a **contiguous block** of the sorted array: if $u \le v \le w$ and $u$ and $w$ start with $s$, then $v$ also starts with $s$. This block begins at the first word $\ge s$. The two binary searches therefore find exactly the words having $s$ as a prefix.
- If $(a, b)$ is a pair, then $b = x\beta$ with $x$ a suffix of $a$: $b$ lies in the block of $x$, and the pair is output when the suffix $x$ is processed.
- Conversely, every output pair satisfies the definition.

The algorithm is therefore correct and complete.

**Complexity:**
- Sorting costs $O(n \log n)$ comparisons, each in $O(L)$.
- There are $n \times L$ suffixes, with 2 binary searches of $O(\log n)$ comparisons each.

In total, $O(L \cdot n \log n)$. Since the length of a word is bounded by a constant (about thirty letters at most), we get **$O(n \ln n)$**, plus the time to write out the pairs found.
