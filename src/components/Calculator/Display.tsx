interface DisplayProps {
  displayValue: string;
  expression: string;
  error: string | null;
}

const Display = ({ displayValue, expression, error }: DisplayProps) => {
  return (
    <section className="display" aria-label="Calculator display">
      <p className="display__expression" aria-live="polite">
        {error ? 'Error' : expression}
      </p>
      <p className="display__value" aria-live="polite" aria-atomic="true">
        {error ? 'Error' : displayValue}
      </p>
    </section>
  );
};

export default Display;
