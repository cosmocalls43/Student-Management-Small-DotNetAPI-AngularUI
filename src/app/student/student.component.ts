import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css',
  standalone: true,
})
export class StudentComponent implements OnInit {
  studentObj: any = {
    studentId: 0,
    studName: '',
    mobileNo: '',
    email: '',
    city: '',
    state: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
  };
  http = inject(HttpClient);
  studentList: any[] = [];
  ngOnInit(): void {
    this.getAllStudents();
  }
  getAllStudents() {
    this.http.get('https://localhost:7017/api/StudentMaster').subscribe({
      next: (result: any) => {
        this.studentList = result;
      },
      error: (error) => {
        console.error('Error Message from getAllStudents', error);
      },
    });
  }

  onSaveStud() {
    if (this.studentObj.studentId === 0) {
      this.http
        .post('https://localhost:7017/api/StudentMaster', this.studentObj)
        .subscribe({
          next: (result: any) => {
            this.getAllStudents();
            this.resetForm();
          },
          error: (error) => {
            console.error('Error Message from onSaveStud', error);
          },
        });
    } else {
      this.http
        .put('https://localhost:7017/api/StudentMaster', this.studentObj)
        .subscribe({
          next: (result: any) => {
            this.getAllStudents(); // Refresh the list with updated data
            this.resetForm(); // Clear form and reset studentId to 0
          },
          error: (error) => console.error('Error from onSaveStud (PUT)', error),
        });
    }
  }

  resetForm() {
    this.studentObj = {
      studentId: 0,
      studName: '',
      mobileNo: '',
      email: '',
      city: '',
      state: '',
      pincode: '',
      addressLine1: '',
      addressLine2: '',
    };
  }
  deleteRecord(id: number) {
    this.http
      .delete(`https://localhost:7017/api/StudentMaster/${id}`)
      .subscribe({
        next: (result: any) => {
          this.getAllStudents();
        },
        error: (error) => {
          console.error('Error Message from deleteRecord', error);
        },
      });
  }
  editRecord(id: number) {
    this.http.get(`https://localhost:7017/api/StudentMaster/${id}`).subscribe({
      next: (result: any) => {
        this.studentObj = result;
      },
      error: (error) => {
        console.error('Error Message from onSaveStud', error);
      },
    });
  }
}
