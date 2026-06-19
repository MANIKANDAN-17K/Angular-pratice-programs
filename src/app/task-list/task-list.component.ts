import { Component } from '@angular/core';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  tasks: string[] = [
    'Complete Angular project',
    'Review pull requests',
    'Update documentation',
    'Attend team meeting',
    'Refactor codebase',
    'Write unit tests',
    'Deploy application to production',
    'Fix reported bugs',
    'Optimize performance',
    'Plan next sprint',
    'Conduct code review session',
    'Research new technologies',
    'Prepare presentation for stakeholders',
    'Collaborate with design team',
    'Implement new features',
    'Monitor application logs',
    'Update dependencies and libraries',
    'Conduct user testing sessions',
    'Analyze user feedback and metrics',
    'Participate in hackathon event'
  ];
  deleteTask(idx:number){
    this.tasks.splice(idx,1);
  }

}
