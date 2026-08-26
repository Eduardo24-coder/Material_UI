# Guía de exposición: Material UI y TechStore UI

Esta guía está pensada para **entender** el tema y explicarlo con palabras propias. Las frases marcadas como “Explicación oral” sirven como apoyo, no como texto obligatorio para memorizar.

## 1. Introducción

### ¿Qué es el desarrollo frontend?

El frontend es la parte de una aplicación con la que la persona interactúa directamente: textos, imágenes, botones, formularios, menús y animaciones. Se ejecuta principalmente en el navegador. En TechStore UI, todo lo que vemos —catálogo, buscador, carrito y cambio de tema— pertenece al frontend.

### ¿Qué problema resuelven las librerías de componentes?

Sin una librería, el equipo tendría que diseñar y programar desde cero muchos elementos repetidos: botones, ventanas modales, campos, tarjetas y su adaptación a móviles. Una librería de componentes ofrece piezas ya construidas que podemos combinar y personalizar. Así se reduce trabajo repetitivo y se mantiene una apariencia consistente.

### ¿Qué es Material UI y por qué es importante?

Material UI, actualmente conocido como **MUI**, es una librería de componentes de interfaz para React. Proporciona componentes listos para usar, un sistema de estilos, temas, diseño responsive, iconos y consideraciones de accesibilidad. Es importante porque permite crear interfaces profesionales con rapidez sin impedir que el desarrollador controle el diseño y la lógica.

> **Explicación oral:** “El frontend es lo que el usuario ve y utiliza. MUI nos da piezas visuales reutilizables para React, como botones, tarjetas y ventanas. En lugar de construir cada pieza desde cero, las combinamos y personalizamos para desarrollar más rápido y con un diseño consistente.”

## 2. Diferencias fundamentales

| Tecnología | Qué es | Papel en TechStore UI |
|---|---|---|
| JavaScript | Lenguaje de programación | Maneja datos, filtros, carrito y eventos. |
| React | Librería de JavaScript para crear interfaces con componentes | Organiza la aplicación y actualiza la pantalla cuando cambia el estado. |
| Material Design | Sistema y conjunto de principios de diseño creado por Google | Inspira aspectos visuales y patrones de interacción. No es código por sí mismo. |
| Material UI (MUI) | Librería de componentes para React | Proporciona `Button`, `Card`, `Dialog`, temas y otros elementos ya preparados. |

La relación puede memorizarse así:

**JavaScript → lenguaje → React → construcción de interfaces → MUI → componentes visuales para esas interfaces.**

Material Design es diferente: ofrece ideas y reglas de diseño; MUI las convierte en componentes utilizables en React, aunque MUI también permite crear estilos visuales propios.

### Librería frente a framework

- En una **librería**, nuestro código decide cuándo utilizarla. Elegimos e importamos las piezas necesarias. React y MUI se consideran librerías.
- Un **framework** suele definir una estructura más completa y dirige el flujo de la aplicación. El proyecto debe adaptarse a sus reglas y convenciones.

Una forma corta de decirlo: **con una librería llamamos a sus herramientas; un framework organiza gran parte de cómo debe construirse el proyecto**. La frontera no siempre es absoluta, pero esta diferencia explica el control general.

## 3. ¿Qué es Material UI?

- **Definición:** biblioteca de componentes de interfaz de usuario para React.
- **Tipo de tecnología:** dependencia frontend escrita para el ecosistema de JavaScript y React.
- **Propósito:** acelerar la creación de interfaces accesibles, consistentes, personalizables y responsive.
- **Funcionamiento:** instalamos paquetes, importamos componentes y los utilizamos como etiquetas JSX con propiedades llamadas *props*.
- **Relación con React:** los elementos de MUI son componentes React; reciben props, responden a eventos y pueden depender del estado.
- **Relación con Material Design:** MUI nació como una implementación de esos principios, pero su sistema de temas permite alejarse del aspecto predeterminado.
- **Significado de MUI:** es el nombre actual y abreviado de la biblioteca anteriormente conocida como Material-UI.

