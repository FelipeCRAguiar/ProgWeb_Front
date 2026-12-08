export type Depoimento = {
  id: number;
  authorName: string;
  text: string;
  photoUrl: string | null;
  date: string;
};

export type DepoimentoTela = {
  id: number;
  autor: string;
  texto: string;
  foto?: string;
  data: string;
  dataFormulario: string;
};

export function mapearDepoimento(depoimento: Depoimento): DepoimentoTela {
  const dataFormulario = depoimento.date.slice(0, 10);
  const [ano, mes, dia] = dataFormulario.split("-");

  return {
    id: depoimento.id,
    autor: depoimento.authorName,
    texto: depoimento.text,
    foto: depoimento.photoUrl || undefined,
    data: `${dia}/${mes}/${ano}`,
    dataFormulario,
  };
}
