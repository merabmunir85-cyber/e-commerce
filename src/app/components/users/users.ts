import { Component, OnInit, signal } from '@angular/core';
import { User } from '../../models/user.model';
import { ApiHttpService } from '../../services/api-http.service';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  loading = signal<boolean>(false);
  usersList = signal<User[]>([]);



  constructor(private apiHttpService: ApiHttpService) { }

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers() {


    this.loading.set(true);


    this.apiHttpService.getUsersByFilter().subscribe({
      next: (data: User[]) => {
        this.usersList.set(data);
        this.loading.set(false);
      },

    });
  }
}


