// priority: 0
// GanzoCraft 3 — La Diosa del Paraglider con precio creciente
//
// Cómo se usa (en cualquier estatua de la Diosa):
//   - Clic derecho con la mano vacía (u otra cosa): la Diosa dice los precios actuales.
//   - Clic derecho con orbes de espíritu en la mano: compra un CONTENEDOR DE CORAZÓN.
//   - Agachado + clic derecho con orbes en la mano: compra una VASIJA DE VIGOR.
// Los orbes se cobran de todo el inventario.
//
// Precio: 4, 6, 9, 13, 18, 24, 31, 39, 48... (cada subida es 1 orbe mayor que la anterior).
// Corazones y vigor llevan contadores separados, por jugador. Se guardan en el mundo,
// así que no se pierden al morir.
// La estatua con cuernos (horned_statue) no se toca.

const DIOSA_ESTATUAS = [
  'paraglider:goddess_statue',
  'paraglider:kakariko_goddess_statue',
  'paraglider:goron_goddess_statue',
  'paraglider:rito_goddess_statue'
]
const DIOSA_ORBE = 'paraglider:spirit_orb'
const DIOSA_PRECIO_BASE = 4

// n = compras ya hechas de ese tipo
function diosaPrecio(n) {
  return DIOSA_PRECIO_BASE + (n * (n + 3)) / 2
}

function diosaContarOrbes(player) {
  let inv = player.inventory
  let total = 0
  for (let i = 0; i < inv.getContainerSize(); i++) {
    let st = inv.getItem(i)
    if (!st.isEmpty() && String(st.id) == DIOSA_ORBE) total += st.getCount()
  }
  return total
}

function diosaCobrarOrbes(player, cantidad) {
  let inv = player.inventory
  let falta = cantidad
  for (let i = 0; i < inv.getContainerSize() && falta > 0; i++) {
    let st = inv.getItem(i)
    if (!st.isEmpty() && String(st.id) == DIOSA_ORBE) {
      let quitar = Math.min(falta, st.getCount())
      st.shrink(quitar)
      falta -= quitar
    }
  }
}

// Quitar las ofertas fijas de 4 orbes de la Diosa
ServerEvents.recipes(event => {
  event.remove({ id: 'paraglider:goddess_statue/heart_container' })
  event.remove({ id: 'paraglider:goddess_statue/stamina_vessel' })
})

// Ojo: en KubeJS 6, event.cancel() termina el script en ese punto.
// Por eso primero se hace todo (diosaClic) y se cancela al final, para que no se abra el menú original.
BlockEvents.rightClicked(event => {
  if (DIOSA_ESTATUAS.indexOf(String(event.block.id)) < 0) return
  if (String(event.hand) == 'MAIN_HAND') diosaClic(event)
  event.cancel()
})

function diosaClic(event) {
  let player = event.player
  let reg = event.server.persistentData
  let uuid = String(player.uuid)
  let claveCor = 'diosa_' + uuid + '_corazon'
  let claveVig = 'diosa_' + uuid + '_vigor'
  let nCor = reg.getInt(claveCor)
  let nVig = reg.getInt(claveVig)
  let precioCor = diosaPrecio(nCor)
  let precioVig = diosaPrecio(nVig)

  if (String(player.mainHandItem.id) != DIOSA_ORBE) {
    player.tell(Text.gold('La Diosa te escucha, Descendiente del Ganzo.'))
    player.tell(Text.yellow('Corazón: ' + precioCor + ' orbes   ·   Vigor: ' + precioVig + ' orbes'))
    player.tell(Text.gray('Sostén orbes de espíritu y haz clic derecho (agachado = vigor). Tienes ' + diosaContarOrbes(player) + ' orbes.'))
    return
  }

  let vigor = player.isShiftKeyDown()
  let precio = vigor ? precioVig : precioCor
  let tiene = diosaContarOrbes(player)
  if (tiene < precio) {
    player.tell(Text.red('La Diosa pide ' + precio + ' orbes. Te faltan ' + (precio - tiene) + '.'))
    return
  }

  diosaCobrarOrbes(player, precio)
  if (vigor) {
    reg.putInt(claveVig, nVig + 1)
    player.give('paraglider:stamina_vessel')
    player.tell(Text.green('La Diosa te concede una Vasija de Vigor. La próxima costará ' + diosaPrecio(nVig + 1) + ' orbes.'))
  } else {
    reg.putInt(claveCor, nCor + 1)
    player.give('paraglider:heart_container')
    player.tell(Text.green('La Diosa te concede un Contenedor de Corazón. El próximo costará ' + diosaPrecio(nCor + 1) + ' orbes.'))
  }
  event.server.runCommandSilent('playsound minecraft:block.amethyst_block.chime master ' + player.username)
}
