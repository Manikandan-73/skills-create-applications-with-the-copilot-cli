const { add, sub, mul, div, calculate } = require('../calculator');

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

    test('calculate unknown operation throws', () => {
      expect(() => calculate('pow', 2, 3)).toThrow("Unknown operation 'pow'");
    });
  });
});
