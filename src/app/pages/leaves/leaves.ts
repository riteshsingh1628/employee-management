import { Component, OnInit } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { EmployeeService } from '../../services/employee.service';

import { LeaveService } from '../../services/leave.service';


@Component({
  selector: 'app-leaves',

  standalone: true,

  imports: [
    ReactiveFormsModule,
    FormsModule
  ],

  templateUrl: './leaves.html',

  styleUrl: './leaves.css'
})
export class Leaves implements OnInit {


  // =====================================
  // VARIABLES
  // =====================================

  leaveForm!: FormGroup;

  leaves: any[] = [];

  employees: any[] = [];

  showForm = false;

  editingId: string | null = null;

  searchText = '';

  selectedStatus = 'All';

  loading = false;


  // =====================================
  // CONSTRUCTOR
  // =====================================

  constructor(

    private fb: FormBuilder,

    private router: Router,

    private employeeService: EmployeeService,

    private leaveService: LeaveService

  ) {}


  // =====================================
  // INIT
  // =====================================

  ngOnInit(): void {

    this.createForm();

    this.loadEmployees();

    this.loadLeaves();

  }


  // =====================================
  // CREATE FORM
  // =====================================

  createForm() {

    this.leaveForm =
      this.fb.group({

        employee: [
          '',
          Validators.required
        ],

        leaveType: [
          '',
          Validators.required
        ],

        fromDate: [
          '',
          Validators.required
        ],

        toDate: [
          '',
          Validators.required
        ],

        reason: [
          '',
          Validators.required
        ]

      });

  }


  // =====================================
  // LOAD EMPLOYEES
  // =====================================

  loadEmployees() {

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: any[]) => {

          this.employees = data;

        },

