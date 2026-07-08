const CLASES_POR_TIPO = {
  Personal: 'badge badge--personal',
  Trabajo: 'badge badge--trabajo',
  Casa: 'badge badge--casa',
};

export default function Badge({ tipo }) {
  return <span className={CLASES_POR_TIPO[tipo] || 'badge'}>{tipo}</span>;
}
