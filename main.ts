function afegir_opcio(text: string, icona: Image, index: number) {
    //  Afegeix una opcio al menu que s'esta construint.
    textos_opcions.push(text)
    icones_opcions.push(icona)
    indexs_opcions.push(index)
}

//  menus (extensio arcade-mini-menu) ---
function configurar_menu(nou_estat: number) {
    
    //  Buida les llistes per comencar a construir un menu nou.
    estat = nou_estat
    textos_opcions = []
    icones_opcions = []
    indexs_opcions = []
}

function mostrar_taula() {
    //  Mostra la taula d'equivalencies com un menu amb icones.
    configurar_menu(estat_taula)
    afegir_opcio("6 kg = 1 gallina", icona_gallina, 0)
    afegir_opcio("2 kg = 1.5 kg patates", icona_patata, 0)
    afegir_opcio("5 kg = 1 cabra", icona_cabra, 0)
    afegir_opcio("3 kg = 12 ous", icona_ous, 0)
    afegir_opcio("12 kg = 1 cavall", icona_cavall, 0)
    mostrar_menu("TAULA (kg de llenya)")
}

//  Esdeveniments del menu
//  Programa principal
function iniciar() {
    //  Pantalla de benvinguda i menu principal.
    scene.setBackgroundColor(color_fons)
    game.splash("El conversor rural", "A: triar   B: enrere")
    obrir_menu_principal()
}

function de_llenya(index2: number, kg: number): number {
    //  Retorna quantes unitats d'un producte s'obtenen amb uns kg de llenya.
    return kg / kg_llenya[index2]
}

//  dialegs  :
function demanar_quantitat(index3: number): number {
    
    //  Demana una quantitat del producte i la valida.
    //  Retorna la quantitat o -1 si no es valida.
    valor22 = game.askForNumber(preguntes[index3], 6)
    error = validar_quantitat(index3, valor22)
    if (error != "") {
        music.playTone(131, music.beat(BeatFraction.Half))
        game.showLongText("ERROR! " + error, DialogLayout.Center)
        return -1
    }
    
    return valor22
}

function sortir() {
    //  Tanca l'aplicacio amb un missatge de comiat.
    game.showLongText("Fins aviat, vei/na d'Alcubilla!", DialogLayout.Bottom)
    game.over(true, effects.confetti)
}

function obrir_menu_productes(titol: string, inclou_llenya: boolean, exclos: number, nou_estat2: number) {
    
    //  Mostra el submenu de productes.
    //  inclou_llenya -> si la llenya apareix com a opcio
    //  exclos        -> index d'un producte a amagar (-1 per cap)
    //  nou_estat     -> estat_producte (origen) o estat_desti (desti)
    configurar_menu(nou_estat2)
    while (j <= noms.length - 1) {
        if ((j != llenya || inclou_llenya) && j != exclos) {
            afegir_opcio(noms[j], icones[j], j)
        }
        
        j += 1
    }
    mostrar_menu(titol)
}

function a_llenya(index4: number, quantitat: number): number {
    //  Retorna els kg de llenya equivalents a una quantitat d'un producte.
    return quantitat * kg_llenya[index4]
}

function validar_quantitat(index5: number, quantitat2: number): string {
    //  Comprova la quantitat introduida.
    //  Retorna "" si es correcta o un missatge d'error en cas contrari.
    if (quantitat2 <= 0) {
        return "La quantitat ha de ser mes gran que 0. Res de -2 cabres!"
    }
    
    if (quantitat2 > max_quantitat) {
        return "Massa quantitat! El maxim es " + ("" + ("" + max_quantitat)) + "."
    }
    
    if (sencers[index5] && quantitat2 != Math.floor(quantitat2)) {
        return "Els animals i els ous nomes es poden canviar " + "sencers i vius!"
    }
    
    return ""
}

