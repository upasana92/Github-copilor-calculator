import type { CalculatorButtonConfig } from '../../types/calculator';

interface CalculatorButtonProps {
  button: CalculatorButtonConfig;
  onPress: (value: string, type: string) => void;
}

const CalculatorButton = ({ button, onPress }: CalculatorButtonProps) => {
  const buttonClass = `calculator-button calculator-button--${button.type}`;

  return (
    <button
      type="button"
      className={buttonClass}
      onClick={() => onPress(button.value ?? button.label, button.type)}
      aria-label={button.ariaLabel ?? button.label}
    >
      {button.label}
    </button>
  );
};

export default CalculatorButton;
