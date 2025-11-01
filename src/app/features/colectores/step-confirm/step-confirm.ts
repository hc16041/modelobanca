import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ColectorState, PaymentData } from '../colector-state';
import { Observable } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-step-confirm',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './step-confirm.html',
  // Reutilizamos el SCSS del formulario, pero con prefijo
  styleUrls: ['./step-confirm.scss'],
})
export class StepConfirm {
  public paymentData$: Observable<PaymentData>;
  public token: string = '';
  public tokenError: boolean = false;

  constructor(private stateService: ColectorState) {
    this.paymentData$ = this.stateService.paymentState$;
  }

  confirm() {
    if (this.token.length < 6) {
      // Validación simple de token
      this.tokenError = true;
      return;
    }
    this.tokenError = false;
    // Llama al servicio para finalizar el pago
    this.stateService.confirmPayment(this.token);
  }

  // Volver al paso 2
  goBack() {
    this.stateService.goToStep(2);
  }
}
