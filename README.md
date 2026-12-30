# Mobile Store – Prueba Front-End ITX

SPA para consultar y comprar dispositivos móviles, con dos vistas: listado (PLP) y detalle (PDP).

## Puesta en marcha

Requiere Node.js 22.12 o superior.

```bash
npm install
npm start
```

La aplicación se abre en <http://localhost:5173>. La primera carga puede tardar si el servidor de la prueba estaba inactivo.

| Script | Descripción |
| --- | --- |
| `npm start` | Modo desarrollo |
| `npm run build` | Comprobación de tipos y compilación para producción |
| `npm test` | Tests unitarios y de integración |
| `npm run lint` | Comprobación de código |
| `npm run test:e2e` | Tests en navegadores reales (la primera vez: `npx playwright install`) |
| `npm run preview` | Sirve la compilación de producción |

## Requisitos del enunciado

| Requisito | Dónde se resuelve |
| --- | --- |
| SPA con enrutado en cliente | `ui/router/routes.tsx` |
| Listado completo, máximo 4 por fila y adaptativo | `ProductList`, `ProductGrid` |
| Búsqueda en tiempo real por marca y modelo | `SearchBar`, `useSearchQuery`, `domain/product/filter-products.ts` |
| Detalle en dos columnas y enlace de vuelta | `ProductDetailPage`, `ProductDetailLayout` |
| Atributos del producto | `ProductDescription` |
| Selectores de almacenamiento y color, con la opción única preseleccionada | `ProductActions`, `OptionSelector` |
| Cabecera con enlace, breadcrumbs y contador | `ui/layout` |
| Contador devuelto por el API y persistido | `useCartCount`, `storage-cart-count-store.ts` |
| Caché en cliente con expiración de 1 hora | `infrastructure/cache/expiring-cache.ts` |

El enunciado solo pide filtrar por texto en marca y modelo, y no se han añadido otros filtros. El API tampoco los ofrece: ignora cualquier parámetro y devuelve siempre los 100 productos, por lo que el filtrado se hace en cliente.

## Arquitectura

Arquitectura hexagonal ligera. La prueba pide API, caché con expiración y cesta persistente: aislar esas piezas de React permite probarlas por separado y cambiarlas sin tocar la interfaz. Por ejemplo, guardar la caché en otro sitio solo afecta a `infrastructure`. A cambio hay más archivos que en una estructura plana, por lo que se ha limitado a lo necesario: un servicio por concepto y ninguna librería de inyección de dependencias.

```
src/
├── domain/          Modelos, puertos (interfaces) y reglas puras como el filtrado
├── application/     Servicios: productos y cesta
├── infrastructure/  Adaptadores de los puertos
│   ├── http/        Cliente HTTP
│   ├── cache/       Caché en localStorage con expiración de 1 hora
│   └── repositories/ Acceso al API y conversión de sus respuestas al dominio
├── ui/              React: páginas, layout, componentes, hooks, contexto y rutas
├── container.ts     Conecta los puertos con sus adaptadores
└── main.tsx         Punto de entrada
tests/               Tests de integración de las vistas y utilidades
e2e/                 Tests de Playwright
```

| Capa | Puede importar de |
| --- | --- |
| `domain` | nada |
| `application` | `domain` |
| `infrastructure` | `domain` |
| `ui` | `application`, `domain` |

ESLint comprueba estas reglas: una importación no permitida hace fallar `npm run lint`.

Recorrido de una petición: página → `useResource` → servicio → repositorio → caché → cliente HTTP.

## Decisiones técnicas

### Herramientas

- **React 19 y Vite.** Arranque inmediato y sin SSR, como pide el enunciado.
- **TypeScript.** El enunciado permite JavaScript, pero los tipos hacen explícitos los contratos entre capas y los datos que pueden faltar. Se usa la versión 6 porque `typescript-eslint` todavía no admite la 7.
- **Tailwind CSS 4.** Se integra con su plugin de Vite, sin `tailwind.config.js` ni PostCSS. Los tokens de diseño se definen en CSS, en el bloque `@theme` de `ui/styles/index.css`.
- **React Router 8.** Además del enrutado en cliente, resuelve la búsqueda en la URL, la posición de scroll al volver y la animación entre vistas, sin más dependencias. Rutas `/` y `/product/:productId`, página 404 y pantalla para errores inesperados.
- **Sin librería de estado ni de peticiones.** El único estado global es el contador de la cesta, y la caché es un requisito que interesaba resolver de forma visible.

### Carga de datos y skeletons

- Los componentes leen la promesa con `use()`, la forma que ofrece React 19 para esperar datos, dentro de `<Suspense>`. Así cada componente recibe los datos ya listos, sin gestionar estados de carga con `useEffect`. `ResourceBoundary` reúne el skeleton, el error y el reintento.
- Se usan skeletons en lugar de un indicador giratorio porque anticipan lo que va a aparecer y evitan saltos.
- Los skeletons reproducen la estructura final para que el contenido apenas se mueva. Aparecen con 150 ms de retardo, de modo que no parpadean en cargas casi instantáneas.
- Al llegar desde el listado, el detalle muestra al momento la foto, el nombre y el precio ya conocidos mientras carga el resto.

### Caché

- Cada respuesta de producto se guarda en `localStorage` una hora; después se vuelve a pedir. Se eligió frente a la memoria para que sobreviva a una recarga.
- Las peticiones simultáneas a un mismo recurso se comparten: breadcrumbs y detalle generan una sola llamada.
- Los errores no se guardan. Si el almacenamiento está lleno, bloqueado o corrupto, la aplicación sigue funcionando.

