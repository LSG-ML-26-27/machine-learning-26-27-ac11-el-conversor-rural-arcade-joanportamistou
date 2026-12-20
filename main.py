def afegir_opcio(text: str, icona: Image, index: number):
    # Afegeix una opcio al menu que s'esta construint.
    textos_opcions.append(text)
    icones_opcions.append(icona)
    indexs_opcions.append(index)
# menus (extensio arcade-mini-menu) ---
def configurar_menu(nou_estat: number):
    global estat, textos_opcions, icones_opcions, indexs_opcions
    # Buida les llistes per comencar a construir un menu nou.
    estat = nou_estat
    textos_opcions = []
    icones_opcions = []
    indexs_opcions = []
def mostrar_taula():
    # Mostra la taula d'equivalencies com un menu amb icones.
    configurar_menu(estat_taula)
    afegir_opcio("6 kg = 1 gallina", icona_gallina, 0)
    afegir_opcio("2 kg = 1.5 kg patates", icona_patata, 0)
    afegir_opcio("5 kg = 1 cabra", icona_cabra, 0)
    afegir_opcio("3 kg = 12 ous", icona_ous, 0)
    afegir_opcio("12 kg = 1 cavall", icona_cavall, 0)
    mostrar_menu("TAULA (kg de llenya)")
# Esdeveniments del menu
# Programa principal
def iniciar():
    # Pantalla de benvinguda i menu principal.
    scene.set_background_color(color_fons)
    game.splash("El conversor rural", "A: triar   B: enrere")
    obrir_menu_principal()
def de_llenya(index2: number, kg: number):
    # Retorna quantes unitats d'un producte s'obtenen amb uns kg de llenya.
    return kg / kg_llenya[index2]
# dialegs  :
def demanar_quantitat(index3: number):
    global valor22, error
    # Demana una quantitat del producte i la valida.
    # Retorna la quantitat o -1 si no es valida.
    valor22 = game.ask_for_number(preguntes[index3], 6)
    error = validar_quantitat(index3, valor22)
    if error != "":
        music.play_tone(131, music.beat(BeatFraction.HALF))
        game.show_long_text("ERROR! " + error, DialogLayout.CENTER)
        return -1
    return valor22
def sortir():
    # Tanca l'aplicacio amb un missatge de comiat.
    game.show_long_text("Fins aviat, vei/na d'Alcubilla!", DialogLayout.BOTTOM)
    game.over(True, effects.confetti)
def obrir_menu_productes(titol: str, inclou_llenya: bool, exclos: number, nou_estat2: number):
    global j
    # Mostra el submenu de productes.
    # inclou_llenya -> si la llenya apareix com a opcio
    # exclos        -> index d'un producte a amagar (-1 per cap)
    # nou_estat     -> estat_producte (origen) o estat_desti (desti)
    configurar_menu(nou_estat2)
    while j <= len(noms) - 1:
        if (j != llenya or inclou_llenya) and j != exclos:
            afegir_opcio(noms[j], icones[j], j)
        j += 1
    mostrar_menu(titol)
def a_llenya(index4: number, quantitat: number):
    # Retorna els kg de llenya equivalents a una quantitat d'un producte.
    return quantitat * kg_llenya[index4]
def validar_quantitat(index5: number, quantitat2: number):
    # Comprova la quantitat introduida.
    # Retorna "" si es correcta o un missatge d'error en cas contrari.
    if quantitat2 <= 0:
        return "La quantitat ha de ser mes gran que 0. Res de -2 cabres!"
    if quantitat2 > max_quantitat:
        return "Massa quantitat! El maxim es " + ("" + str(max_quantitat)) + "."
    if sencers[index5] and quantitat2 != Math.floor(quantitat2):
        return "Els animals i els ous nomes es poden canviar " + "sencers i vius!"
    return ""
