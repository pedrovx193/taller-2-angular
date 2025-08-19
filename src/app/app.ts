import { Component } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { RegistroComponent } from './features/registro/registro';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RegistroComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 
  title='formulario de registro';
}
