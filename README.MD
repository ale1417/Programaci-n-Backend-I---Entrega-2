# 🚀 Proyecto Final Backend III - Coderhouse

## 🧑‍💻 Autor

**Alejandro Pourcel**

---

## 📌 Descripción del Proyecto

Este proyecto corresponde a la **Entrega Final de Programación Backend III - Coderhouse**.

El trabajo fue desarrollado sobre un proyecto ecommerce realizado durante Backend I y Backend II, al cual se le incorporaron progresivamente mejoras de arquitectura, autenticación, autorización, recuperación de contraseña, mocking, documentación, testing funcional y dockerización.

En esta entrega final se implementaron los siguientes puntos principales:

- Documentación con Swagger del módulo `Users`.
- Router de adopciones `adoption.router.js`.
- Tests funcionales para todos los endpoints del router de adopciones.
- Dockerfile para generar una imagen del proyecto.
- Imagen subida a DockerHub.
- Instrucciones en README para ejecutar el proyecto con Docker.

---

## 🎯 Objetivos de la Entrega Final

La consigna solicita:

- Documentar con Swagger el módulo de `Users`.
- Desarrollar tests funcionales para todos los endpoints del router `adoption.router.js`.
- Crear un `Dockerfile` para generar una imagen del proyecto.
- Subir la imagen generada a DockerHub.
- Agregar al README el link de DockerHub.
- Documentar cómo construir y ejecutar el proyecto utilizando Docker.

---

## 🛠️ Tecnologías Utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- Mongoose Paginate
- Passport
- Passport JWT
- JSON Web Token
- Bcrypt
- Nodemailer
- Cookie Parser
- Dotenv
- Express Handlebars
- Socket.io
- @faker-js/faker
- Swagger JSDoc
- Swagger UI Express
- Mocha
- Chai
- Supertest
- Docker

---

## 📁 Estructura del Proyecto

```bash
src/
│
├── app.js
├── utils.js
│
├── config/
│   ├── mailer.config.js
│   ├── passport.config.js
│   └── swagger.config.js
│
├── dao/
│   ├── Cart.dao.js
│   ├── Product.dao.js
│   ├── Ticket.dao.js
│   └── User.dao.js
│
├── data/
│   ├── carts.json
│   └── products.json
│
├── dto/
│   └── UserCurrent.dto.js
│
├── managers/
│   ├── CartManager.js
│   └── ProductManager.js
│
├── middlewares/
│   └── authorization.middleware.js
│
├── mocks/
│   └── mocking.module.js
│
├── models/
│   ├── Adoption.model.js
│   ├── Cart.model.js
│   ├── Pet.model.js
│   ├── Product.model.js
│   ├── Ticket.model.js
│   └── User.model.js
│
├── repositories/
│   ├── Cart.repository.js
│   ├── Product.repository.js
│   ├── Ticket.repository.js
│   └── User.repository.js
│
├── routes/
│   ├── adoption.router.js
│   ├── carts.router.js
│   ├── mocks.router.js
│   ├── pets.router.js
│   ├── products.router.js
│   ├── sessions.router.js
│   ├── users.router.js
│   └── views.router.js
│
├── public/
│   ├── css/
│   └── js/
│
└── views/
    ├── layouts/
    ├── cartDetail.handlebars
    ├── home.handlebars
    ├── productDetail.handlebars
    ├── products.handlebars
    └── realTimeProducts.handlebars

test/
└── adoption.test.js

Dockerfile
.dockerignore
README.MD
package.json
package-lock.json
```

---

## 🧱 Arquitectura Aplicada

El proyecto mantiene una arquitectura organizada por capas:

- **Models:** esquemas de MongoDB.
- **DAO:** acceso directo a la base de datos.
- **Repositories:** capa intermedia entre la lógica de negocio y la persistencia.
- **Managers:** lógica principal de productos y carritos.
- **DTO:** control de datos expuestos al cliente.
- **Middlewares:** autorización por roles.
- **Mocks:** generación de datos simulados.
- **Routes:** definición de endpoints.
- **Config:** configuración de Passport, Nodemailer y Swagger.
- **Tests:** pruebas funcionales del router de adopciones.

---

## 📦 Patrón Repository

Se implementó el patrón Repository para desacoplar la lógica de negocio del acceso directo a MongoDB.

Repositories implementados:

- `ProductRepository`
- `CartRepository`
- `UserRepository`
- `TicketRepository`

DAOs implementados:

- `ProductDAO`
- `CartDAO`
- `UserDAO`
- `TicketDAO`

---

## 🔐 Autenticación y Sesiones

El proyecto utiliza autenticación mediante **JWT** y **Passport JWT**.

