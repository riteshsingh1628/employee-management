import {
  Component,
  OnInit
} from '@angular/core';

import { Router } from '@angular/router';

import { EmployeeService }
  from '../../services/employee.service';

import { AttendanceService }
  from '../../services/attendance.service';

import { LeaveService }
  from '../../services/leave.service';

import { DepartmentService }
  from '../../services/department.service';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard
  implements OnInit {


  totalEmployees = 0;

  totalDepartments = 0;

  presentToday = 0;

  absentToday = 0;

  leaveToday = 0;

  attendancePercentage = 0;

  pendingLeaves = 0;


  constructor(
    private router: Router,

    private employeeService:
      EmployeeService,

    private attendanceService:
      AttendanceService,

    private leaveService:
      LeaveService,

    private departmentService:
      DepartmentService
  ) {}


  ngOnInit(): void {

    this.loadDashboard();

  }


  // =====================================
  // LOAD EVERYTHING
  // =====================================

  loadDashboard(): void {

    this.loadEmployees();

    this.loadDepartments();

    this.loadAttendance();

    this.loadLeaves();

  }


  // =====================================
  // EMPLOYEES
  // =====================================

  loadEmployees(): void {

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: any[]) => {

          this.totalEmployees =
            data.length;

        },

        error: (error: any) => {

          console.error(
            'Dashboard employee error:',
            error
          );

          this.totalEmployees = 0;

        }

      });

  }


  // =====================================
  // DEPARTMENTS
  // =====================================

  loadDepartments(): void {

    this.departmentService
      .getDepartments()
      .subscribe({

        next: (data: any[]) => {

          this.totalDepartments =
            data.length;

        },

        error: (error: any) => {

          console.error(
            'Dashboard department error:',
            error
          );

          this.totalDepartments = 0;

        }

      });

  }


  // =====================================
  // ATTENDANCE
  // =====================================

  loadAttendance(): void {

    const today =
      this.getToday();


    this.attendanceService
      .getAttendance()
      .subscribe({

        next: (data: any[]) => {

          const todayData =
            data.filter(
              (record: any) =>
                record.date === today
            );


          this.presentToday =
            todayData.filter(
              (record: any) =>
                record.status ===
                'Present'
            ).length;


          this.absentToday =
            todayData.filter(
              (record: any) =>
                record.status ===
                'Absent'
            ).length;


          this.leaveToday =
            todayData.filter(
              (record: any) =>
                record.status ===
                'Leave'
            ).length;


          if (todayData.length > 0) {

            this.attendancePercentage =
              Math.round(
                (
                  this.presentToday /
                  todayData.length
                ) * 100
              );

          } else {

            this.attendancePercentage = 0;

          }

        },

        error: (error: any) => {

          console.error(
            'Dashboard attendance error:',
            error
          );

        }

      });

  }


  // =====================================
  // LEAVES
  // =====================================

  loadLeaves(): void {

    this.leaveService
      .getLeaves()
      .subscribe({

        next: (data: any[]) => {

          this.pendingLeaves =
            data.filter(
              (leave: any) =>
                leave.status ===
                'Pending'
            ).length;

        },

        error: (error: any) => {

          console.error(
            'Dashboard leave error:',
            error
          );

          this.pendingLeaves = 0;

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
  // NAVIGATION
  // =====================================

  openEmployees(): void {

    this.router.navigate([
      '/employees'
    ]);

  }


  openAttendance(): void {

    this.router.navigate([
      '/attendance'
    ]);

  }


  openLeaves(): void {

    this.router.navigate([
      '/leaves'
    ]);

  }


  openDepartments(): void {

    this.router.navigate([
      '/departments'
    ]);

  }


  logout(): void {

    this.router.navigate([
      '/login'
    ]);

  }

}