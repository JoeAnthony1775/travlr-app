import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  credentials = {
    email: '',
    password: ''
  };

  constructor(
    private authService: Authentication,
    private router: Router
  ) {}

  public onLoginSubmit(): void {

    const user = new User();
    user.email = this.credentials.email;
    user.name = '';

    this.authService.login(
      user,
      this.credentials.password
    );

    setTimeout(() => {
      this.router.navigate(['']);
    }, 1000);
  }
}