Al iniciar sesión, el servidor genera un token JWT y lo guarda en una cookie llamada:

```txt
jwtCookieToken
```

La estrategia `current` valida al usuario autenticado mediante Passport.

---

## 📄 DTO en Current

La ruta:

```http
GET /api/sessions/current
```

devuelve un DTO para evitar exponer información sensible.

Ejemplo de respuesta:

```json
{
  "status": "success",
  "payload": {
    "name": "Alejandro Pourcel",
    "email": "usuario@email.com",
    "age": 22,
    "role": "user",
    "cart": "cartId"
  }
}
```

No se expone la contraseña ni datos internos innecesarios.

---

## 🛡️ Autorización por Roles

Se implementó un middleware de autorización que limita el acceso según el rol del usuario.

### Rol admin

Puede:

- Crear productos.
- Actualizar productos.
- Eliminar productos.

### Rol user

Puede:

- Agregar productos a su carrito.
- Realizar compras.

---

## 🔑 Recuperación de Contraseña

El proyecto conserva el sistema de recuperación de contraseña con **Nodemailer**.

Flujo:

1. El usuario solicita recuperación de contraseña.
2. El servidor genera un token JWT temporal.
3. Se envía un correo con un enlace de recuperación.
4. El enlace expira luego de 1 hora.
5. El usuario puede establecer una nueva contraseña.
6. El sistema impide reutilizar la contraseña anterior.

Endpoints utilizados:

```http
POST /api/sessions/forgot-password
POST /api/sessions/reset-password/:token
```

---

## 🎟️ Sistema de Tickets

El proyecto conserva el modelo `Ticket` con los siguientes campos:

```js
code;
purchase_datetime;
amount;
purchaser;
```

El ticket se genera al finalizar una compra correctamente.

---

## 🛒 Lógica de Compra

Endpoint:

```http
POST /api/carts/:cid/purchase
```

Funcionamiento:

- Recorre los productos del carrito.
- Verifica stock disponible.
- Compra solo los productos con stock suficiente.
- Descuenta stock automáticamente.
- Genera un ticket con el monto total.
- Mantiene en el carrito los productos que no pudieron comprarse.

---

## 🧪 Sistema de Mocking

Se creó un módulo de mocking utilizando `@faker-js/faker`.

Archivo:

```bash
src/mocks/mocking.module.js
```

Este módulo permite generar:

- Usuarios mockeados.
- Mascotas mockeadas.

Los usuarios generados tienen:

- contraseña base `coder123`,
- contraseña encriptada con `bcrypt`,
- role variable entre `user` y `admin`,
- campo `pets` como array vacío.

---

## 👤 Modelo User

El modelo `User` contiene:

```js
first_name;
last_name;
email;
age;
password;
cart;
role;
pets;
```

El campo `pets` se agregó para cumplir con el módulo de mocking y adopciones.

---

## 🐾 Modelo Pet

El modelo `Pet` contiene:

```js
name;
specie;
birthDate;
adopted;
owner;
```

---

## 🐶 Modelo Adoption

Para la entrega final se agregó el modelo `Adoption`.

Archivo:

```bash
src/models/Adoption.model.js
```

Campos principales:

```js
owner;
pet;
createdAt;
updatedAt;
```

El modelo utiliza timestamps para registrar fecha de creación y actualización.

---

## 🔀 Router de Adopciones

Se creó el router:

```bash
src/routes/adoption.router.js
```

Y se montó bajo la ruta base:

```http
/api/adoptions
```

---

## 📌 Endpoints de Adopciones

### Obtener todas las adopciones

```http
GET /api/adoptions
```

Devuelve todas las adopciones guardadas en MongoDB, incluyendo información del usuario y la mascota mediante `populate`.

---

### Obtener una adopción por ID

```http
GET /api/adoptions/:aid
```

Devuelve una adopción específica por su ID.

Casos contemplados:

- ID inválido.
- Adopción no encontrada.
- Adopción encontrada correctamente.

---

### Crear una adopción

```http
POST /api/adoptions/:uid/:pid
```

Permite adoptar una mascota asignándola a un usuario.

Validaciones realizadas:

- Verifica que el ID del usuario sea válido.
- Verifica que el ID de la mascota sea válido.
- Verifica que el usuario exista.
- Verifica que la mascota exista.
- Verifica que la mascota no haya sido adoptada previamente.
- Crea la adopción.
- Marca la mascota como adoptada.
- Asigna el usuario como dueño de la mascota.
- Agrega la mascota al array `pets` del usuario.

Ejemplo de respuesta:

