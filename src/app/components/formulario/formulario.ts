import { Component } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    Navbar
  ],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {

  usuarios: any[] = [];

  formulario;

  constructor(private fb: FormBuilder){

    this.formulario = this.fb.group({

      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      rutina: ['', Validators.required],

      horario: ['', Validators.required]

    });
  }

  guardar(){

    if(this.formulario.valid){

      this.usuarios.push(this.formulario.value);

      localStorage.setItem(
        'usuarios',
        JSON.stringify(this.usuarios)
      );

      alert('Usuario inscrito');

      this.formulario.reset();
    }
  }
}