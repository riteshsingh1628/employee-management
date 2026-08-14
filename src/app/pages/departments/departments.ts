import { Component } from '@angular/core';
import { Router } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { FormsModule } from '@angular/forms';

import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './departments.html',
  styleUrl: './departments.css'
})
export class Departments {

  departmentForm: FormGroup;

  departments: any[] = [];

  showForm = false;

  editingId: string | null = null;

  searchText = '';

  loading = false;


  constructor(
    private fb: FormBuilder,
    private router: Router,
    private departmentService: DepartmentService
  ) {

    this.departmentForm = this.fb.group({

      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2)
        ]
      ],

      description: [
        '',
        Validators.required
      ]

    });

    this.loadDepartments();
  }


  // =====================================
  // LOAD DEPARTMENTS FROM MONGODB
  // =====================================

  loadDepartments() {

    this.loading = true;

    this.departmentService
      .getDepartments()
      .subscribe({

        next: (data: any[]) => {

          console.log(
            'Departments from MongoDB:',
            data
          );

          this.departments = data;

          this.loading = false;
        },

        error: (error: any) => {

          console.error(
            'GET departments error:',
            error
          );

          this.departments = [];

          this.loading = false;

          alert(
            error.error?.message ||
            'Unable to load departments'
          );
        }

      });
  }


  // =====================================
  // FILTER
  // =====================================

  get filteredDepartments() {

    const search =
      this.searchText
        .toLowerCase()
        .trim();

    return this.departments.filter(
      (department: any) => {

        const name =
          (department.name || '')
            .toLowerCase();

        const description =
          (department.description || '')
            .toLowerCase();

        return (
          name.includes(search) ||
          description.includes(search)
        );

      }
    );
  }


  // =====================================
  // OPEN ADD FORM
  // =====================================

  openForm() {

    this.editingId = null;

    this.departmentForm.reset();

    this.showForm = true;
  }


  // =====================================
  // EDIT DEPARTMENT
  // =====================================

  editDepartment(
    department: any
  ) {

    this.editingId =
      department._id;

    this.departmentForm.patchValue({

      name:
        department.name,

      description:
        department.description

    });

    this.showForm = true;
  }


  // =====================================
  // CANCEL
  // =====================================

  cancelForm() {

    this.showForm = false;

    this.editingId = null;

    this.departmentForm.reset();
  }


  // =====================================
  // ADD / UPDATE
  // =====================================

  saveDepartment() {

    if (
      this.departmentForm.invalid
    ) {

      this.departmentForm
        .markAllAsTouched();

      return;
    }


    const departmentData = {

      name:
        this.departmentForm.value.name
          .trim(),

      description:
        this.departmentForm.value.description
          .trim()

    };


    // =====================================
    // UPDATE
    // =====================================

    if (
      this.editingId !== null
    ) {

      this.loading = true;

      this.departmentService
        .updateDepartment(
          this.editingId,
          departmentData
        )
        .subscribe({

          next: (response: any) => {

            console.log(
              'Department updated:',
              response
            );

            const index =
              this.departments.findIndex(
                (department: any) =>
                  department._id ===
                  this.editingId
              );

            if (index !== -1) {

              this.departments[index] =
                response.department;
            }

            this.loading = false;

            alert(
              'Department updated successfully!'
            );

            this.cancelForm();
          },

          error: (error: any) => {

            console.error(
              'UPDATE department error:',
              error
            );

            this.loading = false;

            alert(
              error.error?.message ||
              'Department update failed'
            );
          }

        });

      return;
    }


    // =====================================
    // ADD
    // =====================================

    this.loading = true;

    this.departmentService
      .addDepartment(
        departmentData
      )
      .subscribe({

        next: (response: any) => {

          console.log(
            'Department added:',
            response
          );

          this.departments.unshift(
            response.department
          );

          this.loading = false;

          alert(
            'Department added successfully!'
          );

          this.cancelForm();
        },

        error: (error: any) => {

          console.error(
            'ADD department error:',
            error
          );

          this.loading = false;

          alert(
            error.error?.message ||
            'Department add failed'
          );
        }

      });
  }


  // =====================================
  // DELETE
  // =====================================

  deleteDepartment(
    id: string
  ) {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this department?'
      );

    if (!confirmDelete) {
      return;
    }


    this.loading = true;

    this.departmentService
      .deleteDepartment(id)
      .subscribe({

        next: (response: any) => {

          console.log(
            'Department deleted:',
            response
          );

          this.departments =
            this.departments.filter(
              (department: any) =>
                department._id !== id
            );

          this.loading = false;

          alert(
            'Department deleted successfully!'
          );
        },

        error: (error: any) => {

          console.error(
            'DELETE department error:',
            error
          );

          this.loading = false;

          alert(
            error.error?.message ||
            'Department delete failed'
          );
        }

      });
  }


  // =====================================
  // CLEAR SEARCH
  // =====================================

  clearSearch() {

    this.searchText = '';
  }


  // =====================================
  // BACK TO DASHBOARD
  // =====================================

  goBack() {

    this.router.navigate([
      '/dashboard'
    ]);
  }

}