# Sistema de Gestión de Medicamentos - Frontend

Frontend desarrollado con Angular 20 para el sistema de gestión de medicamentos con arquitectura de microservicios.

## 🏗️ Arquitectura
- **Frontend**: Angular 20 + PrimeNG
- **Backend**: 2 Microservicios Spring Boot
- **Comunicación**: APIs REST

## ⚡ Inicio Rápido

### Prerequisitos
- Node.js 18+
- **Backend funcionando** (puertos 8081 y 8082)

### 🚀 Ejecutar la Aplicación

## 1. Instalar dependencias

```
npm install
```
## 2. Iniciar servidor de desarrollo

```
ng serve -o
```

## 3. abrir navegador en http://localhost:4200


### 🔗 Backend Requerido

Asegúrate de que los microservicios estén corriendo:

## Terminal 1 - Inventario Service
````
cd ../inventario-service
mvn spring-boot:run
````


## Terminal 2 - Ventas Service
````
cd ../ventas-service
mvn spring-boot:run
````
## 🌐 URLs del Sistema

| Componente | URL | Estado |
|------------|-----|---------|
| **Frontend** | http://localhost:4200 | ⚡ Este proyecto |
| **API Inventario** | http://localhost:8081 | 🔗 Backend requerido |
| **API Ventas** | http://localhost:8082 | 🔗 Backend requerido |

## 🎯 Funcionalidades

### ✅ Gestión de Medicamentos
- Listar medicamentos con filtros y paginación
- Crear, editar y eliminar medicamentos
- Control de stock en tiempo real
- Realizar ventas
- Comunicación directa con microservicio de inventario

### ✅ Interfaz de Usuario
- Diseño con PrimeNG
- Tablas interactivas 
- Formularios con validaciones
