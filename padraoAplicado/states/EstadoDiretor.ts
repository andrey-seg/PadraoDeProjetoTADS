import { StatusProfessor } from "../enums/StatusProfessor";
import { IEstadoProfessor } from "../interfaces/IEstadoProfessor";
import type { Professor } from "../models/Professor";
import { EstadoProfessor } from "./EstadoProfessor";
import { EstadoCoordenador } from "./EstadoCoordenador";

export class EstadoDiretor implements IEstadoProfessor {

    getStatus(): StatusProfessor {
        return StatusProfessor.DIRETOR;
    }

    promoverAProfessor(professor: Professor): boolean {
        professor.setEstado(new EstadoProfessor());
        return true;
    }

    promoverACordenador(professor: Professor): boolean {
        professor.setEstado(new EstadoCoordenador());
        return true;
    }

    promoverADiretor(_professor: Professor): boolean {
        return false; // já é diretor
    }
}
