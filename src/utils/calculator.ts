import type { Operator } from '../types/calculator';

export const formatDisplayValue = (value: string): string => {
  if (!value) return '0';

  if (value === 'Infinity' || value === '-Infinity' || value === 'NaN') {
    return 'Error';
  }

  return value;
};

export const evaluateExpression = (firstOperand: number, secondOperand: number, operator: Operator): number => {
  switch (operator) {
    case '+':
      return firstOperand + secondOperand;
    case '-':
      return firstOperand - secondOperand;
    case '*':
      return firstOperand * secondOperand;
    case '/':
      if (secondOperand === 0) {
        throw new Error('Cannot divide by zero');
      }
      return firstOperand / secondOperand;
    default:
      throw new Error('Unsupported operator');
  }
};

export const sanitizeNumberInput = (value: string): string => {
  if (value === '') return '0';
  return value.replace(/[^0-9.]/g, '');
};

export const isValidDecimalInput = (currentValue: string): boolean => {
  return !currentValue.includes('.');
};
