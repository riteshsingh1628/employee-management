import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { FormsModule } from '@angular/forms';

import { EmployeeService }
  from '../../services/employee.service';

import { AttendanceService }
  from '../../services/attendance.service';


@Component({
  selector: 'app-attendance',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    FormsModule
  ],

  templateUrl: './attendance.html',

  styleUrl: './attendance.css'
})


export class Attendance implements OnInit {


  // =====================================
  // FORM
  // =====================================

  attendanceForm: FormGroup;


  // =====================================
  // DATA
  // =====================================

  attendance: any[] = [];

  employees: any[] = [];


  // =====================================
  // UI
  // =====================================

  showForm = false;

  loading = false;


  // MongoDB _id
  editingId: string | null = null;


  // =====================================
  // FILTER
  // =====================================

  searchText = '';

  selectedDate = '';


  // =====================================
  // CONSTRUCTOR
  // =====================================

  constructor(

    private fb: FormBuilder,

    private router: Router,

    private employeeService:
      EmployeeService,

    private attendanceService:
      AttendanceService

  ) {


    // ===================================
    // ATTENDANCE FORM
    // ===================================

    this.attendanceForm =
      this.fb.group({

        employee: [
          '',
          Validators.required
        ],

        date: [
          '',
          Validators.required
        ],

        status: [
          'Present',
          Validators.required
        ]

      });

  }


  // =====================================
  // ON INIT
  // =====================================

  ngOnInit(): void {

    this.loadEmployees();

    this.loadAttendance();

  }


  // =====================================
  // LOAD EMPLOYEES
  // =====================================

  loadEmployees(): void {

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: any[]) => {

          this.employees = data;

          console.log(
            'Employees loaded:',
            this.employees
          );

        },


