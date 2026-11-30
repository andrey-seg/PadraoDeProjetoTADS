import { Professor } from "./models/Professor";

const professor = new Professor("Leandro");
professor.setTutoria("Matematica");

console.log(`Status inicial: ${professor.getStatus()}`);                              // PROFESSOR

console.log(`Promover PROFESSOR a DIRETOR: ${professor.promoverADiretor()}`);         // true
console.log(`Status atual: ${professor.getStatus()}`);                                // DIRETOR

console.log(`Promover DIRETOR a DIRETOR: ${professor.promoverADiretor()}`);           // false (já é diretor)

console.log(`Rebaixar DIRETOR a COORDENADOR: ${professor.promoverACordenador()}`);    // true
console.log(`Status atual: ${professor.getStatus()}`);                                // COORDENADOR

console.log(`Rebaixar COORDENADOR a PROFESSOR: ${professor.promoverAProfessor()}`);   // true
console.log(`Status atual: ${professor.getStatus()}`);                                // PROFESSOR

console.log(`Promover PROFESSOR a COORDENADOR: ${professor.promoverACordenador()}`);  // true
console.log(`Status final: ${professor.getStatus()}`);                                // COORDENADOR
