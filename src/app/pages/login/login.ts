import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,

  imports: [
    ReactiveFormsModule
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'
})
export class Login {

  loginForm: FormGroup;

  loading = false;


  constructor(
    private fb: FormBuilder,

    private authService: AuthService,

    private router: Router
  ) {

    this.loginForm =
      this.fb.group({

        email: [
          '',
          [
            Validators.required,
            Validators.email
          ]
        ],

        password: [
          '',
          Validators.required
        ]

      });

  }


  // =====================================
  // LOGIN
  // =====================================

  login() {

    if (
      this.loginForm.invalid
    ) {

      this.loginForm
        .markAllAsTouched();

      return;

    }


    this.loading = true;


    this.authService
      .login(
        this.loginForm.value
      )
      .subscribe({

        next: (response: any) => {

          console.log(
            'Login successful:',
            response
          );


          this.authService
            .saveLogin(response);


          this.loading = false;


          this.router.navigate([
            '/dashboard'
          ]);

        },


        error: (error: any) => {

          console.error(
            'Login error:',
            error
          );


          this.loading = false;


          alert(
            error.error?.message ||
            'Invalid email or password'
          );

        }

      });

  }


  // =====================================
  // SIGNUP PAGE
  // =====================================

  goToSignup() {

    this.router.navigate([
      '/signup'
    ]);

  }

}