import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements OnInit {
  users:any[] = [];

  constructor(private userService: UserService, private router: Router,private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers(): void {
    this.userService.getUsers().subscribe({
        next: (users) => {
          console.log('Los datos devueltos del servicio son estos:',users);
            this.users = users;
                      console.log('Los datos asignados:',this.users);
this.cdr.detectChanges();
        },
        error: (err) => {
            console.error('Error al obtener usuarios:', err);
        }
    });
  }

  editUser(id: number): void {
    this.router.navigate(['/edit', id]);
  }

  deleteUser(id: number): void {
    if (confirm(`¿Está seguro que desea eliminar al usuario con ID ${id}?`)) {
        this.userService.deleteUser(id).subscribe({
            next: () => {
                console.log(`Usuario ${id} eliminado con éxito.`);
                this.getUsers();
            },
            error: (err) => {
                console.error(`Error al eliminar usuario ${id}:`, err);
            }
        });
    }
  }
}