        error: (error: any) => {

          console.error(
            'Error loading employees:',
            error
          );

          this.employees = [];

          alert(
            'Unable to load employees'
          );

        }

      });

  }


  // =====================================
  // LOAD ATTENDANCE
  // =====================================

  loadAttendance(): void {

    this.loading = true;


    this.attendanceService
      .getAttendance()
      .subscribe({

        next: (data: any[]) => {

          this.attendance = data;

          this.loading = false;


          console.log(
            'Attendance loaded:',
            this.attendance
          );

        },


        error: (error: any) => {

          console.error(
            'Error loading attendance:',
            error
          );

          this.attendance = [];

          this.loading = false;


          alert(
            'Unable to load attendance'
          );

        }

      });

  }


  // =====================================
  // REFRESH
  // =====================================

  refreshAttendance(): void {

    this.loadEmployees();

    this.loadAttendance();

  }


  // =====================================
  // FILTERED ATTENDANCE
  // =====================================

  get filteredAttendance(): any[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.attendance.filter(
      (record: any) => {


        const employeeName =
          (
            record.employeeName ||
            record.employee ||
            ''
          )
            .toLowerCase();


        const matchesSearch =
          employeeName.includes(search);


        const matchesDate =

          this.selectedDate === ''

          ||

          record.date ===
          this.selectedDate;


        return (
          matchesSearch &&
          matchesDate
        );

      }
    );

  }


  // =====================================
  // CLEAR FILTERS
  // =====================================

  clearFilters(): void {

    this.searchText = '';

    this.selectedDate = '';

  }


  // =====================================
  // OPEN ADD FORM
  // =====================================

  openForm(): void {

    // Get latest employees
    this.loadEmployees();


    this.editingId = null;


    this.attendanceForm.reset({

      employee: '',

      date: this.getToday(),

      status: 'Present'

    });


    this.showForm = true;

  }


  // =====================================
  // EDIT ATTENDANCE
  // =====================================

  editAttendance(
    record: any
  ): void {


    this.loadEmployees();


    this.editingId =
      record._id;


    /*
     * Backend stores:
     *
     * employeeId
     * employeeName
     *
     * But form uses employee.
     *
     * Therefore employee field
     * gets employeeId.
     */

    this.attendanceForm.patchValue({

      employee:
        record.employeeId,

      date:
        record.date,

      status:
        record.status

    });


    this.showForm = true;

  }


  // =====================================
  // CANCEL FORM
  // =====================================

  cancelForm(): void {

    this.showForm = false;

    this.editingId = null;


    this.attendanceForm.reset({

      employee: '',

      date: this.getToday(),

      status: 'Present'

    });

  }


  // =====================================
  // SAVE ATTENDANCE
  // ADD / UPDATE
  // =====================================

  saveAttendanceRecord(): void {


    // ===================================
    // VALIDATION
    // ===================================

    if (
      this.attendanceForm.invalid
    ) {

      this.attendanceForm
        .markAllAsTouched();

      return;

    }


    // ===================================
    // GET FORM DATA
    // ===================================

    const employeeId =
      this.attendanceForm.value.employee;


    const date =
      this.attendanceForm.value.date;


    const status =
      this.attendanceForm.value.status;


    // ===================================
    // FIND EMPLOYEE
    // ===================================

    const employee =
      this.employees.find(
        (item: any) =>
          item._id === employeeId
      );


    if (!employee) {

      alert(
        'Please select a valid employee'
      );

      return;

    }


    // ===================================
    // CHECK DUPLICATE
    // ===================================

    const duplicate =
      this.attendance.some(
        (record: any) => {


          const sameEmployee =

            record.employeeId ===
            employeeId;


          const sameDate =

            record.date ===
            date;


          const differentRecord =

            record._id !==
            this.editingId;


          return (
            sameEmployee &&
            sameDate &&
            differentRecord
          );

        }
      );


    if (duplicate) {

      alert(
        'Attendance already exists for this employee on this date!'
      );

      return;

    }


    // ===================================
    // REQUEST DATA
    // ===================================

    const attendanceData = {

      employeeId:
        employee._id,

      employeeName:
        employee.name,

      date:
        date,

      status:
        status

    };


    // ===================================
    // UPDATE
    // ===================================

    if (
      this.editingId !== null
    ) {


      this.loading = true;


      this.attendanceService
        .updateAttendance(

          this.editingId,

          attendanceData

        )
        .subscribe({

          next: (
            response: any
          ) => {


            const index =
              this.attendance.findIndex(
                (record: any) =>
                  record._id ===
                  this.editingId
              );


            if (index !== -1) {

              this.attendance[index] =
                response.attendance;

            }


            this.loading = false;


            alert(
              'Attendance updated successfully!'
            );


            this.cancelForm();

          },


          error: (
            error: any
          ) => {


            console.error(
              'Update attendance error:',
              error
            );


            this.loading = false;


            alert(
              error.error?.message ||
              'Attendance update failed'
            );

          }

        });


      return;

    }


    // ===================================
    // ADD
    // ===================================

    this.loading = true;


    this.attendanceService
      .addAttendance(
        attendanceData
      )
      .subscribe({

        next: (
          response: any
        ) => {


          this.attendance.unshift(
            response.attendance
          );


          this.loading = false;


          alert(
            'Attendance added successfully!'
          );


          this.cancelForm();

        },


        error: (
          error: any
        ) => {


          console.error(
            'Add attendance error:',
            error
          );


          this.loading = false;


          alert(
            error.error?.message ||
            'Attendance add failed'
          );

        }

      });

  }


  // =====================================
  // DELETE ATTENDANCE
  // =====================================

  deleteAttendance(
    id: string
  ): void {


    const confirmDelete =
      confirm(
        'Are you sure you want to delete this attendance record?'
      );


    if (!confirmDelete) {

      return;

    }


    this.loading = true;


    this.attendanceService
      .deleteAttendance(id)
      .subscribe({

        next: () => {


          this.attendance =
            this.attendance.filter(
              (record: any) =>
                record._id !== id
            );


          this.loading = false;


          alert(
            'Attendance deleted successfully!'
          );

        },


        error: (
          error: any
        ) => {


          console.error(
            'Delete attendance error:',
            error
          );


          this.loading = false;


          alert(
            error.error?.message ||
            'Attendance delete failed'
          );

        }

      });

  }


  // =====================================
  // TODAY
  // =====================================

  getToday(): string {

    const today =
      new Date();


    const year =
      today.getFullYear();


    const month =
      String(
        today.getMonth() + 1
      ).padStart(2, '0');


    const day =
      String(
        today.getDate()
      ).padStart(2, '0');


    return `${year}-${month}-${day}`;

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