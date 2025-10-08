import * as z from "zod";

export const CatedraticoSchema = z.object({
  catedratico: z.string()
    .min(3, { message : "Debe de tener un minimo de 3 caracteres"})
});
