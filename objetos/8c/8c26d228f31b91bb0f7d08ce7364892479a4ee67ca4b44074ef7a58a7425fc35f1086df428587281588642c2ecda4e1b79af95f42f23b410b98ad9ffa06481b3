// priority: 0
// GanzoCraft 3 — Forja de reliquias con Create
//
// Artefactos (Artifacts), reliquias (Relics) y armas únicas (Simply Swords) no tienen receta:
// solo salen de cofres y jefes. Aquí se añade un segundo camino, CARO, que obliga a usar Create:
//   - Todas se hacen en el Ensamblador Mecánico (mechanical crafter).
//   - Todas piden al menos un Mecanismo de Precisión (se hace con ensamblaje secuencial).
// Los materiales tienen que ver con lo que se fabrica (fuego para el fuego, hielo para el hielo...).
// Las de nivel alto piden objetos de jefes: así los jefes alimentan la forja.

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

  // ===================== ARTEFACTOS (capítulos 2-3) =====================
  // Guante de poder: fuerza bruta de hierro y oro
  forja('artifacts:power_glove', [
    'LIL',
    'GPG',
    'LIL'
  ], { L: 'minecraft:leather', I: 'minecraft:iron_block', G: 'minecraft:gold_block', P: P })

  // Zapatillas de correr: piel, pata de conejo y redstone
  forja('artifacts:running_shoes', [
    'L L',
    'RPR',
    'FBF'
  ], { L: 'minecraft:leather', R: 'minecraft:rabbit_foot', P: P, F: 'minecraft:redstone_block', B: 'create:brass_sheet' })

  // Nube en una botella: plumas y membrana de fantasma
  forja('artifacts:cloud_in_a_bottle', [
    'FMF',
    'MBM',
    'FPF'
  ], { F: 'minecraft:feather', M: 'minecraft:phantom_membrane', B: 'minecraft:glass_bottle', P: P })

  // Gafas de visión nocturna: las gafas del ingeniero de Create mejoradas
  forja('artifacts:night_vision_goggles', [
    'CGC',
    'EPE'
  ], { C: 'minecraft:golden_carrot', G: 'create:goggles', E: 'minecraft:fermented_spider_eye', P: P })

  // Corazón de cristal: un Contenedor de Corazón de la Diosa cristalizado
  forja('artifacts:crystal_heart', [
    ' A A ',
    'ADHDA',
    ' APA ',
    '  A  '
  ], { A: 'minecraft:amethyst_block', D: 'minecraft:diamond_block', H: 'paraglider:heart_container', P: P })

  // Colgante de llamas (Nether): vara de blaze, crema de magma y ascuas del caos
  forja('artifacts:flame_pendant', [
    ' G ',
    'BEB',
    'MPM'
  ], { G: 'minecraft:gold_block', B: 'minecraft:blaze_rod', E: 'born_in_chaos_v1:smoldering_infernal_ember', M: 'minecraft:magma_cream', P: P })

  // ===================== RELIQUIAS (capítulos 3-5) =====================
  // Espejo mágico: vuelve a casa. Perlas, ojo de ender y amatista
  forja('relics:magic_mirror', [
    'AGA',
    'GYG',
    'APA'
  ], { A: 'minecraft:amethyst_shard', G: 'minecraft:gold_block', Y: 'minecraft:ender_eye', P: P })

  // Caminante de magma: botas de cuero forjadas en el Nether
  forja('relics:magma_walker', [
    'MNM',
    'BLB',
    'MPM'
  ], { M: 'minecraft:magma_block', N: 'minecraft:netherite_scrap', B: 'minecraft:blaze_rod', L: 'minecraft:leather_boots', P: P })

  // Patines de hielo: hielo azul y latón
  forja('relics:ice_skates', [
    'I I',
    'BLB',
    'SPS'
  ], { I: 'minecraft:blue_ice', B: 'create:brass_sheet', L: 'minecraft:leather_boots', S: 'minecraft:iron_block', P: P })

  // Anillo del bastión: oro de los piglins y netherita
  forja('relics:bastion_ring', [
    ' G ',
    'GNG',
    'BPB'
  ], { G: 'minecraft:gold_block', N: 'minecraft:netherite_ingot', B: 'minecraft:gilded_blackstone', P: P })

  // Propulsor de élitros: cohetes, latón y un mecanismo
  forja('relics:elytra_booster', [
    'FBF',
    'BDB',
    'FPF'
  ], { F: 'minecraft:firework_rocket', B: 'create:brass_sheet', D: 'minecraft:diamond_block', P: P })

  // Guja de las sombras: metal oscuro de Born in Chaos y obsidiana llorona
  forja('relics:shadow_glaive', [
    ' C ',
    'MYM',
    ' P '
  ], { C: 'minecraft:crying_obsidian', M: 'born_in_chaos_v1:dark_metal_ingot', Y: 'minecraft:ender_eye', P: P })

  // Relicario sagrado: un tótem y manzanas de oro
  forja('relics:holy_locket', [
    'AGA',
    'GTG',
    'APA'
  ], { A: 'minecraft:golden_apple', G: 'minecraft:gold_block', T: 'minecraft:totem_of_undying', P: P })

  // ===================== ARMAS ÚNICAS (capítulos 4-6, piden objetos de jefe) =====================
  // Emberblade: la llama de Ignis
  forja('simplyswords:emberblade', [
    '   I ',
    '  IB ',
    ' IB  ',
    ' SP  ',
    'S    '
  ], { I: 'cataclysm:ignitium_ingot', B: 'minecraft:blaze_rod', S: 'minecraft:netherite_ingot', P: P })

  // Stormbringer: la esencia de la tormenta de Scylla
  forja('simplyswords:stormbringer', [
    '   E ',
    '  DE ',
    ' DL  ',
    ' NP  ',
    'N    '
  ], { E: 'cataclysm:essence_of_the_storm', D: 'minecraft:diamond_block', L: 'minecraft:lightning_rod', N: 'minecraft:netherite_ingot', P: P })

  // Frostfall: el cristal de hielo del Frostmaw
  forja('simplyswords:frostfall', [
    '   C ',
    '  BI ',
    ' IB  ',
    ' DP  ',
    'D    '
  ], { C: 'mowziesmobs:ice_crystal', B: 'minecraft:blue_ice', I: 'minecraft:diamond_block', D: 'minecraft:netherite_ingot', P: P })

  // Soulkeeper: almas atrapadas de Occultism y EvilCraft
  forja('simplyswords:soulkeeper', [
    '   G ',
    '  VS ',
    ' SV  ',
    ' NP  ',
    'N    '
  ], { G: 'occultism:soul_gem', V: 'evilcraft:vengeance_essence', S: 'minecraft:soul_lantern', N: 'minecraft:netherite_ingot', P: P })

  // Mjolnir: el martillo del rayo
  forja('simplyswords:mjolnir', [
    'IIIII',
    'IOPOI',
    '  N  ',
    '  N  '
  ], { I: 'minecraft:iron_block', O: 'irons_spellbooks:lightning_upgrade_orb', P: P, N: 'minecraft:netherite_ingot' })
})
