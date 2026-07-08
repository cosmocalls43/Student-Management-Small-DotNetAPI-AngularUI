import { Routes } from '@angular/router';
import { StudentComponent } from './student/student.component';

export const routes: Routes = [
  {
    path: 'student',
    component: StudentComponent,
  },
  { path: '', redirectTo: 'student', pathMatch: 'full' },
];
