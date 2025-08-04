import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {PersonalInfo} from '../models/personal-info';

@Injectable({
  providedIn: 'root',
})
export class CurriculumService {
  constructor(private http: HttpClient) {}

  public getPersonalInfo(): Observable<PersonalInfo> {
    return this.http.get<PersonalInfo>('assets/data/data.json');
  }
}
