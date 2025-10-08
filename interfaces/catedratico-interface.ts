export type Response = Catedratico[]

export interface Catedratico {
  profesor: string
  curso: string
  totalEvaluaciones: number
  promP1: number
  promP2: number
  promP3: number
  promP4: number
  promP5: number
  promedioGeneral: number
}
