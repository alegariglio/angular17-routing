import { Component } from '@angular/core';

@Component({
  selector: 'app-quienes-somos',
  standalone: true,
  imports: [],
  templateUrl: './quienes-somos.component.html',
  styleUrl: './quienes-somos.component.css'
})
export class QuienesSomosComponent {
  listaProfesionales: { id: number, name: string, perfil: string, photo: string }[] = [
    { id:1, name: "Federico Gonzales", perfil:"Desarrollador Web",photo:"assets/team/1.jpg"},
    { id:2, name: "Diana López", perfil:"Desarrollador Web",photo:"assets/team/2.jpg"},
    { id:3, name: "Joaquín Aguirre", perfil:"Diseñador",photo:"assets/team/3.jpg"},
  ]
}
