# TesloShop

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.5.

Comienzo de aplicacion:

1. Se genero angular con el `ng new teslo-shop`

2. se realizo la instalacion de Tailwind para Angular `https://tailwindcss.com/docs/installation/framework-guides/angular`

3. Se realizo la instalcion de daisyUi para Angular `https://daisyui.com/docs/install/angular/`

4. Primero hice las rutas de store-front

5. Cargue las rutas de store-front como un componente hijo dentro de las rutas de app-routes

6. Creacion de la estructura del proyecto

7. Se agrego la fuente Montserrat de fonts.google `https://fonts.google.com/selection?query=Monserrat+`

8. Se creo la carpeta de assets/fonts/monserrat/Montserrat-Medium.ttf dentro de la carpeta public

9. Se implemento la fuente en el archvio style.css y se utiliza en la clase de los objetos de la siguiente forma `font-display`

10. Se creo una animacion en el archivo style.css y se llama de la siguiente forma `animate-wiggle`

11. Descargue el backend que se utilizara en esta api de este link `https://github.com/Klerith/nest-teslo-shop/tree/complete-backend-paginated`

12. Abri el proyecto descargado, ejecute en la terminal el comando `npm install`, copie el archivo env.template, pegue la copia y le cambie el nombre a env.

13. Despues de lo anterior ejecutar el comando `docker-compose up -d` para crear un contenedor en Docker, esto subira la base de datos que utilizaremos en el backend

14. Levantar el backend con el comando `npm run start:dev`

15. Abrir Postman y enviar una consultar http Get `localhost:3000/api/seed` para revisar que la base de datos este cargada

16. Para abrir el backend solo tendremos que entrar al siguiente link `localhost:3000/api/`
