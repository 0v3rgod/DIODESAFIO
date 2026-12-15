# Escrevendo as classes de um Jogo

Terceiro desafio de projeto dos bootcamps da DIO: criar uma classe genérica que represente um herói de aventura, com `nome`, `idade` e `tipo`, além do método `atacar()`.

## Como funciona

- `Heroi` recebe nome, idade e tipo no construtor.
- Os ataques ficam num dicionário (`ATAQUES`), então incluir um novo tipo é só adicionar uma linha.
- Tipos que não estão no dicionário caem no ataque padrão `um ataque desconhecido`.
- A saída segue o formato pedido no desafio (`o {tipo} atacou usando {ataque}`), com nome e idade do herói no meio.

## Como executar

```bash
python3 heroi.py
```

Saída:

```text
o mago Merlin (120 anos) atacou usando magia
o guerreiro Arthur (30 anos) atacou usando espada
o monge Lee (45 anos) atacou usando artes marciais
o ninja Hanzo (28 anos) atacou usando shuriken
```

## Testes

```bash
python3 -m unittest
```
