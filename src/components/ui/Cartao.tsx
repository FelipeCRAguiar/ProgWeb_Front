// Fundo cinza com o cartão branco no centro, como no protótipo
export default function Cartao({ titulo, children }) {
  return (
    <div className='flex w-full flex-1 justify-center bg-gray-200 px-4 py-4 text-gray-900'>
      <section className='min-h-[70vh] w-full max-w-3xl bg-white px-4 py-8 sm:px-12'>
        <h1 className='mb-6 text-center text-2xl'>{titulo}</h1>
        {children}
      </section>
    </div>
  );
}
