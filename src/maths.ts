/**
 * Mathematical utility functions with strict TypeScript typing
 */

/**
 * Calculates the factorial of a non-negative integer
 * @param n - A non-negative integer
 * @returns The factorial of n (n!)
 * @throws Error if n is negative or not an integer
 */
export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('Input must be a non-negative integer');
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

/**
 * Calculates base raised to the power of exponent
 * @param base - The base number
 * @param exponent - The exponent (power)
 * @returns base raised to the power of exponent
 */
export function power(base: number, exponent: number): number {
  if (!Number.isInteger(exponent)) {
    throw new Error('Exponent must be an integer');
  }
  if (exponent === 0) {
    return 1;
  }
  if (exponent < 0) {
    return 1 / power(base, -exponent);
  }
  let result = 1;
  for (let i = 0; i < exponent; i++) {
    result *= base;
  }
  return result;
}

/**
 * Calculates the Greatest Common Divisor (GCD) of two integers using Euclidean algorithm
 * @param a - First integer
 * @param b - Second integer
 * @returns The GCD of a and b
 */
export function gcd(a: number, b: number): number {
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new Error('Inputs must be integers');
  }
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Calculates the Least Common Multiple (LCM) of two integers
 * @param a - First integer
 * @param b - Second integer
 * @returns The LCM of a and b
 */
export function lcm(a: number, b: number): number {
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new Error('Inputs must be integers');
  }
  if (a === 0 || b === 0) {
    return 0;
  }
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Calculates the nth Fibonacci number
 * @param n - The position in the Fibonacci sequence (0-indexed)
 * @returns The nth Fibonacci number
 * @throws Error if n is negative
 */
export function fibonacci(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('Input must be a non-negative integer');
  }
  if (n === 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

/**
 * Checks if a number is prime
 * @param n - The number to check
 * @returns true if n is prime, false otherwise
 * @throws Error if n is not a positive integer
 */
export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error('Input must be a positive integer');
  }
  if (n === 1) {
    return false;
  }
  if (n === 2) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }
  const sqrt = Math.sqrt(n);
  for (let i = 3; i <= sqrt; i += 2) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

/**
 * Calculates the sum of an array of numbers
 * @param numbers - Array of numbers
 * @returns The sum of all numbers
 */
export function sum(numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

/**
 * Calculates the average of an array of numbers
 * @param numbers - Array of numbers
 * @returns The average of all numbers
 * @throws Error if the array is empty
 */
export function average(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Array cannot be empty');
  }
  return sum(numbers) / numbers.length;
}

/**
 * Finds the maximum value in an array of numbers
 * @param numbers - Array of numbers
 * @returns The maximum value
 * @throws Error if the array is empty
 */
export function max(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Array cannot be empty');
  }
  return Math.max(...numbers);
}

/**
 * Finds the minimum value in an array of numbers
 * @param numbers - Array of numbers
 * @returns The minimum value
 * @throws Error if the array is empty
 */
export function min(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Array cannot be empty');
  }
  return Math.min(...numbers);
}