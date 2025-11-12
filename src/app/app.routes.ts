

import { Routes } from '@angular/router';
//import { TaskListComponent } from './task-list/task-list'; 
import { TaskList } from './components/task-list/task-list'; // Import the component
//import { AddTask } from './components/add-task/add-task'; // Import the component

// <--- استيراد المكون

export const routes: Routes = [
  { path: ''  ,
 
    component: TaskList, // <--- تعيينه كصفحة رئيسية
    pathMatch: 'full' // تأكد من هذه الخاصية
  },
  // مسارات أخرى هنا...
];