        error: (error: any) => {

          console.error(
            'Employee loading error:',
            error
          );

          alert(
            'Unable to load employees'
          );

        }

      });

  }


  // =====================================
  // LOAD LEAVES
  // =====================================

  loadLeaves() {

    this.loading = true;

    this.leaveService
      .getLeaves()
      .subscribe({

        next: (data: any[]) => {

          this.leaves = data;

          this.loading = false;

        },

        error: (error: any) => {

          console.error(
            'Leave loading error:',
            error
          );

          this.loading = false;

          alert(
            error.error?.message ||
            'Unable to load leaves'
          );

        }

      });

  }


  // =====================================
  // FILTERED LEAVES
  // =====================================

  get filteredLeaves() {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.leaves.filter(
      (leave: any) => {


        const searchMatch =

          (leave.employeeName || '')
            .toLowerCase()
            .includes(search)

          ||

          (leave.leaveType || '')
            .toLowerCase()
            .includes(search)

          ||

          (leave.reason || '')
            .toLowerCase()
            .includes(search);


        const statusMatch =

          this.selectedStatus === 'All'

          ||

          leave.status ===
          this.selectedStatus;


        return (
          searchMatch &&
          statusMatch
        );

      }
    );

  }


  // =====================================
  // CLEAR FILTERS
  // =====================================

  clearFilters() {

    this.searchText = '';

    this.selectedStatus = 'All';

  }


  // =====================================
  // OPEN FORM
  // =====================================

  openForm() {

    this.editingId = null;

    this.leaveForm.reset();

    this.showForm = true;

  }


  // =====================================
  // CANCEL FORM
  // =====================================

  cancelForm() {

    this.showForm = false;

    this.editingId = null;

    this.leaveForm.reset();

  }


  // =====================================
  // SAVE LEAVE
  // ADD / UPDATE
  // =====================================

  saveLeave() {


    if (this.leaveForm.invalid) {

      this.leaveForm.markAllAsTouched();

      alert(
        'Please fill all required fields'
      );

      return;

    }


    const formValue =
      this.leaveForm.value;


    // Find selected employee

    const selectedEmployee =
      this.employees.find(

        (employee: any) =>
          employee._id ===
          formValue.employee

      );


    if (!selectedEmployee) {

      alert(
        'Please select a valid employee'
      );

      return;

    }


    // =================================
    // DATA SENT TO BACKEND
    // =================================

    const leaveData = {

      employeeId:
        selectedEmployee._id,

      employeeName:
        selectedEmployee.name,

      leaveType:
        formValue.leaveType,

      startDate:
        formValue.fromDate,

      endDate:
        formValue.toDate,

      reason:
        formValue.reason,

      status:
        this.editingId === null
          ? 'Pending'
          : (
              this.leaves.find(
                (leave: any) =>
                  leave._id ===
                  this.editingId
              )?.status ||
              'Pending'
            )

    };


    console.log(
      'Leave data:',
      leaveData
    );


    this.loading = true;


    // =================================
    // UPDATE
    // =================================

    if (this.editingId !== null) {

      this.leaveService
        .updateLeave(
          this.editingId,
          leaveData
        )
        .subscribe({

          next: () => {

            this.loading = false;

            alert(
              'Leave updated successfully!'
            );

            this.cancelForm();

            this.loadLeaves();

          },

          error: (error: any) => {

            this.loading = false;

            console.error(
              'Update leave error:',
              error
            );

            alert(
              error.error?.message ||
              'Failed to update leave'
            );

          }

        });

      return;

    }


    // =================================
    // ADD
    // =================================

    this.leaveService
      .addLeave(leaveData)
      .subscribe({

        next: (response: any) => {

          this.loading = false;

          console.log(
            'Leave added:',
            response
          );

          alert(
            'Leave submitted successfully!'
          );

          this.cancelForm();

          this.loadLeaves();

        },

        error: (error: any) => {

          this.loading = false;

          console.error(
            'Add leave error:',
            error
          );

          alert(
            error.error?.message ||
            'Failed to submit leave'
          );

        }

      });

  }


  // =====================================
  // EDIT LEAVE
  // =====================================

  editLeave(leave: any) {

    this.editingId =
      leave._id;


    this.leaveForm.patchValue({

      employee:
        leave.employeeId,

      leaveType:
        leave.leaveType,

      fromDate:
        leave.startDate,

      toDate:
        leave.endDate,

      reason:
        leave.reason

    });


    this.showForm = true;

  }


  // =====================================
  // APPROVE LEAVE
  // =====================================

  approveLeave(id: string) {

    if (
      !confirm(
        'Approve this leave request?'
      )
    ) {

      return;

    }


    this.loading = true;


    this.leaveService
      .approveLeave(id)
      .subscribe({

        next: () => {

          this.loading = false;

          alert(
            'Leave approved successfully!'
          );

          this.loadLeaves();

        },

        error: (error: any) => {

          this.loading = false;

          console.error(
            'Approve error:',
            error
          );

          alert(
            error.error?.message ||
            'Failed to approve leave'
          );

        }

      });

  }


  // =====================================
  // REJECT LEAVE
  // =====================================

  rejectLeave(id: string) {

    if (
      !confirm(
        'Reject this leave request?'
      )
    ) {

      return;

    }


    this.loading = true;


    this.leaveService
      .rejectLeave(id)
      .subscribe({

        next: () => {

          this.loading = false;

          alert(
            'Leave rejected successfully!'
          );

          this.loadLeaves();

        },

        error: (error: any) => {

          this.loading = false;

          console.error(
            'Reject error:',
            error
          );

          alert(
            error.error?.message ||
            'Failed to reject leave'
          );

        }

      });

  }


  // =====================================
  // DELETE LEAVE
  // =====================================

  deleteLeave(id: string) {

    if (
      !confirm(
        'Are you sure you want to delete this leave request?'
      )
    ) {

      return;

    }


    this.loading = true;


    this.leaveService
      .deleteLeave(id)
      .subscribe({

        next: () => {

          this.loading = false;

          alert(
            'Leave deleted successfully!'
          );

          this.loadLeaves();

        },

        error: (error: any) => {

          this.loading = false;

          console.error(
            'Delete leave error:',
            error
          );

          alert(
            error.error?.message ||
            'Failed to delete leave'
          );

        }

      });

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