def mostrar_menu(titol2: str):
    global element, elements, i, menu_actual
    # Crea el sprite del menu amb les opcions afegides i li dona estil.
    element = miniMenu.create_menu_item("...")
    elements = [element]
    while i <= len(textos_opcions) - 1:
        element = miniMenu.create_menu_item(textos_opcions[i], icones_opcions[i])
        if i == 0:
            elements = [element]
        else:
            elements.append(element)
        i += 1
    menu_actual = miniMenu.create_menu_from_array(elements)
    miniMenu.set_title(menu_actual, titol2)
    miniMenu.set_dimensions(menu_actual, 150, 104)
    menu_actual.x = 80
    menu_actual.y = 60
    # Estil: fons beix, titol marro, opcio triada en groc
    miniMenu.set_menu_style_property(menu_actual,
        miniMenu.MenuStyleProperty.BACKGROUND_COLOR,
        color_menu)
    miniMenu.set_menu_style_property(menu_actual,
        miniMenu.MenuStyleProperty.BORDER_COLOR,
        color_capcalera)
    miniMenu.set_style_property(menu_actual,
        miniMenu.StyleKind.TITLE,
        miniMenu.StyleProperty.BACKGROUND,
        color_capcalera)
    miniMenu.set_style_property(menu_actual,
        miniMenu.StyleKind.TITLE,
        miniMenu.StyleProperty.FOREGROUND,
        color_text_clar)
    miniMenu.set_style_property(menu_actual,
        miniMenu.StyleKind.DEFAULT,
        miniMenu.StyleProperty.FOREGROUND,
        color_text)
    miniMenu.set_style_property(menu_actual,
        miniMenu.StyleKind.DEFAULT,
        miniMenu.StyleProperty.BACKGROUND,
        color_menu)
    miniMenu.set_style_property(menu_actual,
        miniMenu.StyleKind.SELECTED,
        miniMenu.StyleProperty.BACKGROUND,
        color_seleccio)
    miniMenu.set_style_property(menu_actual,
        miniMenu.StyleKind.SELECTED,
        miniMenu.StyleProperty.FOREGROUND,
        color_text)
    # Botons del menu
    
    def on_button_pressed_a(selection, selected_index):
        global opcio2
        # Boto A: tanca el menu i executa l'opcio triada.
        opcio2 = indexs_opcions[selected_index]
        miniMenu.close(menu_actual)
        if estat == estat_principal:
            triar_opcio_principal(opcio2)
        elif estat == estat_producte:
            triar_producte(opcio2)
        elif estat == estat_desti:
            triar_desti(opcio2)
        elif estat == estat_taula:
            obrir_menu_principal()
    miniMenu.on_button_pressed(menu_actual, miniMenu.Button.A, on_button_pressed_a)
    
    
    def on_button_pressed_b(selection2, selected_index2):
        # Boto B: torna al menu principal.
        if estat != estat_principal:
            miniMenu.close(menu_actual)
            obrir_menu_principal()
    miniMenu.on_button_pressed(menu_actual, miniMenu.Button.B, on_button_pressed_b)
    
    
    def on_selection_changed(selection3, selected_index3):
        # So curt cada vegada que es mou la seleccio.
        music.play_tone(880, music.beat(BeatFraction.SIXTEENTH))
    miniMenu.on_selection_changed(menu_actual, on_selection_changed)
    
def descriure_quantitat(index6: number, quantitat3: number):
    global valor2
    # Retorna un text del tipus '3 gallines' o '1.5 kg de patates'.
    valor2 = arrodonir(quantitat3)
    if valor2 == 1:
        return "1 " + singulars[index6]
    return "" + str(valor2) + " " + unitats[index6]
def obrir_menu_principal():
    # Mostra el menu principal (tipus d'operacio).
    configurar_menu(estat_principal)
    afegir_opcio("Comprar producte", icona_gallina, mode_comprar)
    afegir_opcio("Gastar llenya", icona_llenya, mode_gastar)
    afegir_opcio("Vendre producte", icona_patata, mode_vendre)
    afegir_opcio("Intercanvi lliure", icona_intercanvi, mode_intercanvi)
    afegir_opcio("Taula conversio", icona_taula, mode_taula)
    afegir_opcio("Sortir", icona_sortir, mode_sortir)
    mostrar_menu("CONVERSOR RURAL")
def triar_desti(index7: number):
    # Calcula l'intercanvi lliure entre dos productes qualssevol.
    mostrar_resultat("Per " + descriure_quantitat(origen_intercanvi, quantitat_intercanvi),
        "reps " + calcular_canvi(origen_intercanvi, quantitat_intercanvi, index7))
    obrir_menu_principal()
# --- Logica de conversio (sense GUI) ---
def arrodonir(valor: number):
    # Arrodoneix un valor a dues xifres decimals.
    return Math.round(valor * 100) / 100
# Gestiona el producte triat segons el mode actual.
def triar_producte(index8: number):
    global quantitat5, origen_intercanvi, quantitat_intercanvi
    if mode_actual == mode_comprar:
        quantitat5 = demanar_quantitat(index8)
        if quantitat5 > 0:
            mostrar_resultat("Per " + descriure_quantitat(index8, quantitat5),
                "necessites " + calcular_canvi(index8, quantitat5, llenya))
        obrir_menu_principal()
    elif mode_actual == mode_gastar:
        quantitat5 = demanar_quantitat(llenya)
        if quantitat5 > 0:
            mostrar_resultat("Amb " + descriure_quantitat(llenya, quantitat5),
                "obtens " + calcular_canvi(llenya, quantitat5, index8))
        obrir_menu_principal()
    elif mode_actual == mode_vendre:
        quantitat5 = demanar_quantitat(index8)
        if quantitat5 > 0:
            mostrar_resultat("Si dones " + descriure_quantitat(index8, quantitat5),
                "reps " + calcular_canvi(index8, quantitat5, llenya))
        obrir_menu_principal()
    elif mode_actual == mode_intercanvi:
        quantitat5 = demanar_quantitat(index8)
        if quantitat5 > 0:
            origen_intercanvi = index8
            quantitat_intercanvi = quantitat5
            obrir_menu_productes("PER QUE HO CANVIES?", True, index8, estat_desti)
        else:
            obrir_menu_principal()
