import { StatusProfessor } from "../enums/StatusProfessor";
import { IEstadoProfessor } from "../interfaces/IEstadoProfessor";
import type { Professor } from "../models/Professor";
import { EstadoProfessor } from "./EstadoProfessor";
import { EstadoDiretor } from "./EstadoDiretor";

export class EstadoCoordenador implements IEstadoProfessor {

    getStatus(): StatusProfessor {
        return StatusProfessor.COORDENADOR;
    }

    promoverAProfessor(professor: Professor): boolean {
        professor.setEstado(new EstadoProfessor());
        return true;
    }

    promoverACordenador(_professor: Professor): boolean {
        return false; // já é coordenador
    }

    promoverADiretor(professor: Professor): boolean {
        professor.setEstado(new EstadoDiretor());
        return true;
    }
}
