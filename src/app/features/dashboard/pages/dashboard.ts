import { Component, OnInit,  } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})

export class DashboardComponent implements OnInit {

    ngOnInit(): void {
       console.log("dashboard");
    }

}