import { dataParaApi } from './formatadores';

export function prepararUsuario(usuario) {
  return {
    id: usuario.id,
    nome: usuario.username,
    email: usuario.email,
    telefone: usuario.phone || '',
    aniversario: usuario.birthday,
    cpf: usuario.cpf,
    profile: usuario.profile
  };
}

export function montarAtualizacaoUsuario(nome, email, telefone, aniversario, cpf) {
  if (cpf.length !== 11) {
    throw new Error('O CPF precisa ter 11 números.');
  }

  return {
    username: nome.trim(),
    email: email.trim(),
    phone: telefone,
    birthday: dataParaApi(aniversario),
    cpf: cpf
  };
}
