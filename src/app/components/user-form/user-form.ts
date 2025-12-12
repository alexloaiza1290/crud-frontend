import { Component, OnInit,ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm implements OnInit {
  user: User = { id: 0, username: '', email: '' };
  isEditMode: boolean = false;

  constructor(
    private userService: UserService,
    public router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

 ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditMode = true;
      const userId = Number(idParam);

      this.userService.getUserById(userId).subscribe({
        next: (userFromApi) => {
            this.user = userFromApi;
            this.cdr.detectChanges();
        },
        error: (err) => {
            console.error('ERROR AL CARGAR EL USUARIO:', err);
        }
      });
    }
  }

  saveUser(): void {
    if (this.isEditMode) {
      this.userService.updateUser(this.user.id, this.user).subscribe(() => {
        this.router.navigate(['/']);
      });
    } else {
      this.userService.createUser(this.user).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}

