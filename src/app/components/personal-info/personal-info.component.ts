import { Component, Input } from '@angular/core';
import { PersonalInfo } from '../../models/personal-info';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [],
  templateUrl: './personal-info.component.ng.html',
  styleUrl: './personal-info.component.css',
})
export class PersonalInfoComponent {
  @Input({ required: true }) personalInfo!: PersonalInfo;
}
