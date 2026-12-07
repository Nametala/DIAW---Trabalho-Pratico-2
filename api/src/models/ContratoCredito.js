import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    pedido: { type: mongoose.Schema.Types.ObjectId, ref: "Pedido", required: true, unique: true },
    banco: { type: mongoose.Schema.Types.ObjectId, ref: "Agente", required: true },
    valorFinanciado: { type: Number, required: true, min: 0 },
    prazoMeses: { type: Number, required: true, min: 1 },
    situacao: { type: String, enum: ["ativo", "quitado", "cancelado"], default: "ativo" },
  },
  { timestamps: true }
);

export default mongoose.model("ContratoCredito", schema);