const { add, sub, mul, div, modulo, power, squareRoot, calculate } = require('../calculator');

describe('Calculator functions', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(add(-1, -2)).toBe(-3);
    });
  });

  describe('sub', () => {
    test('subtracts two numbers', () => {
      expect(sub(10, 4)).toBe(6);
    });

    test('subtracts to negative', () => {
      expect(sub(4, 10)).toBe(-6);
    });
  });

  describe('mul', () => {
    test('multiplies two numbers', () => {
      expect(mul(45, 2)).toBe(90);
    });

    test('multiplies by zero', () => {
      expect(mul(5, 0)).toBe(0);
    });
  });

  describe('div', () => {
    test('divides two numbers', () => {
      expect(div(20, 5)).toBe(4);
    });

    test('division by zero throws', () => {
      expect(() => div(10, 0)).toThrow('Division by zero');
    });

    test('floating point division', () => {
      expect(div(7, 2)).toBeCloseTo(3.5);
    });
  });

  describe('modulo', () => {
    test('modulo of two numbers', () => {
      expect(modulo(10, 3)).toBe(1);
    });

    test('modulo by zero throws', () => {
      expect(() => modulo(10, 0)).toThrow('Modulo by zero');
    });
  });

  describe('power', () => {
    test('power of two numbers', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('power with negative exponent', () => {
      expect(power(2, -1)).toBeCloseTo(0.5);
    });
  });

  describe('squareRoot', () => {
    test('square root of positive number', () => {
      expect(squareRoot(9)).toBe(3);
    });

    test('square root of zero', () => {
      expect(squareRoot(0)).toBe(0);
    });

    test('square root of negative throws', () => {
      expect(() => squareRoot(-4)).toThrow('Square root of negative number');
    });
  });

  describe('calculate', () => {
    test('calculate add', () => {
      expect(calculate('add', 2, 3)).toBe(5);
    });

    test('calculate sub', () => {
      expect(calculate('sub', 10, 4)).toBe(6);
    });

    test('calculate mul', () => {
      expect(calculate('mul', 45, 2)).toBe(90);
    });

    test('calculate div', () => {
      expect(calculate('div', 20, 5)).toBe(4);
    });

    test('calculate mod', () => {
      expect(calculate('mod', 10, 3)).toBe(1);
    });

    test('calculate pow', () => {
      expect(calculate('pow', 2, 3)).toBe(8);
    });

    test('calculate sqrt (unary)', () => {
      expect(calculate('sqrt', 9)).toBe(3);
    });

    test('calculate unknown operation throws', () => {
      expect(() => calculate('unknown', 2, 3)).toThrow("Unknown operation 'unknown'");
    });
  });
});