function mostrar_menu(titol2: string) {
    
    //  Crea el sprite del menu amb les opcions afegides i li dona estil.
    element = miniMenu.createMenuItem("...")
    elements = [element]
    while (i <= textos_opcions.length - 1) {
        element = miniMenu.createMenuItem(textos_opcions[i], icones_opcions[i])
        if (i == 0) {
            elements = [element]
        } else {
            elements.push(element)
        }
        
        i += 1
    }
    menu_actual = miniMenu.createMenuFromArray(elements)
    miniMenu.setTitle(menu_actual, titol2)
    miniMenu.setDimensions(menu_actual, 150, 104)
    menu_actual.x = 80
    menu_actual.y = 60
    //  Estil: fons beix, titol marro, opcio triada en groc
    miniMenu.setMenuStyleProperty(menu_actual, miniMenu.MenuStyleProperty.BackgroundColor, color_menu)
    miniMenu.setMenuStyleProperty(menu_actual, miniMenu.MenuStyleProperty.BorderColor, color_capcalera)
    miniMenu.setStyleProperty(menu_actual, miniMenu.StyleKind.Title, miniMenu.StyleProperty.Background, color_capcalera)
    miniMenu.setStyleProperty(menu_actual, miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, color_text_clar)
    miniMenu.setStyleProperty(menu_actual, miniMenu.StyleKind.Default, miniMenu.StyleProperty.Foreground, color_text)
    miniMenu.setStyleProperty(menu_actual, miniMenu.StyleKind.Default, miniMenu.StyleProperty.Background, color_menu)
    miniMenu.setStyleProperty(menu_actual, miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Background, color_seleccio)
    miniMenu.setStyleProperty(menu_actual, miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Foreground, color_text)
    //  Botons del menu
    miniMenu.onButtonPressed(menu_actual, miniMenu.Button.A, function on_button_pressed_a(selection: string, selected_index: number) {
        
        //  Boto A: tanca el menu i executa l'opcio triada.
        opcio2 = indexs_opcions[selected_index]
        miniMenu.close(menu_actual)
        if (estat == estat_principal) {
            triar_opcio_principal(opcio2)
        } else if (estat == estat_producte) {
            triar_producte(opcio2)
        } else if (estat == estat_desti) {
            triar_desti(opcio2)
        } else if (estat == estat_taula) {
            obrir_menu_principal()
        }
        
    })
    miniMenu.onButtonPressed(menu_actual, miniMenu.Button.B, function on_button_pressed_b(selection2: string, selected_index2: number) {
        //  Boto B: torna al menu principal.
        if (estat != estat_principal) {
            miniMenu.close(menu_actual)
            obrir_menu_principal()
        }
        
    })
    miniMenu.onSelectionChanged(menu_actual, function on_selection_changed(selection3: string, selected_index3: number) {
        //  So curt cada vegada que es mou la seleccio.
        music.playTone(880, music.beat(BeatFraction.Sixteenth))
    })
}

function descriure_quantitat(index6: number, quantitat3: number): string {
    
    //  Retorna un text del tipus '3 gallines' o '1.5 kg de patates'.
    valor2 = arrodonir(quantitat3)
    if (valor2 == 1) {
        return "1 " + singulars[index6]
    }
    
    return "" + ("" + valor2) + " " + unitats[index6]
}

function obrir_menu_principal() {
    //  Mostra el menu principal (tipus d'operacio).
    configurar_menu(estat_principal)
    afegir_opcio("Comprar producte", icona_gallina, mode_comprar)
    afegir_opcio("Gastar llenya", icona_llenya, mode_gastar)
    afegir_opcio("Vendre producte", icona_patata, mode_vendre)
    afegir_opcio("Intercanvi lliure", icona_intercanvi, mode_intercanvi)
    afegir_opcio("Taula conversio", icona_taula, mode_taula)
    afegir_opcio("Sortir", icona_sortir, mode_sortir)
    mostrar_menu("CONVERSOR RURAL")
}

function triar_desti(index7: number) {
    //  Calcula l'intercanvi lliure entre dos productes qualssevol.
    mostrar_resultat("Per " + descriure_quantitat(origen_intercanvi, quantitat_intercanvi), "reps " + calcular_canvi(origen_intercanvi, quantitat_intercanvi, index7))
    obrir_menu_principal()
}

//  --- Logica de conversio (sense GUI) ---
function arrodonir(valor: number): number {
    //  Arrodoneix un valor a dues xifres decimals.
    return Math.round(valor * 100) / 100
}

//  Gestiona el producte triat segons el mode actual.
function triar_producte(index8: number) {
    
    if (mode_actual == mode_comprar) {
        quantitat5 = demanar_quantitat(index8)
        if (quantitat5 > 0) {
            mostrar_resultat("Per " + descriure_quantitat(index8, quantitat5), "necessites " + calcular_canvi(index8, quantitat5, llenya))
        }
        
        obrir_menu_principal()
    } else if (mode_actual == mode_gastar) {
        quantitat5 = demanar_quantitat(llenya)
        if (quantitat5 > 0) {
            mostrar_resultat("Amb " + descriure_quantitat(llenya, quantitat5), "obtens " + calcular_canvi(llenya, quantitat5, index8))
        }
        
        obrir_menu_principal()
    } else if (mode_actual == mode_vendre) {
        quantitat5 = demanar_quantitat(index8)
        if (quantitat5 > 0) {
            mostrar_resultat("Si dones " + descriure_quantitat(index8, quantitat5), "reps " + calcular_canvi(index8, quantitat5, llenya))
        }
        
        obrir_menu_principal()
    } else if (mode_actual == mode_intercanvi) {
        quantitat5 = demanar_quantitat(index8)
        if (quantitat5 > 0) {
            origen_intercanvi = index8
            quantitat_intercanvi = quantitat5
            obrir_menu_productes("PER QUE HO CANVIES?", true, index8, estat_desti)
        } else {
            obrir_menu_principal()
        }
        
    }
    
}

