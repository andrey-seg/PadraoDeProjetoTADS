import { GerarId } from "../common/GerarId";
import { StatusProfessor } from "../enums/StatusProfessor";
import { IProfessor } from "../interfaces/IProfessor";

export class Professor implements IProfessor {

    private __id: string;
    private __estado: StatusProfessor;
    private __nome: string;
    private __tutoria: string[];

    constructor(nome: string) {

        this.__id = GerarId(nome);
        this.__estado = StatusProfessor.PROFESSOR; // estado inicial
        this.__nome = nome;
        this.__tutoria = [];
    }

    getId(): string {
        return this.__id;
    }

    getStatus(): StatusProfessor {
        return this.__estado;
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
