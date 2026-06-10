// ============================================================
// Task Scheduling: Maximum Non-Overlapping Deliveries
// Brute-Force vs Greedy — Comparative Analysis
// ============================================================

// ─────────────────────────────────────────────
// BRUTE-FORCE: Try all subsets, pick largest valid one
// Time: O(2^n)  |  Space: O(2^n * n) for subset storage
// ─────────────────────────────────────────────
function bruteForce(tasks) {
  const n = tasks.length;
  let best = [];

  for (let mask = 0; mask < (1 << n); mask++) {
    const subset = [];
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(tasks[i]);
    }

    // Sort subset by start time and check for overlaps
    subset.sort((a, b) => a.start - b.start);
    let valid = true;
    for (let i = 1; i < subset.length; i++) {
      if (subset[i].start < subset[i - 1].end) {
        valid = false;
        break;
      }
    }

    if (valid && subset.length > best.length) best = subset;
  }

  return best;
}

// ─────────────────────────────────────────────
// GREEDY: Always pick the task that ends earliest
// Time: O(n log n)  |  Space: O(n)
// ─────────────────────────────────────────────
function greedy(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);
  const selected = [];
  let lastEnd = -Infinity;

  for (const task of sorted) {
    if (task.start >= lastEnd) {
      selected.push(task);
      lastEnd = task.end;
    }
  }

  return selected;
}

// ─────────────────────────────────────────────
// SAMPLE INPUT — validate correctness
// ─────────────────────────────────────────────
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

console.log("=== CORRECTNESS CHECK (n=6) ===");
const bfResult = bruteForce(tasks);
const grResult = greedy(tasks);

console.log("Brute-Force result:", bfResult);
console.log("Greedy result:     ", grResult);
console.log("Both return same count?", bfResult.length === grResult.length ? "YES ✓" : "NO ✗");

// ─────────────────────────────────────────────
// PERFORMANCE TEST — 10,000 random tasks
// ─────────────────────────────────────────────
function generateTasks(n, maxTime = 100000) {
  return Array.from({ length: n }, () => {
    const start = Math.floor(Math.random() * maxTime);
    const end = start + Math.floor(Math.random() * 100) + 1;
    return { start, end };
  });
}

const largeTasks = generateTasks(10000);

console.log("\n=== PERFORMANCE TEST (n=10,000) ===");

// Greedy on large input
let t0 = performance.now();
const grLarge = greedy(largeTasks);
let t1 = performance.now();
console.log(`Greedy:      ${(t1 - t0).toFixed(3)} ms | tasks selected: ${grLarge.length}`);

// Brute-force is O(2^n) — only safe for very small n
const tinyTasks = generateTasks(20);
console.log("\n=== BRUTE-FORCE LIMIT TEST (n=20) ===");
let t2 = performance.now();
const bfLarge = bruteForce(tinyTasks);
let t3 = performance.now();
console.log(`Brute-Force: ${(t3 - t2).toFixed(3)} ms | tasks selected: ${bfLarge.length}`);
console.log("(Brute-force on 10,000 tasks would take longer than the age of the universe — skipped)");

// ─────────────────────────────────────────────
// BONUS: EDGE CASE STRESS TESTS
// ─────────────────────────────────────────────
console.log("\n=== STRESS TESTS ===");

// Edge case 1: All tasks overlapping (only 1 should be selected)
const allOverlap = [
  { start: 1, end: 10 },
  { start: 2, end: 9 },
  { start: 3, end: 8 },
  { start: 4, end: 7 },
];
const aoGreedy = greedy(allOverlap);
const aoBrute = bruteForce(allOverlap);
console.log("\n[1] All Overlapping (expect count=1)");
console.log("  Greedy:", aoGreedy.length, "| Brute:", aoBrute.length, aoGreedy.length === aoBrute.length ? "✓" : "✗");

// Edge case 2: All non-overlapping (all should be selected)
const allSeparate = [
  { start: 1, end: 2 },
  { start: 3, end: 4 },
  { start: 5, end: 6 },
  { start: 7, end: 8 },
];
const asGreedy = greedy(allSeparate);
const asBrute = bruteForce(allSeparate);
console.log("\n[2] All Non-Overlapping (expect count=4)");
console.log("  Greedy:", asGreedy.length, "| Brute:", asBrute.length, asGreedy.length === asBrute.length ? "✓" : "✗");

// Edge case 3: Same start or end times
const sameTimes = [
  { start: 1, end: 3 },
  { start: 1, end: 3 }, // duplicate
  { start: 3, end: 5 }, // starts exactly when previous ends
  { start: 3, end: 6 },
  { start: 5, end: 8 },
];
const stGreedy = greedy(sameTimes);
const stBrute = bruteForce(sameTimes);
console.log("\n[3] Same Start/End Times");
console.log("  Greedy:", stGreedy.length, "| Brute:", stBrute.length, stGreedy.length === stBrute.length ? "✓" : "✗");
console.log("  Greedy selected:", JSON.stringify(stGreedy));

// Edge case 4: Large all-non-overlapping — greedy should scale fine
const bigSeparate = generateTasks(10000, 1000000).sort((a, b) => a.start - b.start).map((t, i) => ({
  start: i * 200,
  end: i * 200 + 100,
}));
let t4 = performance.now();
greedy(bigSeparate);
let t5 = performance.now();
console.log("\n[4] 10,000 Non-Overlapping Tasks — Greedy timing:", (t5 - t4).toFixed(3), "ms");
