import { StatusProfessor } from "../enums/StatusProfessor";

export interface IEstadoProfessor {

    getStatus(): StatusProfessor;

    promoverAProfessor(): boolean;
    promoverACordenador(): boolean;
    promoverADiretor(): boolean;
}
