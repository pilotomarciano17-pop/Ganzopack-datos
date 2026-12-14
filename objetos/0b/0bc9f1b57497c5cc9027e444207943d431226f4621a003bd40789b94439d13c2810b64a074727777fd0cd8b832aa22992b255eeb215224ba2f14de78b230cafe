// priority: 10
// GanzoCraft 3 — Cadena de armaduras (al estilo de Beyond Depth)
//
// Las armaduras de Minecraft (cuero, malla, hierro, oro, diamante y netherita) usan
// sus recetas normales de Minecraft, sin cambios.
// Desde la netherita, cada armadura de mod se MEJORA en la mesa de herrería
// desde la pieza del nivel anterior: se conservan encantamientos, nombre y durabilidad.
//
//   netherita -> metal oscuro (Born in Chaos)
//          -> ignitium (Cataclysm) -> enderium (Majrusz) -> cursium (Cataclysm)
//
// Immersive Armors y Fantasy Armor no se tocan.

const PIEZAS = ['helmet', 'chestplate', 'leggings', 'boots']

ServerEvents.recipes(event => {
  // ---------- 1. Quitar recetas originales ----------
  PIEZAS.forEach(p => {
    event.remove({ id: `cataclysm:smithing/ignitium_${p}` })
    event.remove({ id: `cataclysm:smithing/cursium_${p}` })
    event.remove({ id: `majruszsdifficulty:enderium_${p}_smithing` })
  })
  for (let i = 2; i <= 5; i++) event.remove({ id: `born_in_chaos_v1:armor_plate_from_dark_metal_k_${i}` })
  event.remove({ id: 'cataclysm:smithing/monstrous_helm' })

  // ---------- 3. Mejoras en la mesa de herrería ----------
  // event.smithing(resultado, plantilla, pieza_base, material)
  const CADENA = [
    // netherita: se queda la receta normal de Minecraft (diamante + plantilla + lingote)
    // metal oscuro: pieza de netherita + plantilla oscura + placa de metal oscuro (como en Born in Chaos)
    { nombre: 'metal_oscuro', res: p => `born_in_chaos_v1:dark_metal_armor_${p}`, plantilla: 'born_in_chaos_v1:dark_upgrade',
      base: p => `minecraft:netherite_${p}`, mat: 'born_in_chaos_v1:armor_plate_from_dark_metal' },
    // ignitium: pieza de metal oscuro + plantilla de ignitium + lingote de ignitium (Ignis)
    { nombre: 'ignitium', res: p => `cataclysm:ignitium_${p}`, plantilla: 'cataclysm:ignitium_upgrade_smithing_template',
      base: p => `born_in_chaos_v1:dark_metal_armor_${p}`, mat: 'cataclysm:ignitium_ingot' },
    // enderium: pieza de ignitium + plantilla de enderium + lingote de enderium
    { nombre: 'enderium', res: p => `majruszsdifficulty:enderium_${p}`, plantilla: 'majruszsdifficulty:enderium_upgrade_smithing_template',
      base: p => `cataclysm:ignitium_${p}`, mat: 'majruszsdifficulty:enderium_ingot' },
    // cursium: pieza de enderium + plantilla de cursium + lingote de cursium (Maledictus)
    { nombre: 'cursium', res: p => `cataclysm:cursium_${p}`, plantilla: 'cataclysm:cursium_upgrade_smithing_template',
      base: p => `majruszsdifficulty:enderium_${p}`, mat: 'cataclysm:cursium_ingot' }
  ]
  CADENA.forEach(n => {
    PIEZAS.forEach(p => {
      event.smithing(n.res(p), n.plantilla, n.base(p), n.mat).id(`kubejs:herreria/${n.nombre}_${p}`)
    })
  })

  // Casco monstruoso: casco del Ferrous Wroughtnaut + cuerno monstruoso (Netherite Monstrosity)
  event.smithing('cataclysm:monstrous_helm', 'minecraft:netherite_upgrade_smithing_template',
    'mowziesmobs:wrought_helmet', 'cataclysm:monstrous_horn').id('kubejs:herreria/monstrous_helm')

  // ---------- 4. Duplicar plantillas (como la de netherita) ----------
  // 7 diamantes + plantilla + material del nivel = 2 plantillas
  const DUPLICAR = [
    ['born_in_chaos_v1:dark_upgrade', 'born_in_chaos_v1:dark_metal_ingot'],
    ['cataclysm:ignitium_upgrade_smithing_template', 'cataclysm:ignitium_ingot'],
    ['majruszsdifficulty:enderium_upgrade_smithing_template', 'majruszsdifficulty:enderium_ingot'],
    ['cataclysm:cursium_upgrade_smithing_template', 'cataclysm:cursium_ingot']
  ]
  DUPLICAR.forEach(d => {
    let plantilla = d[0]
    let mat = d[1]
    event.shaped(`2x ${plantilla}`, ['DTD', 'DMD', 'DDD'], { D: 'minecraft:diamond', T: plantilla, M: mat })
      .id(`kubejs:duplicar/${plantilla.split(':')[1]}`)
  })
})
