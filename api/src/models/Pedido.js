//pedido 

import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente", required: true },
    automovel: { type: mongoose.Schema.Types.ObjectId, ref: "Automovel", required: true },
    dataInicio: { type: Date, required: true },
    dataFim: { type: Date, required: true },

    status: {
      type: String,
      enum: ["Em análise", "Aprovado", "Reprovado", "Cancelado", "Contrato em execução"],
      default: "Em análise",
    },

    // resultado da avaliacao financeira
    avaliacao: {
      agente: { type: mongoose.Schema.Types.ObjectId, ref: "Agente" },
      data: { type: Date },
      avaliacao: { type: String, enum: ["aprovado", "reprovado"] },
      observacao: { type: String, trim: true },
    },
  },
  { timestamps: true } 
);

export default mongoose.model("Pedido", schema);