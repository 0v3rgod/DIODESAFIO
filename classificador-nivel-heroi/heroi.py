nome = "Overgod"

while True:
    entrada = input("Digite o XP do herói (ou 'sair'): ")

    if entrada.strip().lower() == "sair":
        break

    try:
        xp = int(entrada)
    except ValueError:
        print("XP inválido. Digite um número inteiro ou 'sair'.")
        continue

    if xp <= 1000:
        nivel = "Ferro"
    elif xp <= 2000:
        nivel = "Bronze"
    elif xp <= 5000:
        nivel = "Prata"
    elif xp <= 7000:
        nivel = "Ouro"
    elif xp <= 8000:
        nivel = "Platina"
    elif xp <= 9000:
        nivel = "Ascendente"
    elif xp <= 10000:
        nivel = "Imortal"
    else:
        nivel = "Radiante"

    print(f"O Herói de nome {nome} está no nível de {nivel}")