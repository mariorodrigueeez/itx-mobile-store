# Mobile Store – Prueba Front-End ITX

SPA para consultar y comprar dispositivos móviles, con dos vistas: listado (PLP) y detalle (PDP).

## Puesta en marcha

Requiere Node.js 22.12 o superior.

```bash
npm install
npm start
```

| Script | Descripción |
| --- | --- |
| `npm start` | Modo desarrollo |
| `npm run build` | Comprobación de tipos y compilación para producción |
| `npm test` | Lanza los tests |
| `npm run lint` | Comprobación de código |
| `npm run preview` | Sirve la compilación de producción |


## Stack

React 19, Vite, TypeScript, Tailwind CSS 4, React Router, Vitest con Testing Library y ESLint.

## Funcionalidad

- **Listado:** rejilla adaptativa de 2 a 4 columnas y búsqueda en tiempo real por marca y modelo. La búsqueda se guarda en la URL (`?q=`), de modo que se conserva al recargar o al volver del detalle.
- **Detalle:** imagen, especificaciones, selectores de almacenamiento y color, y botón para añadir a la cesta. Si un selector tiene una sola opción, aparece seleccionada; si tiene varias, hay que elegir.
- **Cabecera:** enlace al inicio, breadcrumbs y contador de la cesta, persistido en `localStorage`.
- **Estados:** skeletons durante la carga, errores con reintento, búsqueda sin resultados y página 404.

## Diseño y accesibilidad

Cada producto es un cromo blanco, que integra las imágenes del API (como máximo 160 × 212 px, con fondo blanco). El sistema visual se describe en [DESIGN.md](DESIGN.md).

Criterio: WCAG 2.2 AA. Contraste de texto superior a 6:1, manejo completo con teclado, foco visible y trasladado al contenido al navegar, errores de formulario asociados a su campo y respeto de la preferencia de movimiento reducido.

## Arquitectura

Arquitectura hexagonal ligera, organizada por capas:

```
src/
├── domain/          Modelos, puertos (interfaces) y reglas puras como el filtrado
├── application/     Servicios: productos y cesta
├── infrastructure/  Adaptadores de los puertos
│   ├── http/        Cliente HTTP
│   ├── cache/       Caché en localStorage con expiración de 1 hora
│   └── repositories/ Acceso al API y conversión de sus respuestas al dominio
├── ui/              React: páginas, layout, componentes, hooks, contextos y rutas
├── container.ts     Conecta los puertos con sus adaptadores
└── main.tsx         Punto de entrada
tests/               Tests de integración de las vistas y utilidades
```

| Capa | Puede importar de |
| --- | --- |
| `domain` | nada |
| `application` | `domain` |
| `infrastructure` | `domain` |
| `ui` | `application`, `domain` |

ESLint comprueba estas reglas: una importación no permitida hace fallar `npm run lint`.

Recorrido de una petición: página → `useResource` → servicio → repositorio → caché → cliente HTTP. Los componentes leen la promesa con `use()` de React 19; `ResourceBoundary` muestra el skeleton o el error.

### Caché

Cada respuesta de producto se guarda en `localStorage` durante una hora; después se vuelve a pedir. Las peticiones simultáneas a un mismo recurso se comparten, por lo que breadcrumbs y detalle generan una sola llamada. Si el almacenamiento no está disponible, la aplicación funciona sin caché.

### Cesta y proxy

El API identifica la cesta con una cookie de sesión, pero su configuración CORS no permite enviarla desde otro dominio: llamándolo directamente, `count` siempre sería 1. Por eso la aplicación pide `/api` a su propio origen y Vite lo redirige al API, tanto en `npm start` como en `npm run preview`.

Al desplegar, el hosting debe:

1. Redirigir `/api/*` a `https://itx-frontend-test.onrender.com/api/*`.
2. Servir `index.html` en el resto de rutas, por ser una SPA.

Si no es posible redirigir el API, se puede compilar con `VITE_API_BASE_URL=https://itx-frontend-test.onrender.com`. Todo funciona, salvo que el contador no pasará de 1.

## Particularidades del API

Se resuelven en `product-mapper.ts`:

- `price` llega como texto y a veces vacío: se muestra «Precio no disponible».
- `displaySize` contiene la resolución y `displayResolution` las pulgadas: están intercambiados.
- Algunos campos tienen erratas: `dimentions`, `secondaryCmera`.
- CPU, RAM, sistema operativo y cámaras llegan como texto o como lista, según el producto.

Además, un producto inexistente responde `500` en lugar de `404`, por lo que no se puede distinguir de un fallo del servidor. El API tampoco indica la moneda: se asume el euro.
