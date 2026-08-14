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
  selector: 'app-signup',
  standalone: true,

  imports: [
    ReactiveFormsModule
  ],

  templateUrl: './signup.html',

  styleUrl: './signup.css'
})
export class Signup {

  signupForm: FormGroup;

  loading = false;


  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {

    this.signupForm = this.fb.group({

      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ],

      confirmPassword: [
        '',
        Validators.required
      ]

    });

  }


  // =====================================
  // SIGNUP
  // =====================================

  signup() {

    if (this.signupForm.invalid) {

      this.signupForm.markAllAsTouched();

      return;

    }


    const name =
      this.signupForm.value.name.trim();

    const email =
      this.signupForm.value.email.trim();

    const password =
      this.signupForm.value.password;

    const confirmPassword =
      this.signupForm.value.confirmPassword;


    // PASSWORD CHECK

    if (password !== confirmPassword) {

      alert('Passwords do not match');

      return;

    }


    this.loading = true;


    // =====================================
    // SEND TO BACKEND
    // =====================================

    this.authService
      .signup({
        name: name,
        email: email,
        password: password
      })
      .subscribe({

        next: (response: any) => {

          console.log(
            'Signup successful:',
            response
          );

          this.loading = false;

          alert(
            'Account created successfully! Please login.'
          );

          this.router.navigate([
            '/login'
          ]);

        },


        error: (error: any) => {

          console.error(
            'Signup error:',
            error
          );

          this.loading = false;

          alert(
            error.error?.message ||
            'Signup failed'
          );

        }

      });

  }


  // =====================================
  // GO TO LOGIN
  // =====================================

  goToLogin() {

    this.router.navigate([
      '/login'
    ]);

  }

}