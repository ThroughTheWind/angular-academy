import { Component, input } from '@angular/core';
import {
  ApprovalChannel,
  approvalChannelLabels,
  ChangeRequestDraft,
  ownerLabels,
  requestTypeLabels,
} from './change-request.model';

@Component({
  selector: 'app-request-preview',
  imports: [],
  templateUrl: './request-preview.html',
  styleUrl: './request-preview.scss',
})
export class RequestPreviewComponent {
  readonly draft = input.required<ChangeRequestDraft>();
  readonly isSubmitting = input(false);
  readonly confirmationId = input('');
  readonly submissionError = input('');

  protected readonly requestTypeLabels = requestTypeLabels;
  protected readonly ownerLabels = ownerLabels;
  protected readonly approvalChannelLabels = approvalChannelLabels;

  protected get approvalChannelLabel(): string {
    const currentChannel = this.draft().approvalChannel;

    if (!currentChannel) {
      return 'Choose a channel';
    }

    return this.approvalChannelLabels[currentChannel as ApprovalChannel];
  }
}