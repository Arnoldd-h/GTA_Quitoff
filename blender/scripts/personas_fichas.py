"""Ficha de cada persona realista: proporciones, rasgos, piel, pelo y ropa. Los pasos personas_*.py la leen; para una persona nueva se agrega aqui otra ficha.
macro: 0 a 1 segun MPFB (age .5 = 25 anos, .75 = 58; height .43 = 1,67 m). formas: controles de MPFB; "*-" aplica a los dos lados.
prendas, de dentro hacia fuera: de = (recurso CC0 de MakeHuman, numero de pieza); niveles = subdivisiones para simular; crece = cuanto se alarga la tela por zonas para que arrugue."""

FICHAS = {
    "p01": dict(
        nombre="Vecino de unos 50 anos, 1,67 m, con chaqueta, camisa y mezclilla",
        macro=dict(gender=1.0, age=.68, muscle=.54, weight=.60, height=.43, proportions=.50, race=dict(asian=.52, caucasian=.36, african=.12)),
        formas={
            "nose/nose-hump-incr": .62, "nose/nose-width2-incr": .30, "nose/nose-width3-incr": .28, "nose/nose-volume-incr": .20, "nose/nose-point-down": .22, "nose/nose-scale-vert-incr": .12,
            "cheek/*-cheek-bones-incr": .68, "cheek/*-cheek-volume-decr": .18, "cheek/*-cheek-inner-decr": .15, "chin/chin-width-incr": .38, "chin/chin-prominent-incr": .12, "head/head-square": .28, "head/head-fat-incr": .10,
            "eyes/*-eye-eyefold-down": .42, "eyes/*-eye-bag-incr": .50, "eyes/*-eye-corner2-down": .16, "eyes/*-eye-epicanthus-in": .15, "eyebrows/eyebrows-trans-down": .18,
            "mouth/mouth-laugh-lines-out": .65, "mouth/mouth-scale-horiz-incr": .28, "mouth/mouth-lowerlip-volume-incr": .15, "mouth/mouth-angles-up": .22, "mouth/mouth-upperlip-volume-decr": .15,
            "head/head-age-incr": .60, "forehead/forehead-trans-backward": .15, "ears/*-ear-scale-incr": .28, "ears/*-ear-lobe-incr": .35, "neck/neck-scale-horiz-incr": .28, "neck/neck-double-incr": .15,
        },
        asimetria={"cheek/*-cheek-bones-incr": .82, "eyes/*-eye-eyefold-down": 1.25, "eyes/*-eye-bag-incr": .85, "ears/*-ear-scale-incr": 1.2},
        pose=dict(brazo=13, codo=17, palma=28, pies=(7, 12), separa=.035),
        piel=dict(mezcla={"old_asian_male": .55, "middleage_asian_male": .45}, tono=(171, 124, 96), barba=.75, canas=.45, arrugas=1.0, cejas="eyebrow012", semilla=11),
        zapatos="shoes01", zapatos_color=dict(por=(.42, .40, .42), viveza=.85, polvo=.30, polvo_alto=.05),
        pelo=dict(de="short02", sube=.016, atras=.010),      # el flequillo se levanta y se echa atras
        aligera=dict(chaqueta=2700),
        prendas=[
            dict(n="pantalon", de=("male_casualsuit05", 1), tela="mezclilla", niveles=2, fija="cintura", crece=dict(base=.015, rodilla=.075, bajo=.085),
                 color=dict(por=(.62, .66, .74), viveza=.80, polvo=.35, polvo_alto=.20)),
            dict(n="camisa", de=("male_casualsuit05", 2), tela="camisa", niveles=2, sigue=True,
                 color=dict(cuadros=dict(base=(176, 168, 150), franjas=[((44, 54, 82), .042, .014, 0, 1.), ((122, 36, 38), .042, .0035, .5, .9), ((44, 54, 82), .042, .0022, .30, .7)]))),
            dict(n="chaqueta", de=("male_casualsuit05", 0), tela="abrigo", niveles=2, fija="cuello", crece=dict(base=.020, codo=.100, manga=.070),
                 color=dict(tinte=(56, 62, 74), contraste=1.15, polvo=0.)),
            dict(n="solapa", de=("male_casualsuit05", 3), tela="abrigo", niveles=2, pega="chaqueta", color=dict(tinte=(54, 60, 72), contraste=1.15)),
        ],
    ),
}

# Comparten el patrón de sastrería, pero se ajusta y simula de nuevo para cada cuerpo.
def vecino(ide, nombre, macro, rasgos, piel, pelo, chaqueta, camisa, pantalon):
    from copy import deepcopy
    f = FICHAS[ide] = deepcopy(FICHAS["p01"])
    f["nombre"] = nombre
    f["macro"].update(macro)
    f["formas"].update(rasgos)
    f["piel"].update(piel)
    f["pelo"] = pelo
    for p in f["prendas"]:
        if p["n"] == "camisa":
            p["color"]["cuadros"]["base"] = camisa
        else:
            p["color"] = dict(tinte=pantalon if p["n"]=="pantalon" else chaqueta, contraste=1.08)


vecino("p02", "Andrés, chaqueta de pana rojiza", dict(age=.52, weight=.45, height=.54, muscle=.49),
       {"head/head-age-incr":.04, "head/head-square":.06, "nose/nose-hump-incr":.18,
        "eyes/*-eye-bag-incr":.07, "mouth/mouth-laugh-lines-out":.08, "neck/neck-double-incr":0.},
       dict(semilla=28, mezcla={"middleage_asian_male":1.}, tono=(182,130,97), barba=.36, arrugas=.22, canas=.02),
       dict(de="short01",color=(.013,.009,.007)), (125,53,38), (156,179,189), (54,50,47))
vecino("p03", "Manuel, chaqueta verde y pantalón de gabardina", dict(age=.81, weight=.65, height=.40, muscle=.42),
       {"head/head-age-incr":.86, "head/head-square":.12, "nose/nose-width2-incr":.54,
        "eyes/*-eye-bag-incr":.66, "chin/chin-width-incr":.54, "head/head-fat-incr":.25},
       dict(semilla=72, mezcla={"old_asian_male":1.}, tono=(153,105,79), barba=.48, arrugas=1.21, canas=.87),
       dict(de="short02",sube=.023,atras=.015,color=(.086,.079,.073)), (52,77,59), (208,179,128), (139,113,84))
