# Puntadas de Diosa

Tienda responsive de muñecos navideños por encargo. El cliente elige cantidades, revisa el total estimado en COP y lleva su solicitud a WhatsApp para confirmar la elaboración, la entrega y el pago.

## Desarrollo local

La tienda usa Node.js 18.20.4 y npm 10.7.0. El backend usa Java 21, Maven y Spring Boot. Comprueba que `mvn -v` señale un JDK 21. En IntelliJ IDEA, abre `backend/pom.xml` como proyecto Maven, selecciona Java 21 para el importador y recarga el proyecto Maven. La configuración del backend está en `backend/src/main/resources/application.yml`.

En una terminal, desde la raíz del proyecto, inicia el backend con PostgreSQL en ejecución.

```bash
cd backend
mvn spring-boot:run
```

En otra terminal, desde la raíz, inicia la tienda.

```bash
cd frontend
nvm use
npm ci
npm start
```

Abre [la tienda local](http://localhost:4200). Angular redirige las llamadas de `/api/` a Spring Boot en el puerto 4320. Para preparar la tienda de producción, ejecuta `npm run build` y sirve `dist/puntadas-de-diosa/browser/` en el mismo origen que la API. El backend empaqueta el catálogo al compilar con `mvn package` desde `backend/`.

## Portada y categorías

La portada destaca una promoción y enlaza a las categorías de muñecos y accesorios. El surtido completo está en `/#/catalogo` y los combos en `/#/catalogo/promociones`. Edita las fichas y los precios en `src/app/catalog-data.json`, que usan tanto Angular como Spring Boot. Las etiquetas de categorías se editan en `src/app/catalog.ts`.

## Preparar el catálogo real

1. Guarda las fotos en `public/imagenes/` y actualiza los nombres, descripciones, rutas y precios en `src/app/catalog-data.json`. Conserva los identificadores de productos existentes para que los carritos guardados sigan funcionando. El precio se escribe como número entero en pesos colombianos.
2. El número configurado es `573148688564`. Para cambiarlo, usa la variable `PEDIDOS_WHATSAPP` del backend con el código de país y el número en una sola cadena de dígitos.
3. Sustituye también la imagen de portada `public/imagenes/navidad.webp` y cambia `sampleCatalog` a `false` cuando las fotos y los precios de la tienda estén listos. Vuelve a compilar Angular y el backend para publicar los cambios.

Cada ficha puede incluir medidas, materiales, opciones de personalización, cuidados y una foto de detalle cuando se disponga de esa información. Los tiempos y costos de entrega se acuerdan con el cliente al recibir el mensaje.

## Pedidos

El cliente ingresa el nombre completo, la dirección de entrega y una nota. El navegador conserva los productos del carrito en el dispositivo. Al pulsar **Continuar con la compra**, la API guarda el pedido y calcula el total según el catálogo. La tienda abre WhatsApp con el código, los datos de entrega y el detalle de los productos. El cliente envía el mensaje desde WhatsApp. El estado inicial del pedido es `PENDIENTE_CONFIRMACION`.

PostgreSQL guarda los pedidos en la base `puntadas_de_diosa`, con el usuario `puntadas`. La instancia local de este proyecto usa el puerto `5433` y se conecta con `jdbc:postgresql://127.0.0.1:5433/puntadas_de_diosa`. Su contraseña está en el archivo local `backend/data/postgres-local.properties`, que Spring carga al arrancar desde `backend/`.

Para volver a levantar la instancia local después de apagar el equipo, ejecuta desde `backend/`.

```bash
/usr/lib/postgresql/13/bin/pg_ctl -D data/postgresql \
  -o "-h 127.0.0.1 -p 5433 -k $PWD/data" -l data/postgresql.log -w start
```

Para usar otro servidor, configura `PEDIDOS_DB_URL`, `PEDIDOS_DB_USER` y `PEDIDOS_DB_PASSWORD` en el entorno del backend. La base y el usuario deben existir antes del arranque. Spring crea las tablas y la secuencia al iniciar. El esquema registra el pedido, su fecha, su estado, los datos de entrega y las líneas con su precio unitario. La administración futura puede usar esa información mediante una API con acceso autenticado.

## Imágenes

El icono y el logo vienen de los archivos de la marca. La herramienta integrada de generación de imágenes produjo las referencias en `public/imagenes/`. Las escenas solicitadas fueron una foto de tres muñecos de tela con lino, pino y luz natural para la portada, un tríptico fotográfico de Papá Noel, Rodolfo y un muñeco de nieve para las fichas, y fotos de una corona de tela y tres colgantes de fieltro para accesorios.
