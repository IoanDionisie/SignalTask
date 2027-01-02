import {Component, inject, Inject, output, signal} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon'; // <-- Add this

@Component({
  selector: 'your-dialog',
  templateUrl: './delete-confirmation-modal.html',
  styleUrl: './delete-confirmation-modal.scss',
  imports: [MatDialogContent, MatDialogActions, MatIconModule, MatDialogClose],
})
export class DeleteConfirmationDialog {
  data = inject<{name: string}>(MAT_DIALOG_DATA);
}