import { Component } from '@angular/core';
import { ReactiveFormsModule,FormControl, FormGroup,Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro',
  standalone:true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {
    miFormulario = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(2)]),
    apellido: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

 enviar() {
    if (this.miFormulario.valid) {
      console.log('Datos enviados:', this.miFormulario.value);
      alert('Registro exitoso');
      this.miFormulario.reset();
    } else {
      this.miFormulario.markAllAsTouched();
    }
  }  
}