```json
{
  "status": "success",
  "message": "Mascota adoptada correctamente",
  "payload": {
    "owner": "id_del_usuario",
    "pet": "id_de_la_mascota"
  }
}
```

---

## 📚 Documentación con Swagger

Se agregó Swagger para documentar el módulo `Users`.

Archivo de configuración:

```bash
src/config/swagger.config.js
```

La documentación se encuentra disponible en:

```http
GET /api/docs
```

URL local:

```txt
http://localhost:8080/api/docs
```

Dentro de Swagger se encuentra documentado:

```http
GET /api/users
```

---

## 👥 Users

### Endpoint

```http
GET /api/users
```

Devuelve los usuarios almacenados en MongoDB.

---

## 🐾 Pets

### Endpoint

```http
GET /api/pets
```

Devuelve las mascotas almacenadas en MongoDB.

---

## 📦 Products

### Endpoints

```http
GET    /api/products
GET    /api/products/:pid
POST   /api/products
PUT    /api/products/:pid
DELETE /api/products/:pid
```

El sistema permite consultar productos con paginación, filtros y ordenamiento.

Query params disponibles:

```txt
limit
page
sort=asc | desc
query
```

Ejemplo:

```http
GET /api/products?limit=10&page=1&sort=asc&query=cerveza
```

---

## 🛒 Carts

### Endpoints

```http
POST   /api/carts
GET    /api/carts/:cid
POST   /api/carts/:cid/product/:pid
PUT    /api/carts/:cid
PUT    /api/carts/:cid/products/:pid
DELETE /api/carts/:cid/products/:pid
DELETE /api/carts/:cid
POST   /api/carts/:cid/purchase
```

El carrito utiliza `populate` para mostrar la información completa de los productos asociados.

---

## 🔐 Sessions

### Endpoints

```http
POST /api/sessions/register
POST /api/sessions/login
GET  /api/sessions/current
POST /api/sessions/forgot-password
POST /api/sessions/reset-password/:token
```

---

## 🧪 Mocks

### Endpoints

```http
GET  /api/mocks/mockingusers
GET  /api/mocks/mockingpets
POST /api/mocks/generateData
```

---

## 🖥️ Vistas

El proyecto conserva vistas con Handlebars:

```http
GET /
GET /realtimeproducts
GET /products
GET /products/:pid
GET /carts/:cid
```

Incluye:

- listado de productos,
- vista en tiempo real,
- detalle de producto,
- detalle de carrito,
- botón para agregar producto al carrito.

---

## ⚡ WebSockets

Se utiliza Socket.io para actualizar productos en tiempo real.

Funcionalidades:

- Crear productos desde la vista realtime.
- Eliminar productos desde la vista realtime.
- Actualizar automáticamente el listado en pantalla.

---

## ⚙️ Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto con la siguiente estructura:

```env
MONGO_URL=tu_uri_de_mongodb_atlas
JWT_SECRET=tu_clave_secreta_jwt
GMAIL_USER=tu_correo_gmail
GMAIL_PASS=tu_contraseña_de_aplicacion_gmail
FRONT_URL=http://localhost:8080
```

---

## 🚀 Instalación y Ejecución Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/ale1417/ProyectoFinal-backend3-POURCEL-ALEJANDRO.git
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear el archivo `.env` con las variables indicadas anteriormente.

### 4. Ejecutar el servidor en modo desarrollo

```bash
npm run dev
```

Servidor disponible en:

```txt
http://localhost:8080
```

---

## 🧪 Tests Funcionales

Se desarrollaron tests funcionales para todos los endpoints del router `adoption.router.js`.

Archivo:

```bash
test/adoption.test.js
```

Endpoints testeados:

```http
GET  /api/adoptions
GET  /api/adoptions/:aid
POST /api/adoptions/:uid/:pid
```

Casos testeados:

- Obtener todas las adopciones.
- Crear una adopción correctamente.
- Obtener una adopción por ID.
- Error por ID de adopción inválido.
- Error cuando la adopción no existe.
- Error por IDs de usuario o mascota inválidos.
- Error cuando el usuario no existe.
- Error cuando la mascota no existe.
- Error cuando la mascota ya fue adoptada.

### Ejecutar tests

Para ejecutar los tests, primero levantar el servidor en una terminal:

```bash
npm run dev
```

Luego, en otra terminal:

```bash
npm test
```

Resultado esperado:

```txt
9 passing
```

---

## 🐳 Docker

El proyecto fue dockerizado y la imagen se encuentra disponible públicamente en DockerHub.

### Imagen en DockerHub

```txt
https://hub.docker.com/r/ale1403/backend-final
```

### Descargar la imagen

```bash
docker pull ale1403/backend-final:1.0
```

### Ejecutar la imagen desde DockerHub

