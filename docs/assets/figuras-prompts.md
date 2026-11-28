# Figuras del teatro de papel (noviembre 2026)

Figuras raster de papel recortado para los tres actos de la entrada. Sustituyen a los niños SVG de `paper-child.js` en el teatro, que se criticaron por parecer muñecos de plastilina. `paper-child.js` sigue en uso en la ilustración de /lecturas.

## Procedencia

- Generadas con IA a pedido del usuario. Se recibieron el 2026-11-27 como PNG con canal alfa en `figuras-nuevas/` (fuera del repo publicado), junto con un `LEEME.md` del generador.
- Originales de 1173 a 2172 px por el lado mayor; no se ampliaron.
- **Prompts exactos: pendientes.** El paquete no los traía. Pégalos aquí cuando estén, uno por pieza.

### Dirección pedida

Papel recortado mate, paleta rojo óxido #a8432f, verde petróleo #14423f, ocre #c99a3b, azul tinta #2b3a67 y papel crema #ead9b2; papel picado en magenta, naranja y morado. Poses naturales y variadas, cada figura haciendo algo; nada de brillo 3D, plastilina, cachetes rosas ni brazos arriba. El usuario confirmó que las caras con rasgos sí van.

1. Jardín: árbol de copa calada y tres niños sentados bajo él, uno leyendo en voz alta.
2. Ciudad: desfile de perfil con jarana, tambor, vara con flor de cempasúchil y sombrero de catrina, más una tira de papel picado.
3. Bosque de noche: fogata, una niña con farol, un niño leyendo, otro acostado mirando el cielo; luna y estrellas de papel dorado.

## Archivos y procesamiento

Todos en `public/assets/figuras/`. Cada original se recortó a su contenido (`sharp().trim()`) y se exportó a WebP (calidad 82, alfa 90) a unas 2.2 veces su tamaño en el `viewBox` 800 × 650 del escenario. Eso cubre una pantalla de 1920 px a densidad 1.5 sin cargar los originales.

| Archivo | Original | Px | Notas |
|---|---|---|---|
| `arbol.webp` | `01-jardin/arbol.png` | 1007 × 1144 | |
| `jardin-lectura.webp` | `01-jardin/lectura.png` | 335 × 440 | Se borró un halo claro del borde (píxeles semitransparentes y claros → alfa 0). |
| `jardin-escucha.webp` | `01-jardin/escucha.png` | 287 × 452 | |
| `jardin-senala.webp` | `01-jardin/senala.png` | 368 × 420 | |
| `ciudad-sombrero.webp` | `02-ciudad/sombrero.png` | 293 × 506 | Provisional: el sombrero no es de catrina. |
| `ciudad-flor.webp` | `02-ciudad/flor.png` | 295 × 506 | |
| `ciudad-jarana.webp` | `02-ciudad/jarana.png` | 330 × 506 | |
| `ciudad-tambor.webp` | `02-ciudad/tambor.png` | 282 × 506 | |
| `papel-picado.webp` | `02-ciudad/papel-picado.png` | 1100 × 294 | Los calados venían rellenos de blanco. Se volvieron transparentes todos los píxeles claros y poco saturados (incluidas calaveras y flores, que quedan caladas). Calidad 78. |
| `fogata.webp` | `03-bosque/fogata.png` | 245 × 330 | Provisional: leños azules. |
| `bosque-farol.webp` | `03-bosque/farol.png` | 374 × 452 | Provisional: contorno ocre desplazado. |
| `bosque-lectura.webp` | `03-bosque/lectura.png` | 323 × 440 | Provisional: contorno ocre desplazado. |
| `bosque-acostado.webp` | `03-bosque/cielo.png` | 572 × 290 | El original venía mal nombrado. |
| `luna.webp` | `03-bosque/luna.png` | 208 × 266 | Sustituye a la luna SVG. |
| `estrella.webp` | `03-bosque/estrella.png` | 64 × 60 | Se repite en las cinco estrellas colgantes. |

## Correcciones pedidas al generador

- Todos: variar tenis y camisetas; hoy todos llevan los mismos.
- Sombrero: «wearing a wide-brimmed Catrina hat with large flowers and feathers».
- Papel picado: «The cut-out holes must be fully transparent (alpha 0), not white or translucent fill».
- Bosque: quitar el contorno ocre; ropa en colores claros para que se lea contra el cielo azul.
- Fogata: leños en rojo óxido u ocre, no azules.

