# Lash Studio

Sitio público y MVP administrativo frontend para un pequeño estudio de pestañas.

## Funciones

- Portada pública con catálogo de servicios y precios.
- Portafolio visual con imágenes demostrativas reemplazables.
- Solicitud de cita mediante un mensaje preparado para WhatsApp.
- Acceso separado al panel administrativo.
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
