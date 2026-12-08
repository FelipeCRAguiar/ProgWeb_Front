import { useEffect, useState } from "react";
import { listarAnimais } from "@/services/animals/animalsService";
import { mapearAnimal, AnimalTela } from "@/data/animals/animals.mapper";

const animaisPorPagina = 4;

export function useAnimais() {
  const [dados, setDados] = useState<AnimalTela[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [mostrarSugestoes, setMostrarSugestoes] = useState(false);
  const [porte, setPorte] = useState("");
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    async function carregar() {
      try {
        const animais = await listarAnimais();
        setDados(animais.map((animal) => mapearAnimal(animal)));
      } catch {
        setErro("Não foi possível carregar os animais.");
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  const animaisFiltrados = dados.filter((animal) => {
    const nomeCombina = animal.nome.toLowerCase().includes(busca.toLowerCase());
    const porteCombina = porte === "" || animal.porte === porte;
    return nomeCombina && porteCombina;
  });

  const totalPaginas = Math.ceil(animaisFiltrados.length / animaisPorPagina) || 1;
  const inicio = (pagina - 1) * animaisPorPagina;
  const animaisDaPagina = animaisFiltrados.slice(inicio, inicio + animaisPorPagina);

  const sugestoes = busca === "" ? [] : animaisFiltrados.map((animal) => animal.nome);

  function buscar(texto: string) {
    setBusca(texto);
    setMostrarSugestoes(true);
    setPagina(1);
  }

  function selecionar(nome: string) {
    setBusca(nome);
    setMostrarSugestoes(false);
    setPagina(1);
  }

  function filtrar(novoPorte: string) {
    setPorte(novoPorte);
    setPagina(1);
  }

  return {
    animais: animaisDaPagina,
    carregando,
    erro,
    busca,
    sugestoes,
    mostrarSugestoes,
    pagina,
    totalPaginas,
    buscar,
    selecionar,
    filtrar,
    mudarPagina: setPagina,
  };
}