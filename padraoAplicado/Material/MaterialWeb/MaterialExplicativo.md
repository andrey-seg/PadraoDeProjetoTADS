# Material Web — Padrão State

Links externos para estudar o padrão **State** (Estado), usado neste projeto
para controlar o cargo do `Professor` (PROFESSOR → COORDENADOR → DIRETOR).

## Leitura

### Refactoring.Guru — State (PT-BR)
🔗 [Abrir página do State](https://refactoring.guru/pt-br/design-patterns/state)

Explica o padrão do zero: o problema das máquinas de estado cheias de `if/switch`,
a solução de separar cada estado em uma classe, a estrutura UML, quando aplicar,
prós e contras e a relação com outros padrões. **Comece por aqui.**

### Refactoring.Guru — Exemplo em TypeScript
🔗 [Abrir exemplo em TypeScript](https://refactoring.guru/pt-br/design-patterns/state/typescript/example)

Código conceitual em TypeScript (comentários em inglês) com `Context`, uma classe
abstrata `State` e dois estados concretos que trocam o estado do contexto.
É a mesma linguagem deste projeto, então serve para comparar lado a lado.

## Vídeos

| Vídeo | Idioma | Linguagem do exemplo |
|-------|--------|----------------------|
| [▶ Vídeo 1 (PT-BR)](https://www.youtube.com/watch?v=OrCgWzpNszk) | Português (BR) | PHP |
| [▶ Vídeo 2 (EN)](https://www.youtube.com/watch?v=gMyRtqwxr10) | Inglês (EUA) | TypeScript |

## Comparando com este projeto

Os nomes mudam de material para material, mas os papéis são os mesmos:

| Refactoring.Guru  | Neste projeto                                           |
|-------------------|---------------------------------------------------------|
| `Context`         | `Professor`                                             |
| `State`           | `IEstadoProfessor` (aqui é interface, lá é classe abstrata) |
| `ConcreteStateA/B`| `EstadoProfessor`, `EstadoCoordenador`, `EstadoDiretor` |
| `transitionTo()`  | `setEstado()`                                           |
| `request1()`      | `promoverAProfessor()`, `promoverACordenador()`, ...    |

## Sugestão de ordem de estudo

1. Ler a página do Refactoring.Guru (conceito).
2. Assistir a um dos vídeos (PT-BR ou EN).
3. Ver o exemplo em TypeScript do Refactoring.Guru.
4. Ler [RelacionamentoClasses.md](../RelacionamentoClasses.md) e o [DiagramaSimples.pdf](../DiagramaSimples.pdf).
5. Rodar o projeto: `npx tsx index.ts` (dentro de `padraoAplicado/`).
