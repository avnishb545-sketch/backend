// Section 3.8: ES6 Module Consumer (runs when served over HTTP / Live Server)
import multiply, { PI, add } from './math.js';

const outputEl = document.getElementById('moduleOutput');
if (outputEl) {
  outputEl.textContent = `ES6 Module Loaded (math.js) → PI = ${PI}, add(2, 3) = ${add(2, 3)}, multiply(4, 5) = ${multiply(4, 5)}`;
}
