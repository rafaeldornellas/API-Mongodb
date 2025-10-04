import Cidade from "../model/Cidade.js";

// CRUD
export async function createCidade(data) {
  return await Cidade.create(data);
}

export async function updateCidade(id, data) {
  return await Cidade.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteCidade(id) {
  return await Cidade.findByIdAndDelete(id);
}

export async function findCidade(id) {
  return await Cidade.findById(id);
}

export async function findAllCidades() {
  return await Cidade.find();
}

export async function listarCidadesPorEstado(uf) {
  return await Cidade.find({ 
    "municipio.microrregiao.mesorregiao.UF.sigla": uf.toUpperCase() 
  });
}

export async function buscarCidadePorNome(nome) {
  return await Cidade.findOne({ 
    "municipio.nome": new RegExp(nome, "i") 
  });
}