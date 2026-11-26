import { useState } from 'react';
import { Link } from 'react-router-dom';

const fields = {
  firstname: ['Nome', 'text', 'given-name'],
  surname: ['Sobrenome', 'text', 'family-name'],
  email: ['E-mail', 'email', 'email'],
  password: ['Senha', 'password', 'current-password'],
  confirmPassword: ['Confirmar senha', 'password', 'new-password'],
};

// Os nomes coincidem com os contratos POST /v1/user e /v1/user/token.
// A prévia termina após a validação local (sem sessão nem transporte).
function validate(values, register) {
  const errors = {};
  for (const [key, value] of Object.entries(values)) {
    if (!(key === 'password' || key === 'confirmPassword' ? value : value.trim()))
      errors[key] = `Preencha o campo ${fields[key][0].toLowerCase()}.`;
    if (['firstname', 'surname', 'email'].includes(key) && value.trim().length > 255)
      errors[key] = 'Use no máximo 255 caracteres.';
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Informe um e-mail válido.';
  if (values.password) {
    if (
      [...values.password].length < 7 ||
      new TextEncoder().encode(values.password).length > 72 ||
      values.password.includes('\0')
    )
      errors.password = 'Use ao menos 7 caracteres e no máximo 72 bytes, sem caracteres nulos.';
    if (register && values.confirmPassword && values.password !== values.confirmPassword)
      errors.confirmPassword = 'As senhas devem ser iguais.';
  }
  return errors;
}
export default function AccountPage({ register = false }) {
  const [errors, setErrors] = useState({}),
    [checked, setChecked] = useState(false);
  const keys = register ? Object.keys(fields) : ['email', 'password'];
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const issues = validate(Object.fromEntries(new FormData(form)), register);
    setErrors(issues);
    const first = Object.keys(issues)[0];
    setChecked(!first);
    if (first) form.elements.namedItem(first).focus();
    else for (const input of form.querySelectorAll('input[type=password]')) input.value = '';
  }
  return (
    <div className="account-surface">
      <div className="wrap account-layout">
        <section className="account-form-panel">
          <span className="eyebrow">Minha conta</span>
          <h1>{register ? 'Crie sua conta' : 'Acesse sua conta'}</h1>
          <p>
            {register ? 'Já tem cadastro?' : 'Ainda não tem uma conta?'}{' '}
            <Link to={register ? '/login' : '/register'}>
              {register ? 'Entrar' : 'Cadastre-se'}
            </Link>
          </p>
          <form
            noValidate
            onSubmit={submit}
            onChange={() => {
              if (checked) setChecked(false);
            }}
          >
            {keys.map((key) => {
              const [label, type, completion] = fields[key];
              const hint = register && key === 'password';
              return (
                <div className="account-field" key={key}>
                  <label htmlFor={`account-${key}`}>{label}</label>
                  <input
                    id={`account-${key}`}
                    name={key}
                    type={type}
                    autoComplete={hint ? 'new-password' : completion}
                    required
                    aria-invalid={Boolean(errors[key])}
                    aria-describedby={
                      [hint ? 'password-hint' : '', errors[key] ? `error-${key}` : '']
                        .filter(Boolean)
                        .join(' ') || undefined
                    }
                    onChange={() => setErrors((old) => ({ ...old, [key]: undefined }))}
                  />
                  {hint && <small id="password-hint">Pelo menos 7 caracteres.</small>}
                  {errors[key] && (
                    <small className="field-error" id={`error-${key}`}>
                      {errors[key]}
                    </small>
                  )}
                </div>
              );
            })}
            <button className="button primary" type="submit">
              Validar dados de {register ? 'cadastro' : 'acesso'}
            </button>
            {checked ? (
              <p className="form-result" role="status">
                Dados válidos.{' '}
                {register ? 'Nenhuma conta foi criada.' : 'Nenhuma sessão foi iniciada.'}
              </p>
            ) : (
              <small>Prévia do formulário. Os dados não são enviados.</small>
            )}
          </form>
        </section>
        <div className="account-art" aria-hidden="true">
          <img src={`/catalog/studio/model-${register ? '1' : '5'}.webp`} alt="" />
        </div>
      </div>
    </div>
  );
}
