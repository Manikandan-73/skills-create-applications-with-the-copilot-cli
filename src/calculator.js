#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 *
 * Supported operations:
 * - add: Addition of two numbers
 * - sub: Subtraction of two numbers
 * - mul: Multiplication of two numbers
 * - div: Division of two numbers
 *
 * Usage: calculator.js <operation> <num1> <num2>
 * Example: calculator.js add 10 5
 */

// Exported pure functions so they can be unit tested
function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  if (b === 0) {
    // For programmatic use, throw an error so tests can assert on it
    throw new Error('Division by zero');
  }
  return a / b;
}

function calculate(operation, a, b) {
  switch (operation) {
    case 'add':
      return add(a, b);
    case 'sub':
      return sub(a, b);
    case 'mul':
      return mul(a, b);
    case 'div':
      return div(a, b);
    default:
      throw new Error(`Unknown operation '${operation}'`);
  }
}

// When required as a module, export the functions for testing
module.exports = { add, sub, mul, div, calculate };

// CLI behavior preserved when script is run directly
if (require.main === module) {
  const operation = process.argv[2];
  const num1 = parseFloat(process.argv[3]);
  const num2 = parseFloat(process.argv[4]);

  if (!operation || process.argv.length < 5) {
    console.error('Error: Invalid number of arguments');
    console.error('Usage: calculator.js <operation> <num1> <num2>');
    console.error('Supported operations: add, sub, mul, div');
    process.exit(1);
  }

  const validOperations = ['add', 'sub', 'mul', 'div'];
  if (!validOperations.includes(operation)) {
    console.error(`Error: Unknown operation '${operation}'`);
    console.error('Supported operations: add, sub, mul, div');
    process.exit(1);
  }

  if (isNaN(num1) || isNaN(num2)) {
    console.error('Error: num1 and num2 must be valid numbers');
    process.exit(1);
  }

  if (operation === 'div' && num2 === 0) {
    console.error('Error: Division by zero');
    process.exit(2);
  }

  const result = calculate(operation, num1, num2);
  console.log(result);
  process.exit(0);
}
