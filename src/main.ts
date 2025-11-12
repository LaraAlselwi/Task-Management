


  import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // Change 'App' to 'AppComponent'
// You might also need the app configuration here if using modern routing setup
import { appConfig } from './app/app.config'; 

bootstrapApplication(AppComponent, appConfig) // Use AppComponent here
  .catch(err => console.error(err));