---
lang: en
ue: MAT 131
matiere: Introduction to computer science
ecole: Faculty of Science · University of Douala
filiere: Mathematics · Bachelor year 1
type: cours
titre: Semester essentials
annee: 2026-2027
citation: We can only see a short distance ahead, but we can see plenty there that needs to be done.
auteur: Alan Turing, Computing Machinery and Intelligence (1950)
---

# Sujet

**How to use this summary:** it covers the eight chapters of the course (data representation, logic, architecture, systems, algorithms, Python) with the methods to master. Then practise with tutorial sheet no. 1.

## 1. Computing and information

- **Computer science** (*informatique*, a word coined by Philippe Dreyfus in 1962) is the science of processing information automatically.
- **Hardware**: processor, memory, disks. **Software**: programs.
- An **algorithm** is a finite sequence of unambiguous operations that solves a problem; a **program** is its translation into a language the machine understands.
- Milestones: Pascal's calculator (1642), Babbage's analytical engine (1834), Boolean algebra (1854), Turing machine (1936), stored-program computer (1945), transistor (1947), microprocessor (1971), Web (1989–1991).

## 2. Representing information

- A **bit** is 0 or 1; a **byte** holds 8 bits, i.e. $2^8 = 256$ values. With $n$ bits we encode $2^n$ values.
- Prefixes: $1$ kB $= 10^3$ bytes but $1$ KiB $= 2^{10} = 1\,024$ bytes; likewise MB/MiB, GB/GiB.
- **Base $b$ to base 10:** $(a_{n-1} \dots a_1 a_0)_b = a_{n-1} b^{n-1} + \dots + a_1 b + a_0$. Example: $101101_2 = 32 + 8 + 4 + 1 = 45$.
- **Base 10 to base $b$:** repeated division by $b$; read the remainders **from last to first**. Fractional part: repeated multiplication by $b$, keeping the integer parts. $0.1$ has no finite binary expansion, hence `0.1 + 0.2 == 0.3` is false in Python.
- **Binary to octal / hexadecimal:** group the bits by 3 (octal) or by 4 (hexadecimal) from the right: $101101_2 = 55_8 = 2\text{D}_{16}$.
- **Signed integers in two's complement on $n$ bits:** invert the bits then add 1. The leftmost bit weighs $-2^{n-1}$; the range is $-2^{n-1}$ to $2^{n-1} - 1$ ($-128$ to $127$ on 8 bits). Beyond it: **overflow** ($127 + 1$ gives $-128$).
- **IEEE 754 reals:** $x = (-1)^s \times 1.m \times 2^e$. Single precision: 1 sign bit, 8 exponent bits stored as $e + 127$, 23 mantissa bits (the leading "1." is not stored). Double precision: 11 exponent bits (bias 1023), 52 mantissa bits. Never test `a == b` on reals; test $|a - b| < \varepsilon$.
- **Characters:** ASCII on 7 bits (`'A'` = 65, `'a'` = 97, `'0'` = 48); Unicode encoded in UTF-8 on 1 to 4 bytes. **Images:** RGB pixels on 3 bytes. **Sound:** samples (44,100 per second on a CD, 16 bits each).

## 3. Logic and Boolean algebra

| Operator | Notation | Equals 1 when |
|---|---|---|
| NOT | $\bar a$ | $a = 0$ |
| AND | $a \cdot b$ | $a = b = 1$ |
| OR | $a + b$ | at least one is 1 |
| XOR | $a \oplus b$ | exactly one is 1 |
| NAND, NOR | $\overline{a \cdot b}$, $\overline{a + b}$ | negations of AND and OR |

- **Useful laws:** $a + \bar a = 1$, $a \cdot \bar a = 0$, absorption $a + a b = a$, identity $a + \bar a b = a + b$, distributivity $a + bc = (a + b)(a + c)$ (true in logic, false for real numbers).
- **De Morgan:** $\overline{a \cdot b} = \bar a + \bar b$ and $\overline{a + b} = \bar a \cdot \bar b$.
- **Canonical form:** a sum of minterms, one for each row where $F = 1$, then simplify (algebra or Karnaugh map).
- NAND and NOR are **universal**. The **half adder** gives $S = a \oplus b$ and the carry $R = a \cdot b$.

## 4. Computer architecture

- **Von Neumann model:** program and data share the same memory; the processor (control unit + arithmetic and logic unit + registers) reads them through **buses**.
- **Instruction cycle:** fetch, decode, execute, update the program counter. At 3 GHz, the clock ticks $3 \times 10^9$ times per second.
- **Memory hierarchy:** registers, caches, RAM (volatile), SSD, hard disk: bigger, slower and cheaper as you go down. With $k$ address bits, you can address $2^k$ bytes (4 GiB for 32 bits).
- The processor only runs its **machine language**; assembly is its readable form; Python and C are translated into it.

## 5. Software, operating systems and networks

- System software (operating system, drivers), application software, development tools. Proprietary or free licences.
- The **operating system** shares the processor between processes and manages memory, files, devices and security.
- **Absolute** and **relative** paths; Linux commands: `pwd`, `ls`, `cd`, `mkdir`, `cp`, `mv`, `rm`.
- **Networks:** IP address (IPv4 on 32 bits, IPv6 on 128 bits), packets, routers, TCP/IP; DNS turns a name into an IP address. Data rates are in **bits** per second: 1 byte = 8 bits.

## 6. Algorithm basics

- **Variables and types:** integer, real, Boolean, character, string. `17 div 5 = 3` and `17 mod 5 = 2`.
- **Assignment** $x \leftarrow x + 1$: evaluate the right-hand side, then store it on the left. To swap $a$ and $b$, you need a temporary variable.
- **Conditional:** `If … Then … Else … EndIf`.
- **Loops:** `For` (known number of iterations), `While` (0 or more), `Repeat … Until` (at least 1). A sum starts at 0, a product at 1.
- **Pitfalls:** infinite loop, uninitialised variable, off-by-one bounds.

## 7. Arrays, functions and classic algorithms

- **Arrays** `T[1..n]`, **matrices** `M[i, j]` traversed with two nested loops; matrix product with three loops: $c_{ij} = \sum_k a_{ik} b_{kj}$.
- A **function** returns a value, a **procedure** performs an action. Pass **by value** (copy) or **by reference** (the caller's variable is modified).
- **Recursion:** a function that calls itself, always with a **base case**.
- **Linear search:** at worst $n$ comparisons. **Binary search** (sorted array): at most about $\log_2 n$ comparisons, i.e. 20 for a million elements.
- **Sorting:** selection and bubble sort in about $n^2/2$ comparisons; merge sort and quicksort in $n \log_2 n$.

## 8. From algorithm to program: Python

- Direct translation: `x = 5`, `if … elif … else`, `for i in range(1, n + 1)`, `while`, `def f(x): … return …`.
- **Indentation** delimits blocks. `//` is integer division, `%` the remainder.
- **Complexity:** count operations as a function of the input size $n$: $O(n)$ for a single loop, $O(n^2)$ for two nested loops, $O(\log n)$ for binary search.
