export default function Campo({ texto, children }) {
  return (
    <label className='flex flex-col gap-1 text-sm font-medium'>
      {texto}
      {children}
    </label>
  );
}
