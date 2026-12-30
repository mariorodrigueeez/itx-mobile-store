---
name: Mobile Store
colors:
  primary: "#2a2bd1"
  primary-dark: "#1c1c9c"
  ink: "#15143d"
  muted: "#55547a"
  ground: "#f1f1fb"
  line: "#d3d2ec"
  control: "#7877a0"
  lime: "#d5ec6b"
  success: "#11633b"
  danger: "#ad1239"
typography:
  display:
    fontFamily: "Sofia Sans Condensed Variable"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: "Sofia Sans Variable"
    fontSize: "1rem"
rounded:
  lg: "0.5rem"
  xl: "0.75rem"
  2xl: "1rem"
---

# Sistema visual

Los tokens viven en `src/ui/styles/index.css` (`@theme`).

## Idea

Un álbum de cromos. Cada tarjeta es un cromo blanco de borde fino en el que se integra la foto, que ya trae fondo blanco. Los huecos con borde discontinuo representan lo que falta: búsqueda sin resultados, errores, 404 o imagen no disponible.

## Color

- **Ultramar (`primary`)**: cabecera, acciones y selección. Nunca como adorno.
- **Tarjetas**: blancas con borde `line`. El color no distingue productos.
- **Lima** es el acento sobre ultramar: contador de la cesta, foco y logotipo.
- Texto en `ink`; `muted` para datos secundarios, sobre `ground` o blanco.

## Tipografía

Sofia Sans Condensed en títulos, modelos y precios; Sofia Sans en el resto. Ambas se sirven desde el proyecto.

## Componentes

- **Botones y campos**: 56 px de alto, radio `xl`. Opciones: 48 px; la elegida lleva relleno y marca de verificación, no solo color.
- **Foco**: contorno de 3 px, ultramar sobre claro y lima sobre ultramar (`.on-primary`).
- **Barra de compra**: por debajo de `md`, precio y botón quedan fijos al pie de la pantalla.
- **Aviso de cesta**: bajo la cabecera, cerca del contador, para no tapar el botón de compra. Muestra foto, modelo y opciones elegidas.
- **Sin sombras** en reposo: la profundidad se reserva a la esquina despegada y al aviso de cesta.

## Movimiento

La esquina del cromo se despega al señalarlo, la foto viaja del listado al detalle (View Transitions) y el contador se «pega» al añadir. Con movimiento reducido, todo es inmediato.
