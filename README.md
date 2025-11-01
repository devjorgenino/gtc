# GTC Partner - Gestión de Transporte de Carga

![Logo GTC](src/assets/logo.svg)

## 📋 Descripción

**GTC Partner** es una aplicación móvil desarrollada con **Ionic/Angular** diseñada para la gestión integral de transporte de carga. La plataforma facilita la conexión entre transportistas y clientes, permitiendo la administración eficiente de flotas, cargas, servicios y ofertas de transporte.

## 🎯 Propósito Funcional

La aplicación tiene como objetivo principal digitalizar y optimizar el proceso de gestión de transporte de carga mediante:

### Funcionalidades Principales

#### 🚚 Gestión de Flota
- Administración completa de vehículos de transporte
- Visualización del estado y disponibilidad de cada unidad
- Control de la flota en tiempo real

![Gestión de Flota](src/assets/img/flota.png)

#### 📦 Gestión de Carga
- Registro y seguimiento de cargas
- Asignación de cargas a vehículos disponibles
- Historial de transportes realizados

![Gestión de Carga](src/assets/img/carga.png)

#### 🛠️ Servicios de Transporte
- Catálogo de servicios disponibles
- Configuración de tipos de servicio
- Gestión de tarifas y condiciones

![Servicios](src/assets/img/services.png)

#### 💼 Sistema de Ofertas
- Publicación de ofertas de transporte
- Gestión de solicitudes de servicio
- Seguimiento de cotizaciones

#### 📊 Dashboard y Estadísticas
- Panel de control con métricas clave
- Visualización de ingresos y operaciones
- Reportes de rendimiento

#### 👥 Gestión de Usuarios
- Sistema de autenticación seguro
- Perfiles de transportistas y clientes
- Control de accesos y permisos

## 🖼️ Capturas de Pantalla

### Interfaz Principal
![Dashboard](src/assets/img/gtc-logo.png)

### Gestión de Vehículos
![Camión](src/assets/img/camion.png)

### Vista de Servicios
![Servicios](src/assets/img/services.png)

## 🚀 Tecnologías Utilizadas

- **Framework**: Ionic 8.x
- **Frontend**: Angular
- **Lenguaje**: TypeScript
- **Estilos**: SCSS
- **Testing**: Jasmine, Karma
- **E2E Testing**: Protractor

## 📱 Características Técnicas

- ✅ Aplicación híbrida (iOS/Android)
- ✅ Diseño responsive y adaptativo
- ✅ Navegación intuitiva con menú lateral
- ✅ Integración con APIs REST
- ✅ Gestión de estado local
- ✅ Manejo de imágenes y assets optimizados

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── auth/              # Módulo de autenticación
│   ├── backoffice/        # Panel administrativo
│   ├── pages/
│   │   ├── dashboard/     # Panel principal
│   │   └── ...            # Otras páginas
│   ├── services/          # Servicios de la aplicación
│   └── components/        # Componentes reutilizables
├── assets/
│   ├── data/              # Datos JSON (menú, home)
│   ├── img/               # Imágenes y screenshots
│   └── logos/             # Logos de la aplicación
└── ...
```

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/devjorgenino/gtc.git

# Instalar dependencias
cd gtc
npm install

# Ejecutar en desarrollo
ionic serve
```

## 🔧 Scripts Disponibles

```bash
npm start          # Inicia el servidor de desarrollo
npm test           # Ejecuta las pruebas unitarias
npm run e2e        # Ejecuta las pruebas end-to-end
npm run build      # Compila la aplicación para producción
npm run lint       # Ejecuta el linter de código
```

## 🎨 Recursos Visuales

La aplicación incluye una completa colección de recursos gráficos:

- **Logos**: Versiones en color y blanco
- **Iconos**: Representaciones de camiones, cargas, servicios
- **Screenshots**: Capturas de las principales funcionalidades
- **Assets**: Imágenes optimizadas para la interfaz

Todos los recursos visuales están disponibles en el directorio `src/assets/`.

## 📄 Licencia

Este proyecto es privado y pertenece a los desarrolladores de GTC Partner.

## 👨‍💻 Desarrollador

**devjorgenino** - [GitHub Profile](https://github.com/devjorgenino)

---

**GTC Partner** - Transformando la gestión del transporte de carga 🚛
