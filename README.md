# ProyectoTaller

API REST en TypeScript que apoya a comunidades de Guatemala: reportes ciudadanos, voluntariado, donaciones, eventos y recursos por municipio.

## Tecnologías
- TypeScript
- Express
- MySQL (mysql2)
- pnpm

## Entidades (10)
Departamento, Municipio, Usuario, CategoriaReporte, Reporte, Comentario, Evento, Voluntario, Donacion, Recurso.

## Instalación

```bash
pnpm install
cp .env.example .env
# editar .env con tus credenciales de MySQL
```

## Base de datos
Ejecuta el script `database/schema.sql` en tu servidor MySQL, y luego `database/seed.sql` para cargar datos de prueba:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

`seed.sql` carga datos reales de ejemplo (departamentos y municipios de Guatemala, usuarios, reportes, comentarios, eventos, voluntarios, donaciones y recursos), ya listos para probar los endpoints en Postman sin necesidad de crear todo desde cero.

## Ejecución

```bash
pnpm run dev      # modo desarrollo
pnpm run build    # compilar
pnpm run start    # producción (tras build)
```

El servidor corre por defecto en `http://localhost:3000`, con rutas bajo `/api` (ej. `/api/reportes`).

## Postman
Importa `postman/ProyectoTaller.postman_collection.json` en Postman. Incluye el CRUD completo de las 10 entidades usando la variable `{{baseUrl}}` (por defecto `http://localhost:3000/api`).

## VS Code
El proyecto incluye configuración en `.vscode/` para depurar directamente con `pnpm run dev`.
