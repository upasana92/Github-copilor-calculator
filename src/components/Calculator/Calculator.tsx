import { useMemo } from 'react';
import Display from './Display';
import Keypad from './Keypad';
import { useCalculator } from '../../hooks/useCalculator';
import type { CalculatorButtonConfig } from '../../types/calculator';

const Calculator = () => {
  const { state, handleButtonPress } = useCalculator();

  const buttons: CalculatorButtonConfig[] = useMemo(
    () => [
      { id: 'clear', label: 'C', type: 'clear', value: 'C', ariaLabel: 'Clear entry' },
      { id: 'delete', label: '⌫', type: 'delete', value: '⌫', ariaLabel: 'Delete last digit' },
      { id: 'divide', label: '/', type: 'operator', value: '/', ariaLabel: 'Divide' },
      { id: 'multiply', label: '×', type: 'operator', value: '*', ariaLabel: 'Multiply' },
      { id: 'seven', label: '7', type: 'number', value: '7', ariaLabel: 'Seven' },
      { id: 'eight', label: '8', type: 'number', value: '8', ariaLabel: 'Eight' },
      { id: 'nine', label: '9', type: 'number', value: '9', ariaLabel: 'Nine' },
      { id: 'subtract', label: '-', type: 'operator', value: '-', ariaLabel: 'Subtract' },
      { id: 'four', label: '4', type: 'number', value: '4', ariaLabel: 'Four' },
      { id: 'five', label: '5', type: 'number', value: '5', ariaLabel: 'Five' },
      { id: 'six', label: '6', type: 'number', value: '6', ariaLabel: 'Six' },
      { id: 'add', label: '+', type: 'operator', value: '+', ariaLabel: 'Add' },
      { id: 'one', label: '1', type: 'number', value: '1', ariaLabel: 'One' },
      { id: 'two', label: '2', type: 'number', value: '2', ariaLabel: 'Two' },
      { id: 'three', label: '3', type: 'number', value: '3', ariaLabel: 'Three' },
      { id: 'equals', label: '=', type: 'equals', value: '=', ariaLabel: 'Equals' },
      { id: 'zero', label: '0', type: 'number', value: '0', ariaLabel: 'Zero' },
      { id: 'decimal', label: '.', type: 'decimal', value: '.', ariaLabel: 'Decimal point' },
      { id: 'all-clear', label: 'AC', type: 'clear', value: 'AC', ariaLabel: 'All clear' },
    ],
    [],
  );

  return (
    <section className="calculator" aria-label="Calculator application">
      <div className="calculator__card">
        <Display displayValue={state.displayValue} expression={state.expression} error={state.error} />
        <Keypad buttons={buttons} onButtonPress={handleButtonPress} />
      </div>
    </section>
  );
};

export default Calculator;
