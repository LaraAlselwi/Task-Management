


// في TypeScript/Angular أو React
import { Component } from '@angular/core'; // مثال لـ Angular
import { TaskService } from '../../services/task-service';
import { Observable } from 'rxjs';
import { Task } from '../../models/Task';
import { TaskStatus } from '../../models/TaskStatus';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 


import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddTask } from '../add-task/add-task';


@Component({
   selector: 'app-task-list',
  
  
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',

 
  standalone: true, 
  imports: [CommonModule, FormsModule , MatDialogModule], 
  
})



export class TaskList  {






 constructor(public service: TaskService ,public dialog: MatDialog) {

this.tasks$=service.tasks$;


 }
  


///////////////////////

//Options for the dropdown list


 statusOptions = Object.values(TaskStatus); 
statusFilter:string='All';
  // Event handler to push the new value into the service's BehaviorSubject
  onStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.service.setFilterStatus(value);

    this.tasks$=  this.service.filteredTasks$;
    
  }






///////////////////////////////////





    openActionPopup(): void {
      const dialogRef = this.dialog.open(AddTask, {
        width: '400px', // Set the width
        data: { title: 'Perform Action' } // Pass data to the modal
      });
  
      // Listen for when the dialog is closed
      dialogRef.afterClosed().subscribe(result => {
        console.log('The dialog was closed', result);
        // Handle the result returned from the modal component
      });
    }
  tasks$!: Observable<Task[]>; // تعريف المتغير الذي سيحمل الـ Observable

 

  ngOnInit(): void {
    // استخدم الدالة الجديدة للحصول على المهام
  
     this.tasks$=  this.service.filteredTasks$;
  }
  
TaskCompletion(id: number,statusFilter:string): void {
   
   this.service.TaskCompletion(id,statusFilter); // Clone the user to prevent direct mutation
    //console.log('Initiating edit forvvvvvvvvvv:', statusFilter);

 //this.tasks$=  this.service.filteredTasks$;


  }
   
  
   TaskInProgress(id: number,statusFilter:string): void {
 
    this.service.TaskInProgress(id,statusFilter);
  //this.tasks$=  this.service.filteredTasks$;
 

   }

  
}