### Búsqueda

- Se guarda en la URL (`?q=`): se conserva al recargar, al compartir el enlace y al volver del detalle, junto con la posición de scroll.
- Filtra en cada pulsación, sin espera añadida: son 100 productos ya cargados y no genera peticiones.
- Ignora mayúsculas y tildes, y encuentra las palabras en cualquier orden (`z6 acer`).

### Cesta y proxy

El API identifica la cesta con una cookie de sesión, pero su configuración CORS no permite enviarla desde otro dominio: llamándolo directamente, `count` siempre sería 1. Por eso la aplicación pide `/api` a su propio origen y Vite lo redirige al API, tanto en `npm start` como en `npm run preview`.

- El contador es el que devuelve el API, no un cálculo propio. Se lee con `useSyncExternalStore` y se sincroniza entre pestañas.
- Solo se preselecciona una opción cuando es la única. Si hay varias, elige el usuario, para que no compre un color o una capacidad sin darse cuenta.
- Si faltan opciones por elegir, el error aparece junto al selector y recibe el foco. Un doble clic no añade dos unidades.
- La confirmación aparece junto a la cesta con la foto y las opciones elegidas. Se cierra a los 5 segundos, salvo que se esté señalando o usando.

Al desplegar, el hosting debe:

1. Redirigir `/api/*` a `https://itx-frontend-test.onrender.com/api/*`.
2. Servir `index.html` en el resto de rutas, por ser una SPA.

Si no es posible redirigir el API, se puede compilar con `VITE_API_BASE_URL=https://itx-frontend-test.onrender.com`. Todo funciona, salvo que el contador no pasará de 1.

### Diseño

El sistema visual se describe en [DESIGN.md](DESIGN.md).

- **Idea:** cada producto es un cromo blanco. Las fotos del API son pequeñas (como máximo 160 × 212 px) y con fondo blanco, así que se integran en la tarjeta en lugar de flotar sobre otro color.
- **Color:** ultramar para cabecera y acciones, y lima como acento. Se probó un color por gama y se descartó porque no se entendía sin explicación.
- **Tipografía:** Sofia Sans Condensed en títulos, modelos y precios, y Sofia Sans en el resto. Se sirven desde el proyecto, sin peticiones a terceros.
- **Imágenes:** se muestran las originales, sin retoques. El API no ofrece versiones mayores, así que en el detalle se amplían a costa de algo de nitidez.
- **Detalle:** compactado para que la ficha y el botón de compra quepan en una pantalla de portátil con la mayoría de productos.

### Responsive

Resuelto solo con clases de Tailwind, partiendo del móvil y ampliando con `sm`, `md` y `lg`:

| | Móvil (< 768 px) | Tableta (768–1023 px) | Escritorio (≥ 1024 px) |
| --- | --- | --- | --- |
| Listado | 2 columnas | 3 columnas | 4 columnas |
| Detalle | 1 columna y barra de compra fija | 2 columnas | 2 columnas |
| Cabecera | 2 filas (1 desde 640 px) | 1 fila | 1 fila |

La barra de compra existe porque en una sola columna el botón quedaba varios cientos de píxeles por debajo de la primera pantalla.

La variante propia `short` compacta las pantallas muy bajas, como un móvil en horizontal. Los tests de Playwright recorren seis tamaños, de 320 a 1920 px.

### Animaciones

Cada una comunica un cambio, y todas se desactivan con la preferencia de movimiento reducido:

- La esquina de la tarjeta se despega al señalarla o enfocarla.
- La foto viaja del listado al detalle con la View Transitions API, integrada en React Router. Donde no existe, se navega sin animación.
- El contador se «pega» en la cabecera al añadir un producto, y el aviso de compra entra desde arriba.

### Accesibilidad

Criterio: WCAG 2.2 AA, comprobado con axe en todas las vistas. Contraste de texto superior a 6:1, manejo completo con teclado, foco visible y trasladado al contenido al navegar, enlace para saltar al contenido, y estados anunciados a los lectores de pantalla.

## Tests

- **Vitest y Testing Library:** reglas de dominio, caché, conversión de datos y flujos completos de cada vista, sustituyendo solo los repositorios.
- **Playwright:** los flujos principales en Chromium, Firefox, WebKit y móvil, con el API simulado para que el resultado no dependa del servidor. Incluye red lenta, errores, doble clic, caché caducada o corrupta, varias pestañas, teclado y accesibilidad.

## Particularidades del API

Se resuelven en `product-mapper.ts`:

- `price` llega como texto y a veces vacío: se muestra «Precio no disponible».
- `displaySize` contiene la resolución y `displayResolution` las pulgadas: están intercambiados.
- Algunos campos tienen erratas: `dimentions`, `secondaryCmera`.
- CPU, RAM, sistema operativo y cámaras llegan como texto o como lista, según el producto.

Además, un producto inexistente responde `500` en lugar de `404`, por lo que no se puede distinguir de un fallo del servidor. El API tampoco indica la moneda: se asume el euro.

## Fuera del alcance

- **Página de cesta:** el enunciado limita la aplicación a dos vistas y solo describe un servicio para añadir productos, no para consultarlos ni quitarlos.
- **Filtros por características:** el listado del API no incluye CPU, RAM ni el resto de atributos. Habría que pedir el detalle de los 100 productos.
- **Paginación:** el enunciado pide mostrar todos los productos. Las imágenes que no se ven al abrir la página se cargan al acercarse a ellas.
