import { Router } from "express";
import {
  create,
  list,
  findOne,
  update,
  remove,
  getCidadesPorEstado,
  getCidadePorNome
} from "../controllers/CidadeController.js";

const router = Router();

router.post("/cidade", create);
router.get("/cidades", list);
router.get("/cidade/:id", findOne);
router.put("/cidade/:id", update);
router.delete("/cidade/:id", remove);

// extras
router.get("/cidades/estado/:uf", getCidadesPorEstado);
router.get("/cidades/nome/:nome", getCidadePorNome);

export default router;