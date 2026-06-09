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

// Parse command line arguments
const operation = process.argv[2];
const num1 = parseFloat(process.argv[3]);
const num2 = parseFloat(process.argv[4]);

/**
 * Validate input arguments
 */
function validateInputs() {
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
}

/**
 * Perform the calculation
 */
function calculate() {
  let result;

  switch (operation) {
    case 'add':
      result = num1 + num2;
      break;
    case 'sub':
      result = num1 - num2;
      break;
    case 'mul':
      result = num1 * num2;
      break;
    case 'div':
      if (num2 === 0) {
        console.error('Error: Division by zero');
        process.exit(2);
      }
      result = num1 / num2;
      break;
  }

  return result;
}

// Validate inputs and perform calculation
validateInputs();
const result = calculate();

// Print result to stdout
console.log(result);
process.exit(0);
