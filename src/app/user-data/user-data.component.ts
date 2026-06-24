import { Component,OnInit } from '@angular/core';
import { UserService } from '../service/user.service';

@Component({
  selector: 'app-user-data',
  templateUrl: './user-data.component.html',
  styleUrls: ['./user-data.component.css']
})
export class UserDataComponent implements OnInit {
  users: any[] = [];
  errorMessage: string ='';
  loading: boolean = true;
  constructor(private userService: UserService) { }
  ngOnInit(): void{
    this.userService.getUsers().subscribe({
      next:(data) =>{
      this.users = data;
      this.loading = false;
    },
    error:(error) =>{
      this.errorMessage = 'Error fetching user data';
      this.loading = false;
    }});
  }

}