Para ejecutar la imagen descargada, se necesita tener un archivo `.env` en la carpeta desde donde se ejecuta el comando.

```bash
docker run --name backend-final-container --env-file .env -p 8080:8080 ale1403/backend-final:1.0
```

El servidor quedará disponible en:

```txt
http://localhost:8080
```

La documentación Swagger puede consultarse en:

```txt
http://localhost:8080/api/docs
```

---

## 🏗️ Construir Imagen Docker Localmente

Para construir la imagen local:

```bash
docker build -t backend-final .
```

Para ejecutar la imagen local:

```bash
docker run --name backend-final-container --env-file .env -p 8080:8080 backend-final
```

Si el contenedor ya existe y se desea eliminar:

```bash
docker rm -f backend-final-container
```

---

## 📦 Dockerfile

El proyecto incluye un `Dockerfile` con la siguiente configuración:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

EXPOSE 8080

CMD ["npm", "start"]
```

---

## 🚫 .dockerignore

El proyecto incluye un archivo `.dockerignore` para evitar copiar archivos innecesarios o sensibles dentro de la imagen.

Contenido recomendado:

```txt
node_modules
npm-debug.log
.env
.git
.gitignore
README.MD
test
coverage
.DS_Store
```

---

## ✅ Funcionalidades Implementadas

### Backend II

- CRUD de productos.
- CRUD de carritos.
- MongoDB Atlas.
- Mongoose.
- Paginación de productos.
- Filtros y ordenamiento.
- Autenticación con JWT.
- Passport JWT.
- DTO para `/current`.
- Bcrypt para contraseñas.
- Roles `admin` y `user`.
- Middleware de autorización.
- DAO.
- Repository Pattern.
- Recuperación de contraseña por email.
- Token de recuperación con expiración de 1 hora.
- Validación para no reutilizar la contraseña anterior.
- Modelo Ticket.
- Endpoint de compra.
- Verificación de stock.
- Descuento automático de stock.
- Compra parcial.
- WebSockets.
- Vistas con Handlebars.

### Backend III - Entrega N°1

- Router `mocks.router.js`.
- Ruta base `/api/mocks`.
- Endpoint `/mockingpets`.
- Endpoint `/mockingusers`.
- Módulo de mocking.
- Generación de usuarios mockeados.
- Generación de mascotas mockeadas.
- Contraseña `coder123` encriptada.
- Roles aleatorios entre `user` y `admin`.
- Campo `pets` como array vacío.
- Endpoint `/generateData`.
- Inserción masiva de usuarios en MongoDB.
- Inserción masiva de mascotas en MongoDB.
- Servicio `GET /api/users`.
- Servicio `GET /api/pets`.

### Backend III - Entrega Final

- Documentación Swagger del módulo `Users`.
- Ruta `/api/docs` para acceder a Swagger UI.
- Modelo `Adoption`.
- Router `adoption.router.js`.
- Endpoint `GET /api/adoptions`.
- Endpoint `GET /api/adoptions/:aid`.
- Endpoint `POST /api/adoptions/:uid/:pid`.
- Tests funcionales de adopciones.
- Casos de éxito y error testeados.
- Dockerfile.
- Archivo `.dockerignore`.
- Imagen Docker construida localmente.
- Imagen subida a DockerHub.
- Instrucciones Docker documentadas en README.

---

## 🧪 Pruebas Realizadas

Se probaron correctamente:

```http
GET  /api/mocks/mockingusers
GET  /api/mocks/mockingpets
POST /api/mocks/generateData
GET  /api/users
GET  /api/pets
GET  /api/docs
GET  /api/adoptions
GET  /api/adoptions/:aid
POST /api/adoptions/:uid/:pid
```

También se ejecutaron los tests funcionales:

```bash
npm test
```

Resultado obtenido:

```txt
9 passing
```

Además, se probó la imagen Docker localmente con:

```bash
docker build -t backend-final .
docker run --name backend-final-container --env-file .env -p 8080:8080 backend-final
```

Y se verificó que el servidor levante correctamente desde Docker:

```txt
Mongo conectado
Server listening on http://localhost:8080
```

---

## 🎯 Conclusión

Este proyecto integra los conceptos trabajados durante Backend II y Backend III, incorporando arquitectura por capas, autenticación con JWT, autorización por roles, recuperación de contraseña, mocking, documentación con Swagger, tests funcionales y dockerización.

La entrega final incluye un flujo completo de adopciones, pruebas funcionales para sus endpoints, documentación del módulo Users y una imagen Docker disponible públicamente en DockerHub.

---

## 🙌 Autor

**Alejandro Pourcel**

Programación Backend III
Coderhouse