Ejemplo conceptual:

```jsx
<Button variant="contained">Agregar</Button>
```

`Button` es el componente, `variant` es una prop y `Agregar` es su contenido.

> **Explicación oral:** “MUI es una librería frontend de componentes para React. Instalamos el paquete, importamos las piezas que necesitamos y las utilizamos en JSX. Nos proporciona comportamiento y estilos base, pero la lógica de la aplicación y las decisiones de diseño siguen siendo nuestras.”

## 4. Características principales

| Concepto | Explicación sencilla | Ejemplo en TechStore UI |
|---|---|---|
| Componentes reutilizables | Una pieza puede usarse muchas veces con datos distintos. | `ProductCard` combina componentes MUI y se repite para los ocho productos. |
| Diseño responsive | La interfaz cambia según el tamaño de pantalla. | `Grid` muestra 1, 2 o 3 columnas; el `Drawer` ocupa todo el ancho en móvil. |
| Sistema de temas | Valores globales controlan colores, tipografía y formas. | `createTheme` define colores, fondo y bordes para toda la tienda. |
| Personalización | Props y `sx` permiten ajustar componentes sin grandes hojas CSS. | Las tarjetas elevan su sombra al pasar el cursor y el encabezado usa transparencia. |
| Accesibilidad | Los componentes incluyen bases de teclado, foco y semántica; el equipo debe completarlas. | Los `IconButton` tienen `aria-label`, y `Dialog`/`Drawer` controlan el foco. |
| Componentes prediseñados | Ya incluyen apariencia y comportamiento comunes. | `Dialog`, `Select`, `Snackbar` y `Drawer` no se construyeron desde cero. |
| Integración con React | Props, eventos y estado controlan los componentes. | `open={cartOpen}` conecta el estado de React con el `Drawer`. |
| Iconos | Un paquete ofrece iconos como componentes React. | Carrito, búsqueda, tema, eliminar, cerrar y agregar. |
| Modo claro y oscuro | El tema puede cambiar globalmente según un valor. | `mode` alterna entre `light` y `dark`; `ThemeProvider` propaga el resultado. |

**Aclaración sobre accesibilidad:** MUI ofrece una buena base, pero no garantiza automáticamente que toda aplicación sea accesible. El desarrollador todavía debe usar textos claros, etiquetas, contraste adecuado, orden lógico y probar el teclado y lectores de pantalla.

## 5. Componentes MUI utilizados realmente

### Estructura y distribución

| Componente | Qué es y para qué sirve | Uso en TechStore UI |
|---|---|---|
| `Box` | Contenedor genérico compatible con `sx`. | Fondos, secciones, imagen recortada y distribución. |
| `Container` | Limita y centra el ancho del contenido. | Barra superior, sección principal y catálogo. |
| `Grid` | Sistema responsive de filas y columnas. | Distribuye tarjetas en 1, 2 o 3 columnas. |
| `Stack` | Alinea elementos vertical u horizontalmente con espacio uniforme. | Filtros, botones, detalle, carrito y estados vacíos. |
| `Divider` | Separador visual. | Separa encabezados y contenido en diálogo y carrito. |

### Navegación, texto e interacción

| Componente | Qué es y para qué sirve | Uso en TechStore UI |
|---|---|---|
| `AppBar` | Barra superior destacada. | Encabezado fijo de la tienda. |
| `Toolbar` | Ordena el contenido dentro del `AppBar`. | Logo, nombre, búsqueda, tema y carrito. |
| `Typography` | Aplica la escala tipográfica del tema. | Títulos, precios, descripciones y mensajes. |
| `Button` | Botón de acción con variantes visuales. | Ver detalles, agregar, cerrar y checkout deshabilitado. |
| `IconButton` | Botón compacto cuyo contenido es un icono. | Tema, carrito, cerrar y eliminar. |
| `Tooltip` | Muestra una explicación breve al apuntar/focalizar. | Explica los botones del tema y carrito. |
| `Badge` | Indicador pequeño asociado a otro elemento. | Muestra la cantidad total sobre el carrito. |
| `Chip` | Etiqueta compacta para estado o categoría. | “Nuevo”, “Oferta”, “Popular” y categoría del detalle. |

