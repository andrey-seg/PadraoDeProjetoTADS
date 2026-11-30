# Relacionamento entre as Classes — Padrão State

## A ideia em uma frase

O `Professor` **não decide** o que fazer ao ser promovido: ele pergunta ao seu
**estado atual** (`EstadoProfessor`, `EstadoCoordenador` ou `EstadoDiretor`),
e é o estado que faz a troca.

## Quem é quem

| Classe / Interface   | Papel                                                        |
|----------------------|--------------------------------------------------------------|
| `Professor`          | O objeto principal. Guarda nome, id, tutorias e o estado atual. |
| `IProfessor`         | Contrato com os métodos públicos do `Professor`.             |
| `IEstadoProfessor`   | Contrato que todo estado precisa seguir.                     |
| `EstadoProfessor`    | Comportamento quando o cargo é PROFESSOR.                    |
| `EstadoCoordenador`  | Comportamento quando o cargo é COORDENADOR.                  |
| `EstadoDiretor`      | Comportamento quando o cargo é DIRETOR.                      |
| `StatusProfessor`    | Enum com o nome do cargo (usado para exibir).                |
| `GerarId`            | Função que gera o id do professor.                           |

## Como elas se ligam

```
            IProfessor
                ▲
                │ implementa
                │
           ┌─────────┐   tem um (__estado)   ┌──────────────────┐
           │Professor│ ────────────────────► │ IEstadoProfessor │
           └─────────┘                       └──────────────────┘
                                                ▲      ▲      ▲
                                    implementa  │      │      │
                                 ┌──────────────┘      │      └──────────────┐
                        EstadoProfessor     EstadoCoordenador        EstadoDiretor
                                 └──────── um cria o outro na troca ─────────┘
```

- **`Professor` implementa `IProfessor`**: segue o contrato público.
- **`Professor` tem um `IEstadoProfessor`**: o campo `__estado` aponta para o
  estado atual. Como o tipo é a interface, ele aceita qualquer um dos três estados.
- **Os três estados implementam `IEstadoProfessor`**: todos têm os mesmos métodos,
  mas cada um responde do seu jeito.
- **Os estados criam uns aos outros**: para trocar de cargo, o estado atual faz
  `professor.setEstado(new EstadoDiretor())`, por exemplo.
- **`StatusProfessor`** só informa o nome do cargo, via `getStatus()`.
- **`GerarId`** é usado pelo construtor do `Professor` para gerar o id.

## Exemplo passo a passo

```ts
const professor = new Professor("Leandro"); // começa em EstadoProfessor
professor.promoverADiretor();               // true
```

1. `Professor.promoverADiretor()` repassa para `__estado.promoverADiretor(this)`.
2. `EstadoProfessor` chama `professor.setEstado(new EstadoDiretor())`.
3. Agora `__estado` é um `EstadoDiretor` e `getStatus()` retorna `DIRETOR`.
4. Se chamar `promoverADiretor()` de novo, `EstadoDiretor` retorna `false`
   (já é diretor).

## Transições possíveis

| Estado atual | → PROFESSOR | → COORDENADOR | → DIRETOR |
|--------------|:-----------:|:-------------:|:---------:|
| PROFESSOR    | `false`     | ✔             | ✔         |
| COORDENADOR  | ✔           | `false`       | ✔         |
| DIRETOR      | ✔           | ✔             | `false`   |

## Por que usar assim

Sem o padrão, o `Professor` teria vários `if (status === ...)` em cada método.
Com o State, cada cargo tem sua própria classe com suas regras, e o `Professor`
fica simples: só repassa a chamada para o estado atual.
