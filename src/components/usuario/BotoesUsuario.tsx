import Link from 'next/link';

const botoesVisualizar = [
  { texto: 'Verificar visitas', rota: '/visitas' },
  { texto: 'Verificar doações', rota: '/doacoes' },
  { texto: 'Verificar adoções', rota: '/adocoes' },
];

const botoesUsuarioComum = [
  { texto: 'Pedir visita', rota: '/form/visitas' },
  { texto: 'Fazer doação', rota: '/form/doacoes' },
];

const botoesAdmin = [
  { texto: 'Criar prontuário médico', rota: '/form/prontuarios' },
  { texto: 'Cadastrar animal', rota: '/form/animais' },
  { texto: 'Cadastrar raça', rota: '/form/racas' },
  { texto: 'Cadastrar espécie', rota: '/form/especies' },
];

function GrupoBotoes({ botoes }) {
  return (
    <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3'>
      {botoes.map((botao) => (
        <Link key={botao.rota} href={botao.rota} className='rounded bg-purple-600 px-4 py-2 text-center text-sm text-white hover:bg-purple-700 disabled:opacity-50'>
          {botao.texto}
        </Link>
      ))}
    </div>
  );
}

export default function BotoesUsuario({ ehAdmin }) {
  return (
    <>
      <GrupoBotoes botoes={botoesVisualizar} />
      <GrupoBotoes botoes={ehAdmin ? botoesAdmin : botoesUsuarioComum} />
    </>
  );
}
