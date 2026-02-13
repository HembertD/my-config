import { describe, it, expect, beforeEach } from 'vitest';
import {
  factorial,
  power,
  gcd,
  lcm,
  fibonacci,
  isPrime,
  sum,
  average,
  max,
  min,
} from '../src/maths';

describe('factorial', () => {
  it('should return 1 for 0', () => {
    expect(factorial(0)).toBe(1);
  });

  it('should return 1 for 1', () => {
    expect(factorial(1)).toBe(1);
  });

  it('should return 2 for 2', () => {
    expect(factorial(2)).toBe(2);
  });

  it('should return 6 for 3', () => {
    expect(factorial(3)).toBe(6);
  });

  it('should return 24 for 4', () => {
    expect(factorial(4)).toBe(24);
  });

  it('should return 120 for 5', () => {
    expect(factorial(5)).toBe(120);
  });

  it('should return 3628800 for 10', () => {
    expect(factorial(10)).toBe(3628800);
  });

  it('should throw an error for negative numbers', () => {
    expect(() => factorial(-1)).toThrow('Input must be a non-negative integer');
  });

  it('should throw an error for non-integers', () => {
    expect(() => factorial(1.5)).toThrow('Input must be a non-negative integer');
  });
});

describe('power', () => {
  it('should return 1 for any base raised to 0', () => {
    expect(power(2, 0)).toBe(1);
    expect(power(0, 0)).toBe(1);
    expect(power(-5, 0)).toBe(1);
  });

  it('should return the base for exponent 1', () => {
    expect(power(5, 1)).toBe(5);
    expect(power(-3, 1)).toBe(-3);
  });

  it('should calculate positive exponents correctly', () => {
    expect(power(2, 3)).toBe(8);
    expect(power(3, 4)).toBe(81);
    expect(power(10, 2)).toBe(100);
  });

  it('should calculate negative exponents correctly', () => {
    expect(power(2, -1)).toBe(0.5);
    expect(power(2, -2)).toBe(0.25);
    expect(power(4, -2)).toBe(0.0625);
  });

  it('should handle 0 raised to positive power', () => {
    expect(power(0, 5)).toBe(0);
  });

  it('should throw an error for non-integer exponents', () => {
    expect(() => power(2, 1.5)).toThrow('Exponent must be an integer');
  });
});

describe('gcd', () => {
  it('should return the GCD of two positive numbers', () => {
    expect(gcd(48, 18)).toBe(6);
    expect(gcd(18, 48)).toBe(6);
    expect(gcd(7, 13)).toBe(1);
    expect(gcd(100, 25)).toBe(25);
  });

  it('should return the GCD of two negative numbers', () => {
    expect(gcd(-48, -18)).toBe(6);
  });

  it('should return the GCD of one positive and one negative number', () => {
    expect(gcd(-48, 18)).toBe(6);
    expect(gcd(48, -18)).toBe(6);
  });

  it('should return the first number when second is 0', () => {
    expect(gcd(5, 0)).toBe(5);
    expect(gcd(0, 5)).toBe(5);
    expect(gcd(0, 0)).toBe(0);
  });

  it('should throw an error for non-integer inputs', () => {
    expect(() => gcd(4.5, 2)).toThrow('Inputs must be integers');
    expect(() => gcd(4, 2.5)).toThrow('Inputs must be integers');
  });
});

describe('lcm', () => {
  it('should return the LCM of two positive numbers', () => {
    expect(lcm(4, 6)).toBe(12);
    expect(lcm(5, 7)).toBe(35);
    expect(lcm(100, 25)).toBe(100);
  });

  it('should return 0 if either number is 0', () => {
    expect(lcm(0, 5)).toBe(0);
    expect(lcm(5, 0)).toBe(0);
    expect(lcm(0, 0)).toBe(0);
  });

  it('should return the LCM of negative numbers', () => {
    expect(lcm(-4, 6)).toBe(12);
    expect(lcm(4, -6)).toBe(12);
  });

  it('should throw an error for non-integer inputs', () => {
    expect(() => lcm(4.5, 2)).toThrow('Inputs must be integers');
    expect(() => lcm(4, 2.5)).toThrow('Inputs must be integers');
  });
});

