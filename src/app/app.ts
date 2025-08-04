import { Component, OnInit, signal } from '@angular/core';
import { MainLayout } from './components/main-layout/main-layout';
import { CurriculumService } from './services/curriculum-service';
import { PersonalInfo } from './models/personal-info';
import {PersonalInfoComponent} from './components/personal-info/personal-info.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonalInfoComponent, MainLayout],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('curriculum');
  protected personalInfo: PersonalInfo | undefined = undefined;

  constructor(private service: CurriculumService) {}

  ngOnInit(): void {
    this.service.getPersonalInfo().subscribe((info) => {
      this.personalInfo = info;
    });
  }
}
