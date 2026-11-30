import { StatusProfessor } from "../enums/StatusProfessor";
import { IEstadoProfessor } from "../interfaces/IEstadoProfessor";
import { Professor } from "../models/Professor";
import { EstadoCoordenador } from "./EstadoCoordenador";
import { EstadoDiretor } from "./EstadoDiretor";

export class EstadoProfessor implements IEstadoProfessor {

    getStatus(): StatusProfessor {
        return StatusProfessor.PROFESSOR;
    }

    promoverAProfessor(_professor: Professor): boolean {
        return false; // já é professor
    }

    promoverACordenador(professor: Professor): boolean {
        professor.setEstado(new EstadoCoordenador());
        return true;
    }

    promoverADiretor(_professor: Professor): boolean {
        _professor.setEstado(new EstadoDiretor());
        return true; 
    }
}
