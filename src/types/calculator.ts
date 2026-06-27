export type Operator = '+' | '-' | '*' | '/';

export type CalculatorButtonType =
  | 'number'
  | 'operator'
  | 'decimal'
  | 'clear'
  | 'delete'
  | 'equals';

export interface CalculatorButtonConfig {
  id: string;
  label: string;
  type: CalculatorButtonType;
  value?: string;
  ariaLabel?: string;
  className?: string;
}

export interface CalculatorState {
  displayValue: string;
  expression: string;
  operator: Operator | null;
  waitingForSecondOperand: boolean;
  error: string | null;
  firstOperand: number | null;
}

export interface CalculatorAction {
  type:
    | 'append-digit'
    | 'append-decimal'
    | 'choose-operator'
    | 'clear-entry'
    | 'clear-all'
    | 'delete-last'
    | 'evaluate';
  payload?: string | Operator;
}
