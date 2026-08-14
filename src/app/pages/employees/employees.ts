import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { FormsModule } from '@angular/forms';

import { EmployeeService } from '../../services/employee.service';


@Component({
  selector: 'app-employees',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    FormsModule
  ],

  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees implements OnInit {

  // =====================================
  // VARIABLES
  // =====================================

  employeeForm: FormGroup;

  employees: any[] = [];

  showForm = false;

  editingId: string | null = null;

  searchText = '';

  selectedDepartment = 'All';

  loading = false;


  // =====================================
  // CONSTRUCTOR
  // =====================================

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private employeeService: EmployeeService
  ) {

    this.employeeForm = this.fb.group({

      name: [
        '',
        Validators.required
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      department: [
        '',
        Validators.required
      ],

      position: [
        '',
        Validators.required
      ]

    });

  }


  // =====================================
  // INITIALIZE
  // =====================================

  ngOnInit(): void {

    this.loadEmployees();

  }


  // =====================================
  // LOAD EMPLOYEES FROM MONGODB
  // =====================================

  loadEmployees(): void {

    this.loading = true;

    console.log(
      'Loading employees from MongoDB...'
    );


    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: any[]) => {

          console.log(
            'Employees received:',
            data
          );


          this.employees = data;

          this.loading = false;

        },


        error: (error: any) => {

          console.error(
            'Error loading employees:',
            error
          );


          this.loading = false;


          alert(
            error.error?.message ||
            'Unable to load employees'
          );

        }

      });

  }


  // =====================================
  // FILTER EMPLOYEES
  // =====================================

  get filteredEmployees(): any[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.employees.filter(
      (employee: any) => {

        const name =
          (employee.name || '')
            .toLowerCase();


        const email =
          (employee.email || '')
            .toLowerCase();


        const position =
          (employee.position || '')
            .toLowerCase();


        const searchMatch =
          name.includes(search) ||
          email.includes(search) ||
          position.includes(search);


        const departmentMatch =
          this.selectedDepartment === 'All' ||
          employee.department ===
          this.selectedDepartment;


        return (
          searchMatch &&
          departmentMatch
        );

      }
    );

  }


  // =====================================
  // CLEAR FILTERS
  // =====================================

  clearFilters(): void {

    this.searchText = '';

    this.selectedDepartment = 'All';

  }


  // =====================================
  // OPEN ADD FORM
  // =====================================

  openForm(): void {

    this.editingId = null;

    this.employeeForm.reset();

    this.showForm = true;

  }


  // =====================================
  // EDIT EMPLOYEE
  // =====================================

  editEmployee(employee: any): void {

    this.editingId =
      employee._id;


    this.employeeForm.patchValue({

      name:
        employee.name,

      email:
        employee.email,

      department:
        employee.department,

      position:
        employee.position

    });


    this.showForm = true;

  }


  // =====================================
  // CANCEL FORM
  // =====================================

  cancelForm(): void {

    this.showForm = false;

    this.editingId = null;

    this.employeeForm.reset();

  }


  // =====================================
  // ADD / UPDATE EMPLOYEE
  // =====================================

  addEmployee(): void {

    // ===================================
    // FORM VALIDATION
    // ===================================

    if (this.employeeForm.invalid) {

      this.employeeForm.markAllAsTouched();

      return;

    }


    const employeeData =
      this.employeeForm.value;


    // ===================================
    // UPDATE EMPLOYEE
    // ===================================

    if (this.editingId !== null) {

      this.loading = true;


      this.employeeService
        .updateEmployee(
          this.editingId,
          employeeData
        )
        .subscribe({

          next: (response: any) => {

            console.log(
              'Employee updated:',
              response
            );


            this.loading = false;


            alert(
              'Employee updated successfully!'
            );


            this.cancelForm();


            // Reload from MongoDB
            this.loadEmployees();

          },


          error: (error: any) => {

            console.error(
              'Update error:',
              error
            );


            this.loading = false;


            alert(
              error.error?.message ||
              'Employee update failed'
            );

          }

        });


      return;

    }


    // ===================================
    // ADD EMPLOYEE
    // ===================================

    this.loading = true;


    this.employeeService
      .addEmployee(employeeData)
      .subscribe({

        next: (response: any) => {

          console.log(
            'Employee added:',
            response
          );


          this.loading = false;


          alert(
            'Employee added successfully!'
          );


          this.cancelForm();


          // Reload from MongoDB
          this.loadEmployees();

        },


        error: (error: any) => {

          console.error(
            'Add employee error:',
            error
          );


          this.loading = false;


          // Duplicate email
          if (error.status === 409) {

            alert(
              'This email already exists!'
            );

          } else {

            alert(
              error.error?.message ||
              'Employee add failed'
            );

          }

        }

      });

  }


  // =====================================
  // DELETE EMPLOYEE
  // =====================================

  deleteEmployee(id: string): void {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete this employee?'
      );


    if (!confirmDelete) {

      return;

    }


    this.loading = true;


    this.employeeService
      .deleteEmployee(id)
      .subscribe({

        next: (response: any) => {

          console.log(
            'Employee deleted:',
            response
          );


          this.loading = false;


          alert(
            'Employee deleted successfully!'
          );


          // Reload from MongoDB
          this.loadEmployees();

        },


        error: (error: any) => {

          console.error(
            'Delete employee error:',
            error
          );


          this.loading = false;


          alert(
            error.error?.message ||
            'Employee delete failed'
          );

        }

      });

  }


  // =====================================
  // BACK TO DASHBOARD
  // =====================================

  goBack(): void {

    this.router.navigate([
      '/dashboard'
    ]);

  }

}