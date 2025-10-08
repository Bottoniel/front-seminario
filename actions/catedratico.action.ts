"use server"

import { Response } from "@/interfaces/catedratico-interface";
import { BASE_URL } from "@/lib/const"
import axios, { isAxiosError } from "axios"

export const GetCatedraticoInfo = async (catedraticoNombre: string): Promise<Response | undefined> => {
  try {
    const { data }= await axios.get(`${BASE_URL}/estadisticas/${catedraticoNombre}`);
    return data;
  } catch (error) {
    if(isAxiosError(error)) {
      throw new Error(error.response?.data)
    }
    throw new Error("Error en el servidor");
  }
}
