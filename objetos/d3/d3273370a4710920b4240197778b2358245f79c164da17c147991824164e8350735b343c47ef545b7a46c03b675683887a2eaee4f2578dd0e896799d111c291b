// priority: 0
// GanzoCraft 3 — Forja de artefactos (resto del mod Artifacts)
//
// Complementa create_reliquias.js (que ya hace 6 artefactos, 7 reliquias y 5 armas únicas).
// Mismas reglas: Ensamblador Mecánico de Create + al menos un Mecanismo de Precisión.
// Siguen saliendo también en cofres, arqueología y mímicos, como en el mod original.
// Los materiales tienen que ver con el efecto real del objeto (texto de su descripción en el juego).
// Niveles:
//   Superficie  -> materiales del mundo normal, bloques de hierro/oro/esmeralda.
//   Nether      -> requiere materiales del Nether (solo tras el Death Totem).
//   End         -> requiere materiales del End.
// No se tocan: Filete Eterno (ya se cocina desde el Filete Crudo Eterno) y el huevo de Mímico.

ServerEvents.recipes(event => {
  const P = 'create:precision_mechanism'

  function forja(resultado, patron, claves) {
    let key = {}
    Object.keys(claves).forEach(k => { key[k] = { item: claves[k] } })
    event.custom({
      type: 'create:mechanical_crafting',
      acceptMirrored: false,
      pattern: patron,
      key: key,
      result: { item: resultado, count: 1 }
    }).id('kubejs:forja/' + resultado.split(':')[1])
  }

  // ===================== SOMBREROS (superficie) =====================
  // Sombrero de Pescador: +Suerte marina y +Atracción al pescar
  forja('artifacts:anglers_hat', [
    ' LLL ',
    'LFPFL',
    ' SSS '
  ], { L: 'minecraft:leather', F: 'minecraft:fishing_rod', P: P, S: 'minecraft:prismarine_crystals' })

  // Sombrero de Paja (villager_hat): bajan los precios de los aldeanos
  forja('artifacts:villager_hat', [
    ' HHH ',
    'HEPEH',
    ' HHH '
  ], { H: 'minecraft:hay_block', E: 'minecraft:emerald_block', P: P })

  // Sombrero del Vaquero: monturas más rápidas
  forja('artifacts:cowboy_hat', [
    ' LLL ',
    'LGPGL',
    'LLSLL'
  ], { L: 'minecraft:leather', G: 'minecraft:gold_block', P: P, S: 'minecraft:saddle' })

  // Sombrero de la Fortuna (superstitious_hat): +1 de Botín al matar
  forja('artifacts:superstitious_hat', [
    ' WWW ',
    'WRPRW',
    'WDEDW'
  ], { W: 'minecraft:black_wool', R: 'minecraft:rabbit_foot', P: P, D: 'minecraft:diamond_block', E: 'minecraft:emerald_block' })

  // Gorro para Beber de Plástico: comer y beber más rápido
  forja('artifacts:plastic_drinking_hat', [
    'BIB',
    'HPH',
    'III'
  ], { B: 'minecraft:glass_bottle', I: 'minecraft:iron_ingot', H: 'minecraft:honey_bottle', P: P })

  // Gorro para Beber de Tela (novelty): la versión de lujo del anterior
  forja('artifacts:novelty_drinking_hat', [
    'BWB',
    'HPH',
    'GGG'
  ], { B: 'minecraft:glass_bottle', W: 'minecraft:red_wool', H: 'minecraft:honey_bottle', P: P, G: 'minecraft:gold_ingot' })

  // Gafas de Buceo (snorkel): respirar bajo el agua
  forja('artifacts:snorkel', [
    'GTG',
    'KPK'
  ], { G: 'minecraft:glass_pane', T: 'minecraft:turtle_helmet', K: 'minecraft:dried_kelp_block', P: P })

  // ===================== COLLARES =====================
  // Collar de Cruz: más tiempo invulnerable tras recibir daño
  forja('artifacts:cross_necklace', [
    'C C',
    'GAG',
    ' P '
  ], { C: 'minecraft:chain', G: 'minecraft:gold_block', A: 'minecraft:golden_apple', P: P })

  // Collar de Pánico: más velocidad tras recibir daño
  forja('artifacts:panic_necklace', [
    'C C',
    'SRS',
    ' P '
  ], { C: 'minecraft:chain', S: 'minecraft:sugar', R: 'minecraft:rabbit_foot', P: P })

  // Collar de Espinas: daña a quien te ataca
  forja('artifacts:thorn_pendant', [
    'C C',
    'XIX',
    ' P '
  ], { C: 'minecraft:chain', X: 'minecraft:cactus', I: 'minecraft:iron_block', P: P })

  // Collar de Rayos: rayos a los atacantes y protección contra rayos
  forja('artifacts:shock_pendant', [
    'C C',
    'RBR',
    ' P '
  ], { C: 'minecraft:chain', R: 'minecraft:lightning_rod', B: 'minecraft:copper_block', P: P })

  // Collar Acuático (charm_of_sinking): moverse libremente en el agua
  forja('artifacts:charm_of_sinking', [
    'C C',
    'NIN',
    ' P '
  ], { C: 'minecraft:chain', N: 'minecraft:nautilus_shell', I: 'minecraft:iron_block', P: P })

  // Bufanda de la Suerte: +1 de Fortuna al minar
  forja('artifacts:lucky_scarf', [
    'WWWWW',
    'RDPDR',
    '  E  '
  ], { W: 'minecraft:green_wool', R: 'minecraft:rabbit_foot', D: 'minecraft:diamond_block', P: P, E: 'minecraft:emerald_block' })

  // Bufanda de la Invisibilidad: te vuelve invisible
  forja('artifacts:scarf_of_invisibility', [
    'MMMMM',
    'FCPCF',
    '  D  '
  ], { M: 'minecraft:phantom_membrane', F: 'minecraft:fermented_spider_eye', C: 'minecraft:golden_carrot', P: P, D: 'minecraft:diamond_block' })

  // ===================== MANOS =====================
  // Garras de Excavación: minas más rápido y de mayor nivel
  forja('artifacts:digging_claws', [
    'D D',
    'KPK',
    'III'
  ], { D: 'minecraft:diamond_pickaxe', K: 'minecraft:diamond', P: P, I: 'minecraft:iron_block' })

  // Garras de Rapidez (feral_claws): golpeas más rápido
  forja('artifacts:feral_claws', [
    'K K',
    'BPB',
    'LLL'
  ], { K: 'minecraft:diamond', B: 'minecraft:bone_block', P: P, L: 'minecraft:leather' })

  // Pistón de Bolsillo: más retroceso a los golpes
  forja('artifacts:pocket_piston', [
    'SPS',
    'BIB'
  ], { S: 'minecraft:sticky_piston', P: P, B: 'create:brass_sheet', I: 'minecraft:iron_block' })

  // Garfio Dorado: las criaturas sueltan más experiencia
  forja('artifacts:golden_hook', [
    ' G ',
    'XPX',
    ' G '
  ], { G: 'minecraft:gold_block', X: 'minecraft:experience_bottle', P: P })

  // Anillo de Cebolla: minas más rápido tras comer
  forja('artifacts:onion_ring', [
    'OGO',
    'GPG',
    'OGO'
  ], { O: 'farmersdelight:onion', G: 'minecraft:gold_ingot', P: P })

  // Calentador de Picos: funde los minerales al minarlos
  forja('artifacts:pickaxe_heater', [
    'IBI',
    'FPF',
    'III'
  ], { I: 'minecraft:iron_block', B: 'minecraft:blast_furnace', F: 'minecraft:fire_charge', P: P })

  // Imán Universal: atrae objetos cercanos (la piedra imán pide netherita)
  forja('artifacts:universal_attractor', [
    'R R',
    'ILI',
    ' P '
  ], { R: 'minecraft:redstone_block', I: 'minecraft:iron_block', L: 'minecraft:lodestone', P: P })

  // ===================== CALZADO =====================
  // Botas de Conejo: saltas más alto y no recibes daño por caída
  forja('artifacts:bunny_hoppers', [
    'H H',
    'RPR',
    'SBS'
  ], { H: 'minecraft:rabbit_hide', R: 'minecraft:rabbit_foot', P: P, S: 'minecraft:slime_block', B: 'minecraft:leather_boots' })

  // Zapatillas de Gatito: los creepers te evitan
  forja('artifacts:kitty_slippers', [
    'W W',
    'CPC',
    'WBW'
  ], { W: 'minecraft:orange_wool', C: 'minecraft:cod', P: P, B: 'minecraft:leather_boots' })

  // Botas de Nieve: caminar sobre nieve polvo y menos resbalón en hielo
  forja('artifacts:snowshoes', [
    'S S',
    'NPN',
    'IBI'
  ], { S: 'minecraft:string', N: 'minecraft:powder_snow_bucket', P: P, I: 'minecraft:packed_ice', B: 'minecraft:leather_boots' })

  // Aletas: más agilidad en el agua
  forja('artifacts:flippers', [
    'T T',
    'KPK',
    'LBL'
  ], { T: 'minecraft:scute', K: 'minecraft:dried_kelp_block', P: P, L: 'minecraft:leather', B: 'minecraft:leather_boots' })

  // Botas con Raíces: recuperan hambre al andar sobre hierba
  forja('artifacts:rooted_boots', [
    'R R',
    'MPM',
    'GBG'
  ], { R: 'minecraft:hanging_roots', M: 'minecraft:moss_block', P: P, G: 'minecraft:grass_block', B: 'minecraft:leather_boots' })

  // Garras Antiempuje (steadfast_spikes): inmune al retroceso
  forja('artifacts:steadfast_spikes', [
    'O O',
    'APA',
    'IBI'
  ], { O: 'minecraft:obsidian', A: 'minecraft:anvil', P: P, I: 'minecraft:iron_block', B: 'minecraft:iron_boots' })

  // Botas de Agua (aqua_dashers): correr sobre líquidos
  forja('artifacts:aqua_dashers', [
    'S S',
    'HPH',
    'BLB'
  ], { S: 'create:brass_sheet', H: 'minecraft:heart_of_the_sea', P: P, B: 'minecraft:prismarine_bricks', L: 'minecraft:leather_boots' })

  // ===================== OTROS (superficie) =====================
  // Paraguas: planeas al caer y sirve de escudo
  forja('artifacts:umbrella', [
    'WWW',
    ' S ',
    ' P ',
    ' T '
  ], { W: 'minecraft:red_wool', S: 'minecraft:shield', P: P, T: 'minecraft:stick' })

  // Cojín de Pedos: broma (no da ventajas de combate)
  forja('artifacts:whoopee_cushion', [
    'WSW',
    'WPW'
  ], { W: 'minecraft:pink_wool', S: 'minecraft:slime_ball', P: P })

  // Flamenco de Helio: "nadar" en el aire un rato
  forja('artifacts:helium_flamingo', [
    ' W ',
    'MPM',
    'WFW'
  ], { W: 'minecraft:pink_wool', M: 'minecraft:phantom_membrane', P: P, F: 'minecraft:feather' })

  // Frasco del Antídoto: reduce mucho la duración de los efectos negativos
  forja('artifacts:antidote_vessel', [
    'GHG',
    'APA',
    'GMG'
  ], { G: 'minecraft:glass', H: 'minecraft:honey_block', A: 'minecraft:golden_apple', P: P, M: 'minecraft:milk_bucket' })

  // Filete Crudo Eterno: comida que no se gasta. Muy caro a propósito
  forja('artifacts:everlasting_beef', [
    'EBE',
    'CPC',
    'GBG'
  ], { E: 'minecraft:emerald_block', B: 'minecraft:beef', C: 'minecraft:golden_carrot', P: P, G: 'minecraft:gold_block' })

  // ===================== NETHER (tras el Death Totem) =====================
  // Guante de Fuego: tus golpes queman
  forja('artifacts:fire_gauntlet', [
    'BMB',
    'LPL',
    'FFF'
  ], { B: 'minecraft:blaze_rod', M: 'minecraft:magma_cream', L: 'minecraft:leather', P: P, F: 'minecraft:fire_charge' })

  // Calavera de Obsidiana: inmunidad temporal al fuego al quemarte
  forja('artifacts:obsidian_skull', [
    'OCO',
    'MSM',
    'OPO'
  ], { O: 'minecraft:obsidian', C: 'minecraft:crying_obsidian', M: 'minecraft:magma_cream', S: 'minecraft:wither_skeleton_skull', P: P })

  // Guante Vampírico: tus golpes te curan
  forja('artifacts:vampiric_glove', [
    'TWT',
    'LPL',
    'LDL'
  ], { T: 'minecraft:ghast_tear', W: 'minecraft:wither_rose', L: 'minecraft:leather', P: P, D: 'minecraft:diamond_block' })

  // ===================== END =====================
  // Tótem de Coral (chorus_totem): un golpe mortal te teletransporta en vez de matarte
  forja('artifacts:chorus_totem', [
    ' F ',
    'STS',
    'CPC'
  ], { F: 'minecraft:chorus_flower', S: 'minecraft:shulker_shell', T: 'minecraft:totem_of_undying', C: 'minecraft:popped_chorus_fruit', P: P })
})