### Catálogo y formularios

| Componente | Qué es y para qué sirve | Uso en TechStore UI |
|---|---|---|
| `Card` | Superficie que agrupa información relacionada. | Contenedor visual de cada producto. |
| `CardMedia` | Área multimedia de una tarjeta. | Contiene la imagen del producto. |
| `CardContent` | Zona de contenido principal de una tarjeta. | Categoría, nombre, descripción y precio. |
| `CardActions` | Zona reservada para acciones. | Botones “Ver detalles” y “Agregar”. |
| `TextField` | Campo de entrada completo. | Buscador controlado por estado. |
| `InputAdornment` | Elemento dentro del campo, antes o después del texto. | Icono de búsqueda dentro del `TextField`. |
| `FormControl` | Agrupa y coordina controles de formulario. | Envuelve el selector de categoría. |
| `InputLabel` | Etiqueta accesible de un control. | Texto “Categoría”. |
| `Select` | Lista de selección. | Filtra el catálogo por categoría. |
| `MenuItem` | Opción dentro de un menú o `Select`. | Cada categoría disponible. |

### Capas y retroalimentación

| Componente | Qué es y para qué sirve | Uso en TechStore UI |
|---|---|---|
| `Dialog` | Ventana modal que centra la atención. | Muestra información ampliada del producto. |
| `DialogTitle` | Encabezado del diálogo. | “Detalles del producto” y botón cerrar. |
| `DialogContent` | Cuerpo del diálogo. | Imagen, categoría, descripción y precio. |
| `DialogActions` | Acciones finales del diálogo. | Cerrar o agregar al carrito. |
| `Drawer` | Panel que entra desde un borde. | Carrito que aparece desde la derecha. |
| `Snackbar` | Mensaje temporal no bloqueante. | Aparece después de agregar un producto. |
| `Alert` | Mensaje con nivel semántico. | Comunica éxito dentro del `Snackbar`. |
| `List`, `ListItem`, `ListItemText` | Estructura una colección de elementos. | Lista de productos del carrito. |

### Tema

| Componente/API | Para qué sirve | Uso |
|---|---|---|
| `ThemeProvider` | Entrega un tema a los componentes descendientes. | Envuelve toda la aplicación. |
| `createTheme` | Crea la configuración del tema. | Colores, modo, tipografía, bordes y ajustes globales. |
| `CssBaseline` | Normaliza estilos básicos del navegador. | Mantiene una base visual consistente. |

También usamos iconos del paquete `@mui/icons-material`: búsqueda, dispositivos, carrito, modo claro/oscuro, cerrar, eliminar y agregar.

## 6. Ventajas y desventajas

### Ventajas

- **Desarrollo rápido:** piezas complejas como `Dialog` y `Drawer` ya tienen estructura y comportamiento base.
- **Reutilización:** las mismas piezas aceptan datos y props diferentes.
- **Consistencia:** colores, espacios y tipografía responden a un sistema común.
- **Responsive:** acepta valores por breakpoint directamente en `sx` y props.
- **Personalización:** tema, variantes, props y `sx` permiten adaptar la apariencia.
- **Documentación y comunidad:** existen ejemplos para muchos casos habituales.
- **Integración con React:** utiliza el mismo modelo de componentes, props, eventos y estado.
- **Accesibilidad inicial:** muchos patrones incluyen manejo base de foco y teclado.

### Desventajas o limitaciones

