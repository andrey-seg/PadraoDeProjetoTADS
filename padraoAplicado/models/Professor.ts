import { GerarId } from "../common/GerarId";
import { StatusProfessor } from "../enums/StatusProfessor";
import { IProfessor } from "../interfaces/IProfessor";
import { IEstadoProfessor } from "../interfaces/IEstadoProfessor";
import { EstadoProfessor } from "../states/EstadoProfessor";

export class Professor implements IProfessor {

    private __id: string;
    private __estado: IEstadoProfessor;
    private __nome: string;
    private __tutoria: string[];

    constructor(nome: string) {

        this.__id = GerarId(nome);
        this.__estado = new EstadoProfessor(); // estado inicial
        this.__nome = nome;
        this.__tutoria = [];
    }

    setEstado(estado: IEstadoProfessor): void {
        this.__estado = estado;
    }

    getId(): string {
        return this.__id;
    }

    getStatus(): StatusProfessor {
        return this.__estado.getStatus();
    }

    getNome(): string {
        return this.__nome;
    }

    getTutoria(): string[] {
        return this.__tutoria;
    }

    setTutoria(materia: string): boolean {

        this.__tutoria.push(materia);
        return true;
    }

    // delega ao estado atual — sem if
    promoverAProfessor(): boolean {
        return this.__estado.promoverAProfessor(this);
    }

    promoverACordenador(): boolean {
        return this.__estado.promoverACordenador(this);
    }

    promoverADiretor(): boolean {
        return this.__estado.promoverADiretor(this);
    }
}
