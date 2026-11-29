/**
 * Lab Experiment 05 - Program 3: JavaScript Functions
 * Demonstrates declarations, expressions, arrow functions, default & rest params,
 * higher-order functions (callbacks), and closures.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Exp05Functions = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // 1. Function declaration (hoisted within its scope)
  function calculatePercentage(obtained, total = 100) {
    if (total <= 0) return 0;
    return Number(((obtained / total) * 100).toFixed(2));
  }

  // 2. Function expression
  const getGrade = function (pct) {
    if (pct >= 90) return 'A+';
    if (pct >= 75) return 'A';
    if (pct >= 60) return 'B';
    if (pct >= 40) return 'C';
    return 'F';
  };

  // 3. Arrow function with rest parameters
  const sumAll = (...numbers) => numbers.reduce((acc, n) => acc + n, 0);

  // 4. Higher-order function accepting a callback transformer
  function processMarks(marksList, transformer) {
    return marksList.map((mark, index) => transformer(mark, index));
  }

  // 5. Closure factory: retains private configuration & state
  function createGradeEvaluator(passMark = 40) {
    let evaluatedCount = 0;

    return function evaluate(name, score) {
      evaluatedCount += 1;
      const status = score >= passMark ? 'Pass' : 'Fail';
      return {
        evaluationNumber: evaluatedCount,
        name,
        score,
        grade: getGrade(score),
        status
      };
    };
  }

  function runFunctionsDemo() {
    const logs = [];
    const log = (title, value) => {
      const formatted = typeof value === 'string' ? value : JSON.stringify(value);
      logs.push(`${title}: ${formatted}`);
    };

    log('Declaration + default param (420/500)', `${calculatePercentage(420, 500)}%`);
    log('Declaration with default total=100 (88)', `${calculatePercentage(88)}%`);
    log('Function expression grade(88)', getGrade(88));
    log('Arrow + rest params sumAll(10, 20, 30, 40)', sumAll(10, 20, 30, 40));

    const rawMarks = [38, 65, 92];
    const labeled = processMarks(rawMarks, (m, idx) => `#${idx + 1}:${m}(${getGrade(m)})`);
    log('Higher-order callback processMarks', labeled);

    const evaluateStudent = createGradeEvaluator(40);
    log('Closure call #1', evaluateStudent('Diya', 84));
    log('Closure call #2', evaluateStudent('Kabir', 35));
    log('Closure call #3', evaluateStudent('Meera', 95));

    return {
      logs,
      summary: {
        percentageSample: calculatePercentage(420, 500),
        sumSample: sumAll(10, 20, 30, 40),
        labeledCount: labeled.length
      }
    };
  }

  return {
    calculatePercentage,
    getGrade,
    sumAll,
    processMarks,
    createGradeEvaluator,
    runFunctionsDemo
  };
});

if (typeof require === 'function' && require.main === module) {
  const { logs } = module.exports.runFunctionsDemo();
  console.log('=== Program 3: JavaScript Functions ===');
  logs.forEach((line) => console.log(line));
}
