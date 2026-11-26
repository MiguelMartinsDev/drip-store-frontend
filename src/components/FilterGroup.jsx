import { useId } from 'react';
export default function FilterGroup({
  title,
  inputType = 'checkbox',
  options = [],
  onChange,
  selected,
}) {
  const group = useId();
  return (
    <fieldset className="filters">
      <legend>{title}</legend>
      {options.map(({ text, value = text }) => (
        <label key={value}>
          <input
            type={inputType}
            name={group}
            value={value}
            checked={selected?.includes(value)}
            onChange={onChange}
          />
          {text}
        </label>
      ))}
    </fieldset>
  );
}
