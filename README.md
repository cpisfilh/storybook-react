# Storybook React

Proyecto base de componentes reutilizables construido con **React**, **TypeScript**, **Vite** y **Storybook**. Incluye una aplicación de ejemplo y documentación interactiva para los componentes del proyecto.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Instalación

Clona el repositorio, entra en la carpeta del proyecto e instala las dependencias:

```bash
npm install
```

## Desarrollo

### Aplicación React

Inicia el servidor de desarrollo de Vite:

```bash
npm run dev
```

La aplicación estará disponible en la URL que muestre Vite, normalmente `http://localhost:5173`.

### Storybook

Inicia Storybook para explorar los componentes, sus variantes y sus controles:

```bash
npm run storybook
```

Storybook estará disponible normalmente en `http://localhost:6006`.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Vite en modo desarrollo con HMR. |
| `npm run build` | Comprueba los tipos de TypeScript y genera el build de producción. |
| `npm run preview` | Sirve localmente el build de producción. |
| `npm run lint` | Ejecuta ESLint sobre el proyecto. |
| `npm run storybook` | Inicia Storybook en el puerto `6006`. |
| `npm run build-storybook` | Genera el build estático de Storybook. |

## Componentes

### `Button`

Botón reutilizable que admite tres variantes visuales:

- `primary`
- `secondary`
- `tertiary`

Ejemplo:

```tsx
import Button from './components/Button'

<Button type="primary">Guardar</Button>
```

Sus stories están en `src/components/Button/Button.stories.tsx`.

### `Title`

Título semántico que permite seleccionar el nivel de encabezado entre `h1` y `h6`:

```tsx
import Title from './components/Title/Title'

<Title type="h2" text="Mi sección" />
```

Sus stories están en `src/components/Title/Title.stories.tsx` y tienen autodocumentación habilitada.

## Estructura principal

```text
.storybook/       Configuración global de Storybook
public/           Recursos públicos
src/
├── assets/       Imágenes y recursos de la aplicación
├── components/   Componentes reutilizables y sus stories
├── App.tsx       Aplicación de ejemplo
├── App.css       Estilos de la aplicación
└── main.tsx      Punto de entrada de React
```

## Calidad y build

Antes de abrir un pull request, ejecuta las comprobaciones principales:

```bash
npm run lint
npm run build
npm run build-storybook
```

El proyecto usa TypeScript para el tipado, ESLint para el análisis estático y Storybook con los addons de accesibilidad, documentación y Vitest.

## Tecnologías

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Storybook](https://storybook.js.org/)
- [ESLint](https://eslint.org/)
- [Vitest](https://vitest.dev/)