//  --- Controladors de cada operacio ---
function triar_opcio_principal(opcio: number) {
    
    //  Executa l'opcio triada al menu principal.
    mode_actual = opcio
    if (opcio == mode_comprar) {
        obrir_menu_productes("QUE VOLS COMPRAR?", false, -1, estat_producte)
    } else if (opcio == mode_gastar) {
        obrir_menu_productes("QUE VOLS OBTENIR?", false, -1, estat_producte)
    } else if (opcio == mode_vendre) {
        obrir_menu_productes("QUE VOLS VENDRE?", false, -1, estat_producte)
    } else if (opcio == mode_intercanvi) {
        obrir_menu_productes("QUE DONES?", true, -1, estat_producte)
    } else if (opcio == mode_taula) {
        mostrar_taula()
    } else if (opcio == mode_sortir) {
        sortir()
    }
    
}

function calcular_canvi(origen: number, quantitat4: number, desti: number): string {
    
    //  Calcula el canvi d'un producte origen a un producte desti.
    //  Si el desti nomes es pot donar sencer (animals, ous) es retorna
    //  el nombre d'unitats senceres i la llenya que sobra.
    kg2 = a_llenya(origen, quantitat4)
    unitats_desti = de_llenya(desti, kg2)
    if (!sencers[desti]) {
        return descriure_quantitat(desti, unitats_desti)
    }
    
    senceres = Math.floor(unitats_desti + 0.000001)
    sobrant = arrodonir(kg2 - a_llenya(desti, senceres))
    if (senceres == 0) {
        return "cap. No arriba! Cal un minim de " + ("" + ("" + arrodonir(kg_llenya[desti]))) + " kg de llenya."
    }
    
    text3 = descriure_quantitat(desti, senceres)
    if (sobrant > 0) {
        text3 = "" + text3 + " i sobren " + ("" + ("" + sobrant)) + " kg de llenya"
    }
    
    return text3
}

function mostrar_resultat(titol3: string, text2: string) {
    //  Mostra el resultat d'una conversio en un dialeg.
    music.baDing.play()
    game.showLongText("" + titol3 + " " + text2, DialogLayout.Center)
}

/** limit per evitar valors absurds */
/** Estats de la maquina d'estats de la GUI */
/** Modes del menu principal (index de l'opcio) */
/** Index del producte "llenya" dins la llista de productes */
let text3 = ""
let sobrant = 0
let senceres = 0
let unitats_desti = 0
let kg2 = 0
let quantitat5 = 0
let quantitat_intercanvi = 0
let origen_intercanvi = 0
let valor2 = 0
let opcio2 = 0
let i = 0
let elements : miniMenu.MenuItem[] = []
let element : miniMenu.MenuItem = null
let llenya = 0
let j = 0
let error = ""
let valor22 = 0
let menu_actual : Sprite = null
let indexs_opcions : number[] = []
let icones_opcions : Image[] = []
let textos_opcions : string[] = []
let mode_comprar = 0
let mode_actual = 0
let estat_principal = 0
let estat = 0
let icones : Image[] = []
let sencers : boolean[] = []
let kg_llenya : number[] = []
let preguntes : string[] = []
let singulars : string[] = []
let unitats : string[] = []
let noms : string[] = []
let icona_sortir : Image = null
let icona_intercanvi : Image = null
let icona_taula : Image = null
let icona_cavall : Image = null
let icona_ous : Image = null
let icona_cabra : Image = null
let icona_patata : Image = null
let icona_gallina : Image = null
let icona_llenya : Image = null
let mode_sortir = 0
let mode_taula = 0
let mode_intercanvi = 0
let mode_vendre = 0
let mode_gastar = 0
let estat_taula = 0
let estat_desti = 0
let estat_producte = 0
let max_quantitat = 0
let color_menu = 0
let color_text_clar = 0
let color_text = 0
let color_seleccio = 0
let color_capcalera = 0
let color_fons = 0
//  El conversor rural - AC11 MakeCode Arcade
//  Mercat d'intercanvi d'Alcubilla de Avellaneda: tot es paga
//  en kg de llenya de pi.
//  Controls: amunt/avall per moure, A per triar, B per tornar.
//  --- Constants ---
color_fons = 7
//  verd bosc
color_capcalera = 14
//  marro
color_seleccio = 5
//  groc
color_text = 15
//  negre
color_text_clar = 1
//  blanc
color_menu = 13
//  beix (fons del menu)
max_quantitat = 10000
estat_producte = 1
estat_desti = 2
estat_taula = 3
mode_gastar = 1
mode_vendre = 2
mode_intercanvi = 3
mode_taula = 4
mode_sortir = 5
//  --- Icones 8x8 (pixel art) ---
icona_llenya = img`
    . . . 6 6 . . .
    . . 6 6 6 6 . .
    . . . 6 6 . . .
    . . 6 6 6 6 . .
    . 6 6 6 6 6 6 .
    6 6 6 6 6 6 6 6
    . . . e e . . .
    . . . e e . . .
    `
