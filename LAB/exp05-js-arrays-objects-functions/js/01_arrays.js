/**
 * Lab Experiment 05 - Program 1: JavaScript Arrays
 * Demonstrates creation, mutation, slicing/splicing, higher-order array methods,
 * destructuring, and spread syntax.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Exp05Arrays = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function runArraysDemo() {
    const logs = [];
    const log = (title, value) => {
      const formatted = typeof value === 'string' ? value : JSON.stringify(value);
      logs.push(`${title}: ${formatted}`);
    };

    // 1. Array creation and indexing
    const scores = [72, 85, 91, 64, 78];
    log('Initial scores', scores);
    log('First & Last element', `${scores[0]} and ${scores[scores.length - 1]}`);

    // 2. Adding and removing elements (mutating methods)
    const queue = ['HTML', 'CSS'];
    queue.push('JavaScript'); // add to end
    queue.unshift('Git'); // add to start
    log('After push & unshift', queue);
    const removedLast = queue.pop();
    const removedFirst = queue.shift();
    log('Removed (pop / shift)', `${removedLast} / ${removedFirst}`);
    log('Remaining queue', queue);

    // 3. slice (non-mutating) vs splice (mutating)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const q1 = months.slice(0, 3);
    log('slice(0, 3) [original unchanged]', { q1, months });

    const editable = [...months];
    const removed = editable.splice(2, 1, 'March');
    log('splice(2, 1, "March") [mutated]', { removed, editable });

    // 4. Higher-order methods: map, filter, reduce, find, some, every
    const curvedScores = scores.map((s) => Math.min(100, s + 5));
    log('map (+5 curve)', curvedScores);

    const distinctions = scores.filter((s) => s >= 80);
    log('filter (>= 80)', distinctions);

    const total = scores.reduce((sum, s) => sum + s, 0);
    const average = Number((total / scores.length).toFixed(2));
    log('reduce (total & average)', { total, average });

    const firstTop = scores.find((s) => s > 85);
    const hasLowScore = scores.some((s) => s < 70);
    const allPassed = scores.every((s) => s >= 40);
    log('find (>85) / some (<70) / every (>=40)', { firstTop, hasLowScore, allPassed });

    // 5. Non-mutating sort using spread copy
    const sortedDesc = [...scores].sort((a, b) => b - a);
    log('Sorted descending (copy)', sortedDesc);
    log('Original scores preserved', scores);

    // 6. Array destructuring & spread merging
    const [top1, top2, ...restScores] = sortedDesc;
    log('Destructuring [top1, top2, ...rest]', { top1, top2, restScores });

    return {
      logs,
      summary: {
        initialCount: scores.length,
        average,
        highest: sortedDesc[0],
        distinctionCount: distinctions.length
      }
    };
  }

  return { runArraysDemo };
});

if (typeof require === 'function' && require.main === module) {
  const { logs } = module.exports.runArraysDemo();
  console.log('=== Program 1: JavaScript Arrays ===');
  logs.forEach((line) => console.log(line));
}
