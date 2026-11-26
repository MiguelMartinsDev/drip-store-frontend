import { useId, useState } from 'react';
const colorNames = { '#1F1F1F': 'Grafite', '#FFFFFF': 'Branco', '#C92071': 'Rosa' };
export default function ProductOptions({
  title = 'Opções do produto',
  options = [],
  shape = 'square',
  type = 'text',
  radius = '0px',
  onChange,
}) {
  const group = useId();
  const [chosen, setChosen] = useState(null);
  const readable = (v) => (type === 'color' ? colorNames[String(v).toUpperCase()] || v : v);
  return (
    <fieldset className="options">
      <legend>{title}</legend>
      <div>
        {options.map((option) => (
          <label key={option} title={String(readable(option))}>
            <input
              type="radio"
              name={group}
              value={option}
              aria-label={String(option)}
              aria-description={type === 'color' ? String(readable(option)) : undefined}
              onChange={() => {
                setChosen(option);
                onChange?.(option);
              }}
            />
            <span
              aria-hidden="true"
              className={`option ${shape}`}
              style={{
                borderRadius: shape === 'circle' ? '50%' : radius,
                backgroundColor: type === 'color' ? option : undefined,
              }}
            >
              {type === 'text' ? option : null}
            </span>
          </label>
        ))}
      </div>
      {chosen != null && <small>Seleção: {readable(chosen)}</small>}
    </fieldset>
  );
}