# --- Controladors de cada operacio ---
def triar_opcio_principal(opcio: number):
    global mode_actual
    # Executa l'opcio triada al menu principal.
    mode_actual = opcio
    if opcio == mode_comprar:
        obrir_menu_productes("QUE VOLS COMPRAR?", False, -1, estat_producte)
    elif opcio == mode_gastar:
        obrir_menu_productes("QUE VOLS OBTENIR?", False, -1, estat_producte)
    elif opcio == mode_vendre:
        obrir_menu_productes("QUE VOLS VENDRE?", False, -1, estat_producte)
    elif opcio == mode_intercanvi:
        obrir_menu_productes("QUE DONES?", True, -1, estat_producte)
    elif opcio == mode_taula:
        mostrar_taula()
    elif opcio == mode_sortir:
        sortir()
def calcular_canvi(origen: number, quantitat4: number, desti: number):
    global kg2, unitats_desti, senceres, sobrant, text3
    # Calcula el canvi d'un producte origen a un producte desti.
    # Si el desti nomes es pot donar sencer (animals, ous) es retorna
    # el nombre d'unitats senceres i la llenya que sobra.
    kg2 = a_llenya(origen, quantitat4)
    unitats_desti = de_llenya(desti, kg2)
    if not (sencers[desti]):
        return descriure_quantitat(desti, unitats_desti)
    senceres = Math.floor(unitats_desti + 0.000001)
    sobrant = arrodonir(kg2 - a_llenya(desti, senceres))
    if senceres == 0:
        return "cap. No arriba! Cal un minim de " + ("" + str(arrodonir(kg_llenya[desti]))) + " kg de llenya."
    text3 = descriure_quantitat(desti, senceres)
    if sobrant > 0:
        text3 = "" + text3 + " i sobren " + ("" + str(sobrant)) + " kg de llenya"
    return text3
def mostrar_resultat(titol3: str, text2: str):
    # Mostra el resultat d'una conversio en un dialeg.
    music.ba_ding.play()
    game.show_long_text("" + titol3 + " " + text2, DialogLayout.CENTER)
"""

limit per evitar valors absurds

"""
"""

Estats de la maquina d'estats de la GUI

"""
"""

Modes del menu principal (index de l'opcio)

"""
"""

Index del producte "llenya" dins la llista de productes

"""
text3 = ""
sobrant = 0
senceres = 0
unitats_desti = 0
kg2 = 0
quantitat5 = 0
quantitat_intercanvi = 0
origen_intercanvi = 0
valor2 = 0
opcio2 = 0
i = 0
elements: List[miniMenu.MenuItem] = []
element: miniMenu.MenuItem = None
llenya = 0
j = 0
error = ""
valor22 = 0
menu_actual: Sprite = None
indexs_opcions: List[number] = []
icones_opcions: List[Image] = []
textos_opcions: List[str] = []
mode_comprar = 0
mode_actual = 0
estat_principal = 0
estat = 0
icones: List[Image] = []
sencers: List[bool] = []
kg_llenya: List[number] = []
preguntes: List[str] = []
singulars: List[str] = []
unitats: List[str] = []
noms: List[str] = []
icona_sortir: Image = None
icona_intercanvi: Image = None
icona_taula: Image = None
icona_cavall: Image = None
icona_ous: Image = None
icona_cabra: Image = None
icona_patata: Image = None
icona_gallina: Image = None
icona_llenya: Image = None
mode_sortir = 0
mode_taula = 0
mode_intercanvi = 0
mode_vendre = 0
mode_gastar = 0
estat_taula = 0
estat_desti = 0
estat_producte = 0
max_quantitat = 0
color_menu = 0
color_text_clar = 0
color_text = 0
color_seleccio = 0
color_capcalera = 0
color_fons = 0
# El conversor rural - AC11 MakeCode Arcade
# Mercat d'intercanvi d'Alcubilla de Avellaneda: tot es paga
# en kg de llenya de pi.
# Controls: amunt/avall per moure, A per triar, B per tornar.
# --- Constants ---
color_fons = 7
# verd bosc
color_capcalera = 14
# marro
color_seleccio = 5
# groc
color_text = 15
# negre
color_text_clar = 1
# blanc
color_menu = 13
# beix (fons del menu)
max_quantitat = 10000
estat_producte = 1
estat_desti = 2
estat_taula = 3
mode_gastar = 1
mode_vendre = 2
mode_intercanvi = 3
mode_taula = 4
mode_sortir = 5
# --- Icones 8x8 (pixel art) ---
icona_llenya = img("""
    . . . 6 6 . . .
    . . 6 6 6 6 . .
    . . . 6 6 . . .
    . . 6 6 6 6 . .
    . 6 6 6 6 6 6 .
    6 6 6 6 6 6 6 6
    . . . e e . . .
    . . . e e . . .
    """)
