import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-feriados',
   standalone: true,
  imports: [CommonModule],
  templateUrl: './feriados.html',
  styleUrl: './feriados.scss',
})
export class Feriados implements OnInit {
  feriados:any[] = [];

  constructor(private userService: UserService, private router: Router,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getFeriados();
  }

  getFeriados(): void {
    this.userService.getFeriados().subscribe({
        next: (feriados) => {
          console.log('Los datos devueltos del servicio son estos:',feriados);
            this.feriados = feriados;
                      console.log('Los datos asignados:',this.feriados);
this.cdr.detectChanges();
        },
        error: (err) => {
            console.error('Error al obtener usuarios:', err);
        }
    });
  }


}

