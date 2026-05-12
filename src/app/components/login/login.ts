import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  usuario = '';
  password = '';
  mensaje = '';

  constructor(private router: Router){}

  ingresar(){

    if(this.usuario === 'admin' && this.password === '1234'){

      this.router.navigate(['/home']);

    }else{

      this.mensaje = 'Usuario o contraseña incorrectos';

    }
  }
}