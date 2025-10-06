# InModa - Sistema de Inventario de Moda

## Requisitos
- Node.js
- npm
- SQLite

## Instalación
1. Clonar repositorio
2. Ejecutar `npm install` para instalar dependencias
3. Crear base de datos ejecutando `node backend/models/db.js`
4. Iniciar servidor: `node backend/app.js`
5. Abrir frontend: `index.html` en navegador

## Funcionalidades
- Registro y login de usuarios con contraseña encriptada
- Gestión de productos y categorías
- Control de inventario
- Visualización de datos en dashboard

## Pruebas
- Ejecutar `npm install --save-dev jest supertest`
- Ejecutar pruebas: `npx jest`
