// Ícones lineares genéricos para as categorias carregadas da API/mock.
// Não representam marcas nem produtos específicos.
const shapes = {
  shoe: (
    <>
      <path d="M7 31h9l6-5 8 3 4-8 5 2c2 1 3 3 3 5v3H9a2 2 0 0 1-2-2v-1Z" />
      <path d="M7 28h5M23 27l2-3" />
    </>
  ),
  ball: (
    <>
      <circle cx="24" cy="24" r="12" />
      <path d="M12 24h24M24 12c4 5 4 19 0 24M24 12c-4 5-4 19 0 24" />
    </>
  ),
  tag: (
    <>
      <path d="m8 24 16-16h12v12L20 36 8 24Z" />
      <circle cx="30" cy="14" r="2" />
    </>
  ),
};
export default function CategoryIcon({ name = '' }) {
  const key = name.toLocaleLowerCase('pt-BR');
  const kind = key.includes('cal') ? 'shoe' : key.includes('esp') ? 'ball' : 'tag';
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[kind]}
    </svg>
  );
}
