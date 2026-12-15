import unittest
from contextlib import redirect_stdout
from io import StringIO

from heroi import Heroi


class HeroiTest(unittest.TestCase):
    def ataque_de(self, heroi):
        saida = StringIO()
        with redirect_stdout(saida):
            heroi.atacar()
        return saida.getvalue().strip()

    def test_cada_tipo_usa_o_ataque_certo(self):
        esperado = {
            "mago": "magia",
            "guerreiro": "espada",
            "monge": "artes marciais",
            "ninja": "shuriken",
        }

        for tipo, ataque in esperado.items():
            with self.subTest(tipo=tipo):
                heroi = Heroi("Teste", 20, tipo)
                self.assertEqual(
                    self.ataque_de(heroi),
                    f"o {tipo} Teste (20 anos) atacou usando {ataque}",
                )

    def test_tipo_desconhecido(self):
        heroi = Heroi("Teste", 20, "bardo")
        self.assertEqual(
            self.ataque_de(heroi),
            "o bardo Teste (20 anos) atacou usando um ataque desconhecido",
        )


if __name__ == "__main__":
    unittest.main()
