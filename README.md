# React

Cliente web de la plantilla. En local corre en el puerto `3000` y consume la API del gateway en `http://localhost:8080`.

## Requisitos

- Node.js 20
- Yarn
- Gateway local arriba

## Configuración

No pises `.env`. Ese archivo puede tener valores reales y no se versiona.

1. Copiá el ejemplo:

```bash
cp .env.example .env.local
```

2. Completá `.env.local`. Vite carga `.env.local` y no lo sube a git.

```
VITE_REACT_APP_BASE_URL_APIREST=http://localhost:8080
```

No versiones `.env`, `.env.local` ni secretos.

## Arranque

Primero levantá el gateway. Después:

```bash
yarn install
yarn dev
```

- App: `http://localhost:3000/entities`
- API: `http://localhost:8080/api/resource`
- Swagger: `http://localhost:8080/api/swagger`

## Chequeo mínimo

Con el gateway arriba, abrí `http://localhost:3000/entities`. El listado tiene que mostrar las entidades de la API, con `id` numérico.

Si el gateway está apagado, la UI muestra el error de carga.

## Tests

```bash
yarn test --run
yarn test:coverage
```

El coverage tiene que quedar por encima de 85%.