- Añade dependencias y aumenta el tamaño inicial del JavaScript si no se administra bien.
- Una interfaz poco personalizada puede verse similar a muchas otras aplicaciones MUI.
- Para diseños artísticos o muy particulares puede requerir bastante personalización.
- Hay que aprender su API, sistema de temas, props y convenciones.
- Actualizaciones mayores pueden exigir cambios en el código.
- `sx` excesivamente largo puede dificultar la lectura; conviene dividir componentes y reutilizar estilos.
- No reemplaza el conocimiento de HTML, CSS, JavaScript, React ni accesibilidad.

## 7. Casos de uso

MUI encaja especialmente bien en dashboards, paneles administrativos, tiendas, formularios, aplicaciones empresariales, prototipos y aplicaciones web responsive. Es útil cuando importan la rapidez, consistencia y abundancia de controles.

Puede no ser la mejor opción cuando se necesita una experiencia visual totalmente experimental, una página extremadamente pequeña donde el peso es crítico, un proyecto que no utiliza React o una identidad gráfica que obligaría a sobrescribir casi todos los estilos. En Angular existe Angular Material; no se usa MUI como sustituto directo.

## 8. Demostración de TechStore UI (5–8 minutos)

### 0:00–0:40 — Vista general

**Acción:** abrir la página principal.

**Qué explicar:** “Esta es una aplicación frontend hecha con React y MUI. Los datos son locales; no hay backend ni base de datos porque queremos demostrar componentes, estado y diseño responsive.”

### 0:40–1:15 — AppBar

**Acción:** señalar el encabezado.

**Qué explicar:** “`AppBar` y `Toolbar` organizan la identidad, búsqueda y acciones. `IconButton`, `Tooltip` y `Badge` complementan la interacción.”

### 1:15–2:00 — Cards

**Acción:** recorrer dos tarjetas.

**Qué explicar:** “Cada producto reutiliza el mismo `ProductCard`. Por dentro combina `Card`, `CardMedia`, `CardContent`, `Chip`, `Typography` y botones; solo cambian las props con los datos.”

### 2:00–2:50 — Búsqueda y filtro

**Acción:** escribir “mouse”, borrar y escoger “Accesorios”.

**Qué explicar:** “`TextField` y `Select` están controlados por estado de React. MUI presenta los controles; React conserva el valor y JavaScript filtra el arreglo local.”

### 2:50–3:35 — Detalle

**Acción:** pulsar “Ver detalles” y cerrar.

**Qué explicar:** “`Dialog` centra la atención sin crear otra página. Su visibilidad depende del producto seleccionado. Incluye título, contenido y acciones reutilizables.”

### 3:35–4:20 — Agregar y notificación

**Acción:** agregar un producto.

**Qué explicar:** “La lógica actualiza el estado del carrito. `Snackbar` muestra retroalimentación temporal y `Alert` comunica que la operación fue exitosa.”

### 4:20–5:20 — Badge y Drawer

**Acción:** agregar de nuevo, observar el contador, abrir el carrito y eliminar.

**Qué explicar:** “`Badge` presenta la cantidad. `Drawer` muestra un panel lateral con `List`. La cantidad y el total se calculan desde el estado; al eliminar, React vuelve a renderizar.”

### 5:20–6:10 — Tema

**Acción:** cambiar entre claro y oscuro.

**Qué explicar:** “Un estado cambia `palette.mode`; `createTheme` crea la configuración y `ThemeProvider` la distribuye. Los componentes reaccionan sin modificar cada uno manualmente.”

### 6:10–7:00 — Responsive

**Acción:** reducir el ancho del navegador o usar el modo móvil de herramientas de desarrollo.

**Qué explicar:** “Los valores `xs`, `sm` y `md` son breakpoints. El catálogo pasa de tres columnas a dos y luego a una. El carrito ocupa todo el ancho en móvil.”

### Cierre de la demo

“MUI aportó las piezas visuales y su comportamiento base; React conectó esas piezas con el estado; nosotros programamos los datos, filtros, carrito, tema y composición.”

