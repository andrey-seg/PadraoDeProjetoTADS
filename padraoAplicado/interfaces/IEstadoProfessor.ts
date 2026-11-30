import { StatusProfessor } from "../enums/StatusProfessor";
import type { Professor } from "../models/Professor";

export interface IEstadoProfessor {

    getStatus(): StatusProfessor;

    promoverAProfessor(professor: Professor): boolean;
    promoverACordenador(professor: Professor): boolean;
    promoverADiretor(professor: Professor): boolean;
}
