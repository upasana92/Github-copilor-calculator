import { useReducer, useEffect } from 'react';
import type { CalculatorAction, CalculatorState, Operator } from '../types/calculator';
import { evaluateExpression, formatDisplayValue, isValidDecimalInput, sanitizeNumberInput } from '../utils/calculator';

const initialState: CalculatorState = {
  displayValue: '0',
  expression: '0',
  operator: null,
  waitingForSecondOperand: false,
  error: null,
  firstOperand: null,
};

const reducer = (state: CalculatorState, action: CalculatorAction): CalculatorState => {
  switch (action.type) {
    case 'append-digit': {
      if (state.error) {
        return { ...initialState, displayValue: action.payload as string, expression: action.payload as string };
      }

      if (state.expression.includes('=')) {
        return { ...initialState, displayValue: action.payload as string, expression: action.payload as string };
      }

      const digit = action.payload as string;
      const nextDisplayValue = state.displayValue === '0' || state.waitingForSecondOperand || state.expression.includes('=')
        ? digit
        : `${state.displayValue}${digit}`;

      return {
        ...state,
        displayValue: nextDisplayValue,
        expression: state.expression === '0' || state.expression.includes('=') ? digit : `${state.expression}${digit}`,
        waitingForSecondOperand: false,
        error: null,
      };
    }

    case 'append-decimal': {
      if (state.error) {
        return { ...initialState, displayValue: '0.', expression: '0.' };
      }

      if (state.expression.includes('=')) {
        return { ...initialState, displayValue: '0.', expression: '0.' };
      }

      if (!isValidDecimalInput(state.displayValue)) {
        return state;
      }

      if (state.waitingForSecondOperand) {
        const nextValue = '0.';
        return {
          ...state,
          displayValue: nextValue,
          expression: `${state.expression}0.`,
          waitingForSecondOperand: false,
          error: null,
        };
      }

      const nextValue = state.displayValue === '0' ? '0.' : `${state.displayValue}.`;
      return {
        ...state,
        displayValue: nextValue,
        expression: state.expression === '0' ? nextValue : `${state.expression}.`,
        error: null,
      };
    }

    case 'choose-operator': {
      if (state.error) {
        return state;
      }

      const operator = action.payload as Operator;
      if (state.expression.includes('=')) {
        return {
          ...initialState,
          displayValue: state.displayValue,
          expression: `${state.displayValue}${operator}`,
          firstOperand: Number(state.displayValue),
          operator,
          waitingForSecondOperand: true,
        };
      }

      if (state.operator && !state.waitingForSecondOperand && state.firstOperand !== null) {
        const result = evaluateExpression(state.firstOperand, Number(state.displayValue), state.operator);
        return {
          ...state,
          displayValue: formatDisplayValue(String(result)),
          expression: `${result}${operator}`,
          firstOperand: result,
          operator,
          waitingForSecondOperand: true,
          error: null,
        };
      }

      if (state.waitingForSecondOperand) {
        return {
          ...state,
          operator,
          expression: state.expression.slice(0, -1) + operator,
        };
      }

      return {
        ...state,
        firstOperand: Number(state.displayValue),
        operator,
        waitingForSecondOperand: true,
        expression: `${state.displayValue}${operator}`,
      };
    }

    case 'clear-entry': {
      return {
        ...initialState,
        displayValue: '0',
        expression: '0',
      };
    }

    case 'clear-all': {
      return initialState;
    }

    case 'delete-last': {
      if (state.error) {
        return initialState;
      }

      if (state.displayValue === '0' || state.expression === '0') {
        return state;
      }

      if (state.expression.includes('=')) {
        return initialState;
      }

      const nextDisplayValue = state.displayValue.length <= 1 ? '0' : state.displayValue.slice(0, -1);
      const nextExpression = state.expression.length <= 1 ? '0' : state.expression.slice(0, -1);

      return {
        ...state,
        displayValue: nextDisplayValue,
        expression: nextExpression,
        error: null,
      };
    }

    case 'evaluate': {
      if (state.error || !state.operator || state.firstOperand === null) {
        return state;
      }

      try {
        const result = evaluateExpression(state.firstOperand, Number(state.displayValue), state.operator);
        const formatted = formatDisplayValue(String(result));
        return {
          ...state,
          displayValue: formatted,
          expression: `${state.expression}${state.displayValue}=${formatted}`,
          operator: null,
          waitingForSecondOperand: true,
          error: null,
          firstOperand: result,
        };
      } catch (error) {
        return {
          ...state,
          displayValue: 'Error',
          expression: 'Error',
          operator: null,
          waitingForSecondOperand: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          firstOperand: null,
        };
      }
    }

    default:
      return state;
  }
};

export const useCalculator = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (/^[0-9]$/.test(key)) {
        dispatch({ type: 'append-digit', payload: key });
        return;
      }

      if (key === '.') {
        dispatch({ type: 'append-decimal' });
        return;
      }

      if (['+', '-', '*', '/'].includes(key)) {
        dispatch({ type: 'choose-operator', payload: key as Operator });
        return;
      }

      if (key === 'Enter' || key === '=') {
        dispatch({ type: 'evaluate' });
        return;
      }

      if (key === 'Backspace') {
        dispatch({ type: 'delete-last' });
        return;
      }

      if (key === 'Escape') {
        dispatch({ type: 'clear-all' });
        return;
      }

      if (key === 'c' || key === 'C') {
        dispatch({ type: 'clear-entry' });
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleButtonPress = (value: string, type: string) => {
    switch (type) {
      case 'number':
        dispatch({ type: 'append-digit', payload: sanitizeNumberInput(value) });
        break;
      case 'decimal':
        dispatch({ type: 'append-decimal' });
        break;
      case 'operator':
        dispatch({ type: 'choose-operator', payload: value as Operator });
        break;
      case 'equals':
        dispatch({ type: 'evaluate' });
        break;
      case 'delete':
        dispatch({ type: 'delete-last' });
        break;
      case 'clear':
        dispatch({ type: value === 'AC' ? 'clear-all' : 'clear-entry' });
        break;
      default:
        break;
    }
  };

  return { state, handleButtonPress };
};
