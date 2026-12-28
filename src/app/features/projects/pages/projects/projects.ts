import { Component, inject, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})

export class ProjectsComponent implements OnInit {
    ngOnInit(): void {
       console.log("projects");
    }

}