import mongoose from "mongoose";

const cidadeSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  nome: { type: String, required: true, trim: true },
  municipio: {
    id: { type: Number },
    nome: { type: String, required: true },
    microrregiao: {
      id: { type: Number },
      nome: { type: String },
      mesorregiao: {
        id: { type: Number },
        nome: { type: String },
        UF: {
          id: { type: Number },
          sigla: { type: String, required: true },
          nome: { type: String },
          regiao: {
            id: { type: Number },
            sigla: { type: String },
            nome: { type: String }
          }
        }
      }
    }
  }
});

export default mongoose.model("Cidade", cidadeSchema);