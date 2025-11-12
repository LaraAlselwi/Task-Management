import { Injectable } from '@angular/core';


import { map } from 'rxjs/operators';

import { BehaviorSubject, Observable, of ,combineLatest, filter, scan } from 'rxjs';
import { Task } from '../models/Task';
import { TaskStatus } from '../models/TaskStatus';
@Injectable({
  providedIn: 'root',
})
export class TaskService {
  
private initialTasks: Task[] = [
    { id: 1, title: 'كتابة الواجب ', status: TaskStatus.InProgress ,description:""},
    { id: 2, title: 'تعلم لغات برمجية ', status:TaskStatus.Pending ,description:""},
    
    { id: 3,  title :'تصميم الواجهات' , status:TaskStatus.Pending ,description: '' },
    { id: 4, title:'متطلبات اخرى', status:TaskStatus.InProgress ,description: '' },

  ];

 
  private tasksSubject = new BehaviorSubject<Task[]>(this.initialTasks);


  public tasks$: Observable<Task[]> = this.tasksSubject.asObservable();
/////////////////////////////////////////
////////////////////////////////

  


// An observable for the current filter criteria
private filterStatusSubject = new BehaviorSubject<string>('All');
public filterStatus$ = this.filterStatusSubject.asObservable();

// A combined observable that emits ONLY the filtered tasks
public filteredTasks$ = combineLatest([
  this.tasks$, // When tasks change
  this.filterStatus$ // When the filter changes
]).pipe(
  map(([tasks, filterStatus]) => {
    if (filterStatus === 'All') {
      return tasks;
    }
    return tasks.filter(task => task.status === filterStatus);
  })
);





  
  setFilterStatus(status: string): void {

    
    this.filterStatusSubject.next(status);



  }

  

  constructor() {
    // Combine the static data (converted to observable) with the filter stream

  }




  getTasks(): Observable<Task[]> {
    return this.tasks$;
    
  }

  
  // إضافة مهمة جديدة
  addTask(task:Task): void {
    const tasks=this.tasksSubject.getValue();
    const newId = this.generateNextId(tasks);
    task.id=newId;
    tasks.push(task);
    this.tasksSubject.next(tasks);
    
  }
private generateNextId(tasks: Task[]): number {
    if (tasks.length === 0) {
      return 1;
    }
    // Find the maximum existing ID and add 1
    const maxId = Math.max(...tasks.map(task => task.id));
    return maxId + 1;
  }
  // تبديل حالة الإكمال لمهمة
 TaskCompletion(id: number,statusFilter:string): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(task =>
      task.id === id ? { 
        ...task, status:TaskStatus.Completed} : task
    );
    this.tasksSubject.next(updatedTasks);




    
  }

 TaskInProgress(id: number,statusFilter:string): void {
  
    console.log('Initiating edit for:', id);
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(task =>
      task.id === id ? { 
        ...task, status:TaskStatus.InProgress} : task
    );
     console.log('Initiating edit currentTasks:', currentTasks);
    this.tasksSubject.next(updatedTasks);


     console.log('Initiating edit for:',   this.tasksSubject);



  
  }



}