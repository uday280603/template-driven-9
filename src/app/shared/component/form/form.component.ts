import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent implements OnInit {
  constructor(private _snackbar: SnackbarService) {}

  ngOnInit(): void {}

  @ViewChild('loanForm') loanForm!: NgForm;

  onLoanForm() {
    if (this.loanForm.invalid) {
      this.loanForm.form.markAllAsTouched();
      return;
    } else {
      this.loanForm.reset();
      this._snackbar.openSnackbar(`APPLIED FOR LOAN SUCCESSFULLY...!`);
    }
  }
}
