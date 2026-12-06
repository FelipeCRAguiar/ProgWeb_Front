type AnimalCardProps = {
  nome: string;
  imagem?: string;
};

export function AnimalCard({ nome, imagem }: AnimalCardProps) {
  return (
    <div className="rounded bg-white p-4 text-center">
      <img
        src={imagem || "/img/icons/logo.png"}
        alt={nome}
        className="h-32 w-32 object-contain"
      />
      <h2 className="font-bold">{nome}</h2>
    </div>
  );
}