## 9. Explicación de código

### A. Importar componentes

```jsx
import { Button, Card, Typography } from '@mui/material'
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded'
```

1. La primera línea importa tres componentes desde el paquete principal.
2. La segunda importa un icono como componente React desde el paquete de iconos.
3. Importar solo lo necesario mantiene claro qué utiliza el archivo.

### B. Card y Button

```jsx
<Card>
  <Typography variant="h6">{product.name}</Typography>
  <Button variant="contained" onClick={() => onAdd(product)}>Agregar</Button>
</Card>
```

1. `Card` agrupa información relacionada.
2. `Typography` muestra el nombre; `variant="h6"` selecciona una jerarquía tipográfica.
3. `Button` usa una apariencia rellena con `contained`.
4. `onClick` ejecuta nuestra función; MUI no decide qué agregar al carrito.

### C. Abrir el Dialog

```jsx
const [selectedProduct, setSelectedProduct] = useState(null)
<Button onClick={() => setSelectedProduct(product)}>Ver detalles</Button>
<ProductDialog product={selectedProduct} onClose={() => setSelectedProduct(null)} />
```

1. `selectedProduct` guarda el producto activo; `null` significa que no hay uno.
2. El botón guarda el producto elegido.
3. El diálogo recibe ese producto.
4. Al cerrar se vuelve a `null`; en el componente real eso evita renderizar el `Dialog`.

### D. Snackbar y Alert

```jsx
<Snackbar open={notificationOpen} autoHideDuration={2800}>
  <Alert severity="success">Producto agregado correctamente.</Alert>
</Snackbar>
```

1. `open` determina si se muestra.
2. `autoHideDuration` solicita ocultarlo después de 2.8 segundos.
3. `Alert` añade el significado visual de éxito.

### E. Drawer del carrito

```jsx
<Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
  {/* contenido del carrito */}
</Drawer>
```

1. `anchor="right"` indica desde dónde entra.
2. `open` lo conecta con el estado.
3. `onClose` actualiza el estado cuando el usuario cierra o pulsa fuera.
4. El contenido sigue siendo programado por nosotros.

### F. ThemeProvider y modo oscuro