## Segundo lote: siluetas (retirado salvo la fogata)

Recibido el 2026-11-27 en `siluetas-teatro-nuevas/`. Siluetas de un solo color, sin rasgos. Es el lote que se eligió. Están en `public/assets/siluetas/`, procesadas igual que el primer lote (recorte, WebP calidad 82, alfa 90, unas 2.2 veces su tamaño en escena). Árbol, luna y estrella son idénticos a los del primer lote y siguen en `public/assets/figuras/`.

| Archivo | Original | Notas |
|---|---|---|
| `jardin-lectura.webp` | `01-jardin/lectura.png` | |
| `jardin-escucha.webp` | `01-jardin/escucha.png` | Volteado en escena para mirar al lector. |
| `ciudad-tambor.webp`, `ciudad-flor.webp`, `ciudad-jarana.webp`, `ciudad-catrina.webp` | `02-ciudad/*.png` | La catrina va al frente del desfile: ocre sobre el edificio amarillo se perdía. |
| `bosque-farol.webp`, `bosque-lectura.webp` | `03-bosque/farol.png`, `03-bosque/lectura.png` | La lectora va volteada hacia la fogata. |
| `fogata.webp` | `03-bosque/fogata.png` | Leños ya en rojo óxido. |

**Descartadas:** `01-jardin/acostado.png` y `03-bosque/cielo.png`. Parecen niños sin ropa y el sitio es público, con menores. Por eso el jardín queda con dos niños y el bosque sin el niño acostado.

Pendientes para el generador: el niño acostado del bosque y un tercer niño para el jardín, ambos con ropa visible en la silueta. También borde de tijera con filo blanco en todas.

> Child fully clothed: visible t-shirt with sleeves, long pants or shorts with a clear hem line, and shoes (no bare feet). The clothing edges must read clearly in the silhouette outline. Irregular hand-cut scissor edge with a thin white paper-core rim.

Las figuras con cara del primer lote se retiraron del sitio. De ese lote sólo quedan el árbol, la luna y la estrella en `public/assets/figuras/`; la tabla del primer lote es histórica.

El papel picado (de ambos lotes) se retiró de la ciudad el 2026-11-27: era de Día de Muertos y ya no corresponde.

## Tercer lote: títeres de estambre (en uso)

Recibido el 2026-11-28 en `ilustraciones-estambre/`: títeres de cartón dibujados con plumón, con pelo y ropa de estambre, montados en un palito de paleta. Prompts exactos: pendientes.

Procesamiento: recorte al contenido; el palito se corta al 10 % del alto del niño bajo la línea de los pies y después se corta en los pies y se le pone detrás el tramo limpio de su propio palito (sin pestañas ni punta redonda), estirado hasta cinco veces ese alto para que salga por abajo del escenario en los tres actos (medida fila por fila donde el ancho opaco deja de ser el del palito), para que todos queden alineados; WebP calidad 82, alfa 90, a unas 2.2 veces su tamaño en escena. 

| Archivo en `public/assets/estambre/` | Original | Acto |
|---|---|---|
| `jardin-observa.webp` | `jardin-observa.png` | Jardín: niña acostada que escucha. |
| `jardin-escucha.webp` | `jardin-escucha.png` | Jardín: niño arrodillado. |
| `jardin-lectura.webp` | `nino-leyendo.png` | Jardín: quien lee en voz alta. Su trazo y su tono de piel son un poco distintos a los del resto. |
| `perrito.webp` | Foto de un títere real de papel rosa en palito, recortada por el usuario (2026-11-28) | Jardín: escucha junto a la niña acostada. No es generado. |
| `ciudad-tambor.webp`, `ciudad-flor.webp`, `ciudad-jarana.webp`, `ciudad-catrina.webp` | `ciudad-*.png` | Ciudad: desfile. El sombrero es floreado más que de catrina. |
| `bosque-farol.webp`, `bosque-lectura.webp` | `bosque-*.png` | Bosque: alrededor de la fogata; la lectora va volteada hacia el fuego. |

Sin usar: `bosque-cielo.png` (niño acostado mirando el cielo). Su palito es horizontal y cruza la pierna, así que no se puede esconder tras la colina. Pedir: «same puppet, but the popsicle stick attached to the back and pointing straight down».