describe('fibonacci', () => {
  it('should return 0 for n=0', () => {
    expect(fibonacci(0)).toBe(0);
  });

  it('should return 1 for n=1', () => {
    expect(fibonacci(1)).toBe(1);
  });

  it('should return 1 for n=2', () => {
    expect(fibonacci(2)).toBe(1);
  });

  it('should return 2 for n=3', () => {
    expect(fibonacci(3)).toBe(2);
  });

  it('should return 3 for n=4', () => {
    expect(fibonacci(4)).toBe(3);
  });

  it('should return 5 for n=5', () => {
    expect(fibonacci(5)).toBe(5);
  });

  it('should return 55 for n=10', () => {
    expect(fibonacci(10)).toBe(55);
  });

  it('should return 6765 for n=20', () => {
    expect(fibonacci(20)).toBe(6765);
  });

  it('should throw an error for negative numbers', () => {
    expect(() => fibonacci(-1)).toThrow('Input must be a non-negative integer');
  });

  it('should throw an error for non-integers', () => {
    expect(() => fibonacci(1.5)).toThrow('Input must be a non-negative integer');
  });
});

describe('isPrime', () => {
  it('should return false for 1', () => {
    expect(isPrime(1)).toBe(false);
  });

  it('should return true for 2', () => {
    expect(isPrime(2)).toBe(true);
  });

  it('should return true for 3', () => {
    expect(isPrime(3)).toBe(true);
  });

  it('should return false for even numbers greater than 2', () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(6)).toBe(false);
    expect(isPrime(8)).toBe(false);
    expect(isPrime(10)).toBe(false);
  });

  it('should return true for prime numbers', () => {
    expect(isPrime(5)).toBe(true);
    expect(isPrime(7)).toBe(true);
    expect(isPrime(11)).toBe(true);
    expect(isPrime(13)).toBe(true);
    expect(isPrime(17)).toBe(true);
    expect(isPrime(19)).toBe(true);
  });

  it('should return false for composite numbers', () => {
    expect(isPrime(9)).toBe(false);
    expect(isPrime(15)).toBe(false);
    expect(isPrime(21)).toBe(false);
    expect(isPrime(25)).toBe(false);
  });

  it('should return true for large prime numbers', () => {
    expect(isPrime(104729)).toBe(true);
  });

  it('should throw an error for non-positive integers', () => {
    expect(() => isPrime(0)).toThrow('Input must be a positive integer');
    expect(() => isPrime(-5)).toThrow('Input must be a positive integer');
    expect(() => isPrime(1.5)).toThrow('Input must be a positive integer');
  });
});

describe('sum', () => {
  it('should return 0 for empty array', () => {
    expect(sum([])).toBe(0);
  });

  it('should return the single element for array of length 1', () => {
    expect(sum([5])).toBe(5);
  });

  it('should return the sum of positive numbers', () => {
    expect(sum([1, 2, 3, 4, 5])).toBe(15);
  });

  it('should return the sum of negative numbers', () => {
    expect(sum([-1, -2, -3])).toBe(-6);
  });

  it('should return the sum of mixed positive and negative numbers', () => {
    expect(sum([-5, 10, -3, 2])).toBe(4);
  });
});

describe('average', () => {
  it('should return the average of positive numbers', () => {
    expect(average([1, 2, 3, 4, 5])).toBe(3);
  });

  it('should return the average of negative numbers', () => {
    expect(average([-2, -4, -6])).toBe(-4);
  });

  it('should return the average of mixed numbers', () => {
    expect(average([-5, 5])).toBe(0);
  });

  it('should return the correct average with decimals', () => {
    expect(average([1, 2, 3])).toBe(2);
  });

  it('should throw an error for empty array', () => {
    expect(() => average([])).toThrow('Array cannot be empty');
  });
});

describe('max', () => {
  it('should return the maximum value in an array', () => {
    expect(max([1, 5, 3, 9, 2])).toBe(9);
  });

  it('should return the maximum for negative numbers', () => {
    expect(max([-5, -2, -10, -1])).toBe(-1);
  });

  it('should return the same value for array with same elements', () => {
    expect(max([5, 5, 5])).toBe(5);
  });

  it('should throw an error for empty array', () => {
    expect(() => max([])).toThrow('Array cannot be empty');
  });
});

describe('min', () => {
  it('should return the minimum value in an array', () => {
    expect(min([1, 5, 3, 9, 2])).toBe(1);
  });

  it('should return the minimum for negative numbers', () => {
    expect(min([-5, -2, -10, -1])).toBe(-10);
  });

  it('should return the same value for array with same elements', () => {
    expect(min([5, 5, 5])).toBe(5);
  });

  it('should throw an error for empty array', () => {
    expect(() => min([])).toThrow('Array cannot be empty');
  });
});