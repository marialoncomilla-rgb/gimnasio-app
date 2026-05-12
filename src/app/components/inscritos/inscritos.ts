import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-inscritos',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './inscritos.html',
  styleUrl: './inscritos.css'
})
export class Inscritos implements OnInit {

  usuarios: any[] = [];

  ngOnInit(): void {

    this.usuarios = JSON.parse(
      localStorage.getItem('usuarios') || '[]'
    );
  }
}