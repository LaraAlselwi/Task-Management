
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { Task } from '../../models/Task';
import { TaskService } from '../../services/task-service';
import { TaskStatus } from '../../models/TaskStatus'; // Import your enum
import { MatDialogRef } from '@angular/material/dialog';
import { Title } from '@angular/platform-browser';




@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [FormsModule, CommonModule], // Required for [(ngModel)]
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {


 
//taskForm: FormGroup; 

  


  constructor(private taskService: TaskService ,
     public dialogRef: MatDialogRef<AddTask> 
    
     ) {  }

  
  newTask: Task = {

    id:0,
   
    title:'',
        description:'',
status:''
  };
selectedTaskStatus!: TaskStatus; 

  
  TaskStatuss: string[] = [];

  ngOnInit() {
    
    this.TaskStatuss = Object.values(TaskStatus);
    
   
    this.selectedTaskStatus = this.TaskStatuss[0] as TaskStatus;
  
  }
  

onCancel(): void {
    this.dialogRef.close(); // Closes the dialog
  }
  addTask() {
    if (this.newTask.title.trim()) {
        this.newTask.status = this.selectedTaskStatus ;
      this.taskService.addTask(this.newTask);
      this.newTask = {

    id:0,
   
    title:'',
        description:'',
status:''
  };
   this.dialogRef.close(); 
  // Clear the input
  
    }
  }
}
