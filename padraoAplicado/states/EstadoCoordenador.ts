import { StatusProfessor } from "../enums/StatusProfessor";
import { IEstadoProfessor } from "../interfaces/IEstadoProfessor";

export class EstadoCoordenador implements IEstadoProfessor {

    private __estado: StatusProfessor = StatusProfessor.COORDENADOR;

    getStatus(): StatusProfessor {
        return this.__estado;
    }

    promoverAProfessor(): boolean {
        if(this.__estado === StatusProfessor.PROFESSOR){
            return false;
        }

        this.__estado = StatusProfessor.PROFESSOR;
        return true;
    }

    promoverACordenador(): boolean {
        if(this.__estado === StatusProfessor.COORDENADOR){
            return false;
        }

        this.__estado = StatusProfessor.COORDENADOR;
        return true;
    }

    promoverADiretor(): boolean {
        if(this.__estado === StatusProfessor.DIRETOR){
            return false;
        }

        this.__estado = StatusProfessor.DIRETOR;
        return true;
    }
}
