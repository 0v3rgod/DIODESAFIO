ATAQUES = {
    "mago": "magia",
    "guerreiro": "espada",
    "monge": "artes marciais",
    "ninja": "shuriken",
}


class Heroi:
    def __init__(self, nome, idade, tipo):
        self.nome = nome
        self.idade = idade
        self.tipo = tipo.lower()

    def atacar(self):
        ataque = ATAQUES.get(self.tipo, "um ataque desconhecido")
        print(f"o {self.tipo} {self.nome} ({self.idade} anos) atacou usando {ataque}")


def main():
    herois = [
        Heroi("Merlin", 120, "mago"),
        Heroi("Arthur", 30, "guerreiro"),
        Heroi("Lee", 45, "monge"),
        Heroi("Hanzo", 28, "ninja"),
    ]

    for heroi in herois:
        heroi.atacar()


if __name__ == "__main__":
    main()