icona_gallina = img`
    . . 2 2 . . . .
    . 1 1 1 . . . .
    4 1 f 1 . . . 1
    . 1 1 1 1 1 1 1
    . . 1 1 1 1 1 .
    . . 1 1 1 1 . .
    . . . 4 . 4 . .
    . . 4 4 4 4 . .
    `
icona_patata = img`
    . . . . . . . .
    . . e e e e . .
    . e d e e d e .
    e e e e e e e e
    e d e e e d e e
    . e e e e e e .
    . . e e e e . .
    . . . . . . . .
    `
icona_cabra = img`
    e . . . . . . .
    . e b . . . . .
    . b f b b b b .
    . b b b b b b b
    . . . b b b b .
    . . . b . . b .
    . . . b . . b .
    . . . . . . . .
    `
icona_ous = img`
    . . . . . . . .
    . 1 . . . 1 . .
    1 1 1 . 1 1 1 .
    1 1 1 . 1 1 1 .
    . 1 . 1 . 1 . .
    . . 1 1 1 . . .
    . . 1 1 1 . . .
    . . . 1 . . . .
    `
icona_cavall = img`
    . . . . . e e .
    . . . . e e f e
    e . . . e e e e
    . e e e e e . .
    . e e e e e . .
    . e . . . e . .
    . e . . . e . .
    . f . . . f . .
    `
icona_taula = img`
    f f f f f f f f
    f 1 1 f 1 1 1 f
    f f f f f f f f
    f 1 1 f 1 1 1 f
    f f f f f f f f
    f 1 1 f 1 1 1 f
    f f f f f f f f
    . . . . . . . .
    `
icona_intercanvi = img`
    . . . . . 5 . .
    5 5 5 5 5 5 5 .
    . . . . . 5 . .
    . . . . . . . .
    . . 2 . . . . .
    . 2 2 2 2 2 2 2
    . . 2 . . . . .
    . . . . . . . .
    `
icona_sortir = img`
    2 2 . . . . 2 2
    . 2 2 . . 2 2 .
    . . 2 2 2 2 . .
    . . . 2 2 . . .
    . . 2 2 2 2 . .
    . 2 2 . . 2 2 .
    2 2 . . . . 2 2
    . . . . . . . .
    `
//  --- Productes (index 0 = llenya, la moneda base) ---
//  Cada llista guarda una dada; el mateix index es el mateix producte.
//  Nom curt que es mostra al menu
noms = ["Llenya de pi", "Gallina", "Patates", "Cabra", "Ous", "Cavall"]
//  Unitat en plural i en singular (per escriure "3 gallines" / "1 gallina")
unitats = ["kg de llenya", "gallines", "kg de patates", "cabres", "ous", "cavalls"]
singulars = ["kg de llenya", "gallina", "kg de patates", "cabra", "ou", "cavall"]
//  Pregunta que es fa en demanar la quantitat
preguntes = ["Quants kg de llenya?", "Quantes gallines?", "Quants kg de patates?", "Quantes cabres?", "Quants ous?", "Quants cavalls?"]
//  Quilos de llenya que val 1 unitat de cada producte
kg_llenya = [1, 6, 2 / 1.5, 5, 3 / 12, 12]
//  True si nomes es pot canviar en unitats senceres (animals i ous)
sencers = [false, true, false, true, true, true]
//  Icona de cada producte
icones = [icona_llenya, icona_gallina, icona_patata, icona_cabra, icona_ous, icona_cavall]
//  --- Variables d'estat de la GUI ---
estat = estat_principal
mode_actual = mode_comprar
//  Llistes del menu que s'esta construint (es buiden a configurar_menu)
textos_opcions = ["text"]
//  text de cada opcio
icones_opcions = [icona_llenya]
//  icona de cada opcio
indexs_opcions = [0]
//  opcio del menu -> index de producte
//  Sprite del menu (extensio arcade-mini-menu)
menu_actual = miniMenu.createMenu(miniMenu.createMenuItem("..."))
miniMenu.close(menu_actual)
iniciar()
