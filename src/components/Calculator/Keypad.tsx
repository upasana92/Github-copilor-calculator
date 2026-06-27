import CalculatorButton from './CalculatorButton';
import type { CalculatorButtonConfig } from '../../types/calculator';

interface KeypadProps {
  buttons: CalculatorButtonConfig[];
  onButtonPress: (value: string, type: string) => void;
}

const Keypad = ({ buttons, onButtonPress }: KeypadProps) => {
  return (
    <section className="keypad" aria-label="Calculator keypad">
      {buttons.map((button) => (
        <CalculatorButton key={button.id} button={button} onPress={onButtonPress} />
      ))}
    </section>
  );
};

export default Keypad;
