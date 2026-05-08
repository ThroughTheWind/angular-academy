import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, delay } from 'rxjs';
import { WorkflowRequest } from './workflow-request.model';

@Injectable({ providedIn: 'root' })
export class WorkflowRequestApiService {
  private readonly http = inject(HttpClient);

  protected readonly baseUrl = '/workflow-requests.json';

  getRequests(): Observable<WorkflowRequest[]> {
    return this.http.get<WorkflowRequest[]>(this.baseUrl).pipe(delay(180));
  }
}