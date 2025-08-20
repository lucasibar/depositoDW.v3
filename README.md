# Sistema DW - Gestión de Depósito

Una aplicación Next.js ultra liviana para la gestión de depósito con una arquitectura escalable usando Redux Toolkit.

## Características

- ⚡ **Ultra liviana**: Optimizada para rendimiento máximo
- 🏗️ **Arquitectura escalable**: Fácil de extender para otros sectores
- 🎨 **UI moderna**: Diseño limpio y responsive con Tailwind CSS
- 🔄 **Estado global**: Gestión de estado con Redux Toolkit
- 📱 **Responsive**: Funciona perfectamente en móviles y desktop

## Botones del Depósito

1. **Carga remitos** - Gestión de remitos entrantes
2. **Buscar material** - Búsqueda de inventario
3. **Stock** - Control de stock
4. **Cuarentena** - Gestión de productos en cuarentena
5. **Carga rápida** - Carga rápida de productos
6. **Remito salida** - Gestión de remitos salientes

## Tecnologías

- **Next.js 14** - Framework de React
- **TypeScript** - Tipado estático
- **Redux Toolkit** - Gestión de estado
- **Tailwind CSS** - Estilos
- **Lucide React** - Iconos vectoriales

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Construcción

```bash
npm run build
```

## Producción

```bash
npm start
```

## Arquitectura

El proyecto está estructurado de manera modular y escalable:

```
src/
├── app/                 # App Router de Next.js
├── components/          # Componentes reutilizables
├── store/              # Redux Toolkit
│   ├── slices/         # Slices de Redux
│   ├── hooks.ts        # Hooks tipados
│   ├── store.ts        # Configuración del store
│   └── Providers.tsx   # Provider de Redux
```

## Extensibilidad

Para agregar nuevos sectores, simplemente añade un nuevo sector al estado inicial en `sectorSlice.ts`:

```typescript
{
  id: 'nuevo-sector',
  name: 'Nuevo Sector',
  buttons: [
    {
      id: 'nuevo-boton',
      title: 'Nuevo Botón',
      icon: 'IconName',
      action: 'nueva-accion'
    }
  ]
}
```
