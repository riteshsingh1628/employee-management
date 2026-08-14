import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';

import { Dashboard } from './pages/dashboard/dashboard';
import { Employees } from './pages/employees/employees';
import { Attendance } from './pages/attendance/attendance';
import { Leaves } from './pages/leaves/leaves';
import { Departments } from './pages/departments/departments';


export const routes: Routes = [

  // =====================================
  // DEFAULT
  // =====================================

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },


  // =====================================
  // LOGIN
  // =====================================

  {
    path: 'login',
    component: Login
  },


  // =====================================
  // SIGNUP
  // =====================================

  {
    path: 'signup',
    component: Signup
  },


  // =====================================
  // DASHBOARD
  // =====================================

  {
    path: 'dashboard',
    component: Dashboard
  },


  // =====================================
  // EMPLOYEES
  // =====================================

  {
    path: 'employees',
    component: Employees
  },


  // =====================================
  // ATTENDANCE
  // =====================================

  {
    path: 'attendance',
    component: Attendance
  },


  // =====================================
  // LEAVES
  // =====================================

  {
    path: 'leaves',
    component: Leaves
  },


  // =====================================
  // DEPARTMENTS
  // =====================================

  {
    path: 'departments',
    component: Departments
  },


  // =====================================
  // INVALID URL
  // =====================================

  {
    path: '**',
    redirectTo: 'login'
  }

];