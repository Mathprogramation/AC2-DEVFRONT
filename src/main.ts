import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes'; // 🔹 importe suas rotas

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    provideRouter(routes), // 🔹 injeta as rotas aqui
    ...(appConfig.providers || [])
  ]
}).catch(err => console.error(err));