```jsx
const [mode, setMode] = useState('light')
const theme = createTheme({ palette: { mode } })

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

1. El estado empieza en modo claro.
2. `createTheme` crea un tema cuya paleta depende de ese estado.
3. `ThemeProvider` hace que el tema esté disponible para sus descendientes.
4. En TechStore UI se envuelve el contenido de `App`, no otro `App`; el fragmento simplifica la idea.

El cambio real se ejecuta así:

```jsx
setMode((current) => current === 'light' ? 'dark' : 'light')
```

Lee el valor actual y devuelve el contrario. React vuelve a renderizar, se recalcula el tema y MUI actualiza la interfaz.

## 10. Sin MUI frente a con MUI

| Necesidad | Sin MUI | Con MUI |
|---|---|---|
| Botón | HTML, estilos, estados hover/focus/disabled y consistencia manual. | `Button` con variantes y tema. |
| Modal | Fondo, posición, foco, teclado, cierre y animación manuales. | `Dialog` aporta la base del patrón. |
| Panel lateral | Posición, transición, fondo y cierre manuales. | `Drawer` configurable. |
| Responsive | Media queries y reglas CSS propias. | Breakpoints en props y `sx`. |
| Temas | Variables/clases y adaptación componente por componente. | `createTheme` + `ThemeProvider`. |
| Consistencia | Hay que definir y vigilar cada regla. | Componentes comparten el mismo sistema. |

MUI **no crea automáticamente la aplicación**. El desarrollador todavía decide la estructura, escribe la lógica, administra estado, prepara datos, valida formularios, define accesibilidad, personaliza estilos y prueba el resultado. En TechStore UI, MUI no inventó los productos ni programó el filtro o el carrito: ofreció las piezas con las que construimos su interfaz.

## 11. Material UI y Angular

**¿MUI funciona con Angular?** MUI está diseñada para React. Angular posee su propia biblioteca oficial, **Angular Material**, que implementa patrones similares usando el sistema de componentes de Angular.

- **MUI → React.**
- **Angular Material → Angular.**

No son el mismo paquete y sus componentes no se copian directamente entre tecnologías.

## 12. Opinión y análisis personal

TechStore UI muestra que MUI es especialmente útil cuando una aplicación necesita muchos patrones comunes en poco tiempo. Construimos tarjetas, filtros, un modal, un panel lateral, mensajes y dos temas con una apariencia coherente. Lo más valioso no fue evitar todo el CSS, sino trabajar con un vocabulario de interfaz común: `Card` comunica agrupación, `Dialog` atención temporal y `Snackbar` retroalimentación.

También aprendimos su límite: MUI resolvió la presentación y parte del comportamiento visual, pero la experiencia solo funcionó cuando la conectamos con React. Nosotros definimos el estado, búsqueda, filtros, cantidades, eliminación y total. Por ello, MUI no sustituye al desarrollador: multiplica su velocidad cuando entiende React, JavaScript, diseño y necesidades del usuario.

## 13. Preguntas probables del profesor

1. **¿Qué es Material UI?** Una librería de componentes de interfaz para React.
2. **¿MUI es un framework?** No; es una librería. No impone la arquitectura completa.
3. **¿Qué diferencia existe entre React y MUI?** React construye y actualiza interfaces; MUI ofrece componentes visuales para React.
4. **¿Qué es Material Design?** Un sistema de principios y patrones de diseño creado por Google.
5. **¿MUI y Material Design son lo mismo?** No. Material Design son principios; MUI es código utilizable en React.
6. **¿MUI funciona sin React?** Sus componentes principales están diseñados para React.
7. **¿MUI funciona con Angular?** No directamente; Angular utiliza Angular Material.
8. **¿Qué es un componente?** Una pieza independiente de interfaz con estructura, comportamiento y propiedades.
9. **¿Qué significa reutilizable?** Que la misma pieza sirve varias veces cambiando datos o props.
10. **¿Qué es una prop?** Un valor que un componente recibe para configurar contenido o comportamiento.
11. **¿Qué es el estado?** Información que puede cambiar y provocar que React actualice la pantalla.
12. **¿Qué es `ThemeProvider`?** El componente que distribuye el tema MUI a sus descendientes.
13. **¿Cómo funciona el modo oscuro?** Cambiamos `palette.mode` en el tema según un estado de React.
14. **¿Qué ventajas tiene MUI?** Rapidez, consistencia, reutilización, personalización y responsive.
15. **¿Qué desventajas tiene?** Dependencia adicional, curva de aprendizaje, peso y posible apariencia genérica.
16. **¿La aplicación necesita backend?** No. La demostración funciona completamente en el navegador.
17. **¿Por qué no usa base de datos?** Los productos son datos mock locales y no necesitamos persistencia para demostrar MUI.
18. **¿MUI reemplaza CSS?** No. Simplifica estilos y ofrece un sistema, pero CSS sigue existiendo detrás y puede ser necesario.
19. **¿Se puede personalizar MUI?** Sí, con props, `sx`, temas, variantes y estilos globales.
20. **¿Qué hizo MUI y qué hizo React en el carrito?** MUI presentó botones, contador y panel; React administró productos, cantidades y apertura.

## 14. Guion completo de exposición (30 minutos)

| Sección | Tiempo | Contenido |
|---|---:|---|
| 1. Introducción | 2 min | Frontend, problema de repetir interfaces y objetivo de la exposición. |
| 2. Conceptos fundamentales | 3 min | JavaScript, React, Material Design, MUI; librería frente a framework. |
| 3. Qué es Material UI | 3 min | Definición, funcionamiento, relación con React y significado de MUI. |
| 4. Características | 4 min | Reutilización, responsive, temas, personalización, accesibilidad e iconos. |
| 5. Componentes | 3 min | Familias principales y ejemplos en TechStore UI; no enumerar todos lentamente. |
| 6. Ventajas y desventajas | 2 min | Velocidad y consistencia frente a peso, aprendizaje y personalización. |
| 7. Casos de uso | 1.5 min | Dashboards, tiendas, formularios y cuándo elegir otra solución. |
| 8. Demostración | 7 min | Recorrido práctico de la sección 8. |
| 9. Código | 2.5 min | Imports, Card/Button, estado de Dialog y tema. Elegir 2–3 fragmentos. |
| 10. Análisis personal | 1 min | Lo que MUI aceleró y lo que seguimos programando. |
| 11. Conclusión | 1 min | Recapitulación y mensaje final. |

### Apertura sugerida

“Hoy explicaremos Material UI mediante una aplicación real llamada TechStore UI. Primero diferenciaremos el lenguaje, la librería de interfaces y el sistema de diseño; después veremos los componentes y finalmente comprobaremos cómo trabajan juntos.”

### Transiciones útiles

- “Ya entendimos qué es MUI; ahora veamos qué capacidades ofrece.”
- “Estos conceptos se comprenden mejor al verlos en nuestra aplicación.”
- “La interfaz se ve completa, pero es importante separar lo que hizo MUI de lo que programamos nosotros.”

### Cierre sugerido

“TechStore UI demuestra que MUI acelera el frontend mediante componentes reutilizables, responsive y temáticos. No reemplaza React, JavaScript ni las decisiones del desarrollador; nos proporciona una base sólida para convertir esas decisiones en una interfaz consistente.”

# Lo que realmente debo aprender

1. El frontend es la parte visual e interactiva que se ejecuta en el navegador.
2. JavaScript es el lenguaje; React es una librería para construir interfaces.
3. Material Design es un sistema de diseño, no una librería de código.
4. MUI es una librería de componentes para React inspirada originalmente en Material Design.
5. Un componente es una pieza configurable y reutilizable de interfaz.
6. MUI se conecta con React mediante props, eventos y estado.
7. `ThemeProvider` distribuye un tema global creado con `createTheme`.
8. `sx` y los breakpoints permiten personalizar y adaptar componentes a distintas pantallas.
9. MUI ahorra trabajo visual y de interacción base, pero no programa la lógica de negocio.
10. TechStore UI demuestra la combinación: MUI presenta, React actualiza y JavaScript procesa los datos.

# Si solo tuviera 10 minutos para estudiar

## Definición esencial

MUI es una **librería de componentes para React**. Proporciona botones, tarjetas, diálogos, paneles, formularios, temas e iconos listos para combinar y personalizar.

## Diferencias que no debo confundir

- JavaScript: lenguaje.
- React: librería JavaScript para interfaces.
- Material Design: sistema de diseño.
- MUI: componentes React.
- Angular usa Angular Material, no MUI.

## Tres ideas clave

1. **Reutilización:** una tarjeta se programa una vez y recibe productos diferentes.
2. **Estado:** React controla búsqueda, filtro, carrito, diálogo y tema.
3. **Tema:** `createTheme` configura; `ThemeProvider` distribuye; `mode` cambia claro/oscuro.

## Recorrido rápido de la aplicación

`AppBar` contiene búsqueda, tema y carrito. `Grid` distribuye las `Card`. `TextField` y `Select` filtran. `Dialog` muestra detalles. `Snackbar` + `Alert` confirman una acción. `Badge` cuenta productos. `Drawer` presenta el carrito. Los breakpoints hacen responsive la interfaz.

## Respuesta final si preguntan “¿MUI hizo toda la aplicación?”

“No. MUI proporcionó componentes y estilos base. Nosotros definimos la estructura, los datos y la lógica con React y JavaScript: búsqueda, filtros, carrito, totales y cambio de tema.”