icona_gallina = img("""
    . . 2 2 . . . .
    . 1 1 1 . . . .
    4 1 f 1 . . . 1
    . 1 1 1 1 1 1 1
    . . 1 1 1 1 1 .
    . . 1 1 1 1 . .
    . . . 4 . 4 . .
    . . 4 4 4 4 . .
    """)
icona_patata = img("""
    . . . . . . . .
    . . e e e e . .
    . e d e e d e .
    e e e e e e e e
    e d e e e d e e
    . e e e e e e .
    . . e e e e . .
    . . . . . . . .
    """)
icona_cabra = img("""
    e . . . . . . .
    . e b . . . . .
    . b f b b b b .
    . b b b b b b b
    . . . b b b b .
    . . . b . . b .
    . . . b . . b .
    . . . . . . . .
    """)
icona_ous = img("""
    . . . . . . . .
    . 1 . . . 1 . .
    1 1 1 . 1 1 1 .
    1 1 1 . 1 1 1 .
    . 1 . 1 . 1 . .
    . . 1 1 1 . . .
    . . 1 1 1 . . .
    . . . 1 . . . .
    """)
icona_cavall = img("""
    . . . . . e e .
    . . . . e e f e
    e . . . e e e e
    . e e e e e . .
    . e e e e e . .
    . e . . . e . .
    . e . . . e . .
    . f . . . f . .
    """)
icona_taula = img("""
    f f f f f f f f
    f 1 1 f 1 1 1 f
    f f f f f f f f
    f 1 1 f 1 1 1 f
    f f f f f f f f
    f 1 1 f 1 1 1 f
    f f f f f f f f
    . . . . . . . .
    """)
icona_intercanvi = img("""
    . . . . . 5 . .
    5 5 5 5 5 5 5 .
    . . . . . 5 . .
    . . . . . . . .
    . . 2 . . . . .
    . 2 2 2 2 2 2 2
    . . 2 . . . . .
    . . . . . . . .
    """)
icona_sortir = img("""
    2 2 . . . . 2 2
    . 2 2 . . 2 2 .
    . . 2 2 2 2 . .
    . . . 2 2 . . .
    . . 2 2 2 2 . .
    . 2 2 . . 2 2 .
    2 2 . . . . 2 2
    . . . . . . . .
    """)
# --- Productes (index 0 = llenya, la moneda base) ---
# Cada llista guarda una dada; el mateix index es el mateix producte.
# Nom curt que es mostra al menu
noms = ["Llenya de pi",
    "Gallina",
    "Patates",
    "Cabra",
    "Ous",
    "Cavall"]
# Unitat en plural i en singular (per escriure "3 gallines" / "1 gallina")
unitats = ["kg de llenya",
    "gallines",
    "kg de patates",
    "cabres",
    "ous",
    "cavalls"]
singulars = ["kg de llenya",
    "gallina",
    "kg de patates",
    "cabra",
    "ou",
    "cavall"]
# Pregunta que es fa en demanar la quantitat
preguntes = ["Quants kg de llenya?",
    "Quantes gallines?",
    "Quants kg de patates?",
    "Quantes cabres?",
    "Quants ous?",
    "Quants cavalls?"]
# Quilos de llenya que val 1 unitat de cada producte
kg_llenya = [1, 6, 2 / 1.5, 5, 3 / 12, 12]
# True si nomes es pot canviar en unitats senceres (animals i ous)
sencers = [False, True, False, True, True, True]
# Icona de cada producte
icones = [icona_llenya,
    icona_gallina,
    icona_patata,
    icona_cabra,
    icona_ous,
    icona_cavall]
# --- Variables d'estat de la GUI ---
estat = estat_principal
mode_actual = mode_comprar
# Llistes del menu que s'esta construint (es buiden a configurar_menu)
textos_opcions = ["text"]
# text de cada opcio
icones_opcions = [icona_llenya]
# icona de cada opcio
indexs_opcions = [0]
# opcio del menu -> index de producte
# Sprite del menu (extensio arcade-mini-menu)
menu_actual = miniMenu.create_menu(miniMenu.create_menu_item("..."))
miniMenu.close(menu_actual)
iniciar()