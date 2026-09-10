# Lash Studio Manager

MVP administrativo frontend para gestionar clientas, servicios, citas y ventas de un pequeño estudio de pestañas.

## Funciones

- CRUD de clientas, citas, servicios y ventas.
- Flujo de confirmación y finalización de citas.
- Venta automática al finalizar una cita.
- Dashboard con estadísticas calculadas con la fecha actual.
- Persistencia local mediante `localStorage`.
- Tema claro/oscuro y navegación responsive.

## Ejecutar

```bash
npm install
npm run dev
```

## Verificar

```bash
npm run lint
npm run build
```

Los datos se guardan únicamente en el navegador actual. Esta fase no utiliza backend, autenticación ni base de datos remota.
