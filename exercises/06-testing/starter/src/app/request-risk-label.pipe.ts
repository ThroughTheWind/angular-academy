import { Pipe, PipeTransform } from '@angular/core';
import { WorkflowRequestRisk } from './workflow-request.model';

@Pipe({
  name: 'riskLabel',
})
export class RequestRiskLabelPipe implements PipeTransform {
  transform(risk: WorkflowRequestRisk): string {
    switch (risk) {
      case 'high':
        return 'High risk';
      case 'medium':
        return 'Medium risk';
      default:
        return 'Low risk';
    }
  }
}