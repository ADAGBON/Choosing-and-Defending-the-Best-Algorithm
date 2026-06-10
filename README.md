# Choosing and Defending the Best Algorithm
### Maximum Non-Overlapping Task Scheduling — Brute-Force vs Greedy

---

## Problem Statement

A delivery platform needs to assign the **maximum number of non-overlapping delivery tasks** to a single driver. Each task has a `start` and `end` time. Two tasks overlap if one begins before the other finishes.

The team evaluated two candidate algorithms:

- **Brute-Force** — explores every possible subset of tasks
- **Greedy** — always picks the task that ends earliest

---

## How to Run

```bash
node solution.js
```

Requires Node.js v16+ (uses `performance.now()` and ES2020 syntax).

---

## Sample Input

```js
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];
```

**Both algorithms return the same correct answer:**

```
[1,3] → [4,6] → [6,7] → [8,10]   (4 tasks)
```

---

## Algorithm Breakdown

### Brute-Force

Generates every possible subset using a bitmask, checks each one for overlaps, and keeps the largest valid subset.

```
Time:  O(2^n)
Space: O(2^n)
```

Safe to use only when `n ≤ ~20`. Beyond that, execution time becomes impractical.

---

### Greedy

Sorts tasks by end time, then walks the list once — selecting any task that starts at or after the previously selected task ends.

```
Time:  O(n log n)   ← dominated by the sort
Space: O(n)
```

Provably optimal for this class of problem (classical exchange-argument proof).

---

## Performance Results

| Algorithm | Input size (n) | Time |
|---|---|---|
| Greedy | 10,000 | ~3 ms |
| Brute-Force | 20 | ~500 ms |
| Brute-Force | 10,000 | computationally impossible |

---

## Comparison

| Criterion | Brute-Force | Greedy |
|---|---|---|
| Time complexity | O(2^n) | O(n log n) |
| Space complexity | O(2^n) | O(n) |
| Correct for this problem | Yes | Yes |
| Scales to 10,000+ tasks | No | Yes |
| Easy to maintain | No | Yes |

**Speed:** Greedy handles 10,000 tasks in under 3 ms. Brute-force takes 500 ms on just 20 tasks.

**Maintainability:** The greedy selection loop is four lines of code. Brute-force uses bitmask enumeration and nested loops, making it harder to read and adapt.

**Memory:** Brute-force must hold up to 2^n subsets in memory simultaneously. Greedy uses linear space — as efficient as possible.

---

## Recommendation

**Use the Greedy algorithm** for the production delivery platform.

It is fast enough for real-time use, uses minimal memory, is easy to understand and maintain, and is mathematically proven to return the optimal result for this specific problem.

**When brute-force is still relevant:**

- As a correctness baseline when validating a new heuristic on small inputs.
- When the problem changes to a variant where greedy is no longer optimal — for example, **weighted job scheduling** (where each task has a profit value), which requires dynamic programming or exhaustive search instead.

---

## Edge Case Results

| Scenario | Greedy | Brute-Force |
|---|---|---|
| All tasks overlapping | 1 (correct) | 1 (correct) |
| All tasks non-overlapping | 4 (correct) | 4 (correct) |
| Duplicate start/end times | 3 (correct) | 3 (correct) |
| 10,000 non-overlapping | ~1 ms | not feasible |

The greedy algorithm handles all edge cases correctly and scales without issue.

---

## File Structure

```
.
└── solution.js   — both implementations, performance tests, and edge case stress tests
└── README.md     — this file
```
