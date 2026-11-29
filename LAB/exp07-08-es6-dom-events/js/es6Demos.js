/**
 * Experiment 07 & 08 - Part A: ES6 (ECMAScript 2015) Demonstrations
 * Covers sections 3.1 through 3.10.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Exp0708ES6 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // 3.7 Classes & Inheritance
  class Animal {
    constructor(name, sound) {
      this.name = name;
      this.sound = sound;
    }

    speak() {
      return `${this.name} says ${this.sound}`;
    }

    static info() {
      return 'Animals are living beings.';
    }
  }

  class Dog extends Animal {
    constructor(name) {
      super(name, 'Woof');
    }

    fetch() {
      return `${this.name} is fetching the ball.`;
    }
  }

  // 3.9 Promises & Async/Await
  const fetchData = (delayMs = 50) =>
    new Promise((resolve) => {
      setTimeout(() => resolve('Data loaded via Promise/Async-Await'), delayMs);
    });

  async function runES6Demo(options = {}) {
    const delayMs = typeof options.delayMs === 'number' ? options.delayMs : 50;
    const logs = [];
    const log = (label, value) => {
      const text = typeof value === 'string' ? value : JSON.stringify(value);
      logs.push(`${label}: ${text}`);
    };

    // 3.1 let and const (block scoping)
    const piApprox = 3.14;
    let blockCheck = 'initial';
    if (true) {
      const innerConst = 'inside-block';
      blockCheck = `updated (${innerConst})`;
    }
    log('3.1 let & const', { piApprox, blockCheck });

    // 3.2 Arrow functions
    const add = (a, b) => a + b;
    const square = (x) => x * x;
    const greetArrow = () => 'Hello from arrow function!';
    log('3.2 Arrow functions', { add: add(3, 4), square: square(5), greet: greetArrow() });

    // 3.3 Template literals
    const user = 'Alice';
    const age = 25;
    const msg = `Hello, ${user}! Next year you will be ${age + 1}.`;
    log('3.3 Template literals', msg);

    // 3.4 Destructuring
    const colors = ['red', 'green', 'blue'];
    const [firstColor, , thirdColor] = colors;
    const person = { name: 'Bob', age: 30, city: 'Mumbai' };
    const { name: fullName, country = 'India' } = person;
    log('3.4 Destructuring', { firstColor, thirdColor, fullName, country });

    // 3.5 Spread and Rest (...)
    const combined = [...[1, 2, 3], ...[4, 5, 6]];
    const mergedObj = { ...{ a: 1, b: 2 }, c: 3 };
    const sumRest = (...numbers) => numbers.reduce((total, n) => total + n, 0);
    const [head, ...tail] = [10, 20, 30, 40];
    log('3.5 Spread & Rest', { combined, mergedObj, sumRest: sumRest(1, 2, 3, 4), head, tail });

    // 3.6 Default Parameters
    const greetUser = (name = 'Guest', greeting = 'Hello') => `${greeting}, ${name}!`;
    log('3.6 Default params', [greetUser(), greetUser('Alice'), greetUser('Bob', 'Hi')]);

    // 3.7 Classes
    const dog = new Dog('Rex');
    log('3.7 Classes', {
      speak: dog.speak(),
      fetch: dog.fetch(),
      staticInfo: Animal.info()
    });

    // 3.9 Promises & Async/Await
    const asyncResult = await fetchData(delayMs);
    log('3.9 Async/Await', asyncResult);

    // 3.10 Enhanced Object Literals
    const dynamicKey = 'role';
    const calculator = {
      user,
      [dynamicKey]: 'Frontend Developer',
      multiply(a, b) {
        return a * b;
      }
    };
    log('3.10 Enhanced Object Literals', {
      user: calculator.user,
      role: calculator.role,
      multiply: calculator.multiply(4, 5)
    });

    return {
      logs,
      summary: {
        sum: sumRest(1, 2, 3, 4),
        dogSpeak: dog.speak(),
        asyncResult,
        product: calculator.multiply(4, 5)
      }
    };
  }

  return {
    Animal,
    Dog,
    fetchData,
    runES6Demo
  };
});
