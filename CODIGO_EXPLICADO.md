# Cómo leer el código de TechStore UI

No estudies `dist/assets/index-....js`: Vite genera y comprime ese archivo para producción. El código que una persona debe leer y editar está en `src`.

## Conceptos mínimos de React

- **Componente:** función que devuelve JSX. Ejemplo: `ProductCard`.
- **JSX:** sintaxis parecida a HTML que permite insertar JavaScript con `{}`.
- **Prop:** dato o función que un componente padre entrega a un hijo.
- **Estado:** dato que puede cambiar. `useState` hace que React actualice la pantalla cuando cambia.
- **Evento:** acción del usuario, por ejemplo `onClick` o `onChange`.
- **Renderizado:** proceso mediante el cual React convierte los componentes en interfaz visible.

## Orden recomendado de lectura

1. `src/main.jsx`: inicia React y carga `App`.
2. `src/data/products.js`: contiene los datos locales.
3. `src/App.jsx`: administra todos los estados y conecta la aplicación.
4. `src/components/ProductCard.jsx`: ejemplo sencillo de props y eventos.
5. `src/components/Header.jsx`: búsqueda, Badge y tema.
6. `src/components/ProductDialog.jsx`: renderizado condicional y modal.
7. `src/components/CartDrawer.jsx`: listas, `map`, `reduce` y ternario.
8. `src/components/ProductImage.jsx`: imagen local y props con valores por defecto.

## Flujo de los datos

```text
products.js
    ↓
App.jsx guarda estados y filtra datos
    ├── Header recibe búsqueda, contador y funciones
    ├── ProductCard recibe un producto y funciones
    ├── ProductDialog recibe el producto seleccionado
    └── CartDrawer recibe el arreglo del carrito
```

Los componentes hijos no modifican directamente el estado de `App`. Ejecutan una función recibida por props; `App` realiza el cambio y React vuelve a renderizar.

## Estados principales de App

| Estado | Valor inicial | Función |
|---|---|---|
| `mode` | `'light'` | Tema claro u oscuro. |
| `search` | `''` | Texto del buscador. |
| `category` | `'Todas'` | Categoría seleccionada. |
| `selectedProduct` | `null` | Producto del Dialog; `null` lo oculta. |
| `cartOpen` | `false` | Apertura del Drawer. |
| `cart` | `[]` | Productos y cantidades agregados. |
| `notificationOpen` | `false` | Visibilidad del Snackbar. |

## JavaScript que conviene reconocer

- `map`: transforma o dibuja cada elemento de un arreglo.
- `filter`: conserva elementos que cumplen una condición.
- `find`: busca el primer elemento coincidente.
- `reduce`: combina un arreglo en un valor, como cantidad o total.
- `...`: copia elementos o propiedades sin modificar el original.
- `condición ? A : B`: operador ternario; escoge uno de dos resultados.
- `() => ...`: función flecha, habitual en eventos y recorridos.

## Props frecuentes de MUI

- `sx`: estilos y valores responsive.
- `variant`: versión visual o tipográfica.
- `color`: color semántico del tema.
- `open`: controla Dialog, Drawer o Snackbar.
- `onClose`: función que se ejecuta al cerrar.
- `fullWidth`: utiliza el ancho disponible.
- `size`: tamaño del componente o columnas del Grid.

## Regla práctica para estudiar

Lee cada componente en este orden: **imports → props → cálculos → JSX → eventos**. Cuando veas un evento, busca la función que ejecuta; cuando veas una prop, busca dónde el componente padre la envía.
