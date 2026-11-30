import { StatusProfessor } from "../enums/StatusProfessor";

export interface IProfessor{

    getId(): string;

    getStatus(): StatusProfessor;
    
    getNome(): string;

    getTutoria(): string[];
    setTutoria(materia: string): boolean;

    promoverAProfessor(): boolean;
    promoverACordenador(): boolean;
    promoverADiretor(): boolean;    
}