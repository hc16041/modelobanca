import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Colector, ColectorState, PaymentData } from '../colector-state';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Simulación de cuentas del usuario
interface UserAccount {
  id: string;
  name: string;
  number: string;
  balance: number;
}

@Component({
  selector: 'app-step-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './step-form.html',
  // Reutilizamos el SCSS de los formularios de transferencia
  styleUrls: ['./step-form.scss'],
})
export class StepForm implements OnInit {
  public paymentForm: FormGroup;
  public selectedColector$: Observable<Colector | null>;
  public userAccounts: UserAccount[] = []; // Simulación

  // Para el botón de "Consultar Saldo"
  public consultedBalance: number | undefined = undefined;
  public isConsulting: boolean = false;

  constructor(private stateService: ColectorState, private fb: FormBuilder) {
    // Obtenemos el colector seleccionado desde el servicio
    this.selectedColector$ = this.stateService.paymentState$.pipe(
      map((state: PaymentData) => state.colector)
    );

    // Creamos el formulario reactivo
    this.paymentForm = this.fb.group({
      fromAccount: [null, [Validators.required]],
      npe: ['', [Validators.required]],
      amount: [null, [Validators.required, Validators.min(0.01)]],
    });
  }

  ngOnInit(): void {
    // Cargamos cuentas de usuario (simulación)
    this.userAccounts = [
      { id: 'cta-1', name: 'Cuenta de Ahorros', number: '**** 7025', balance: 1250.75 },
    ];
    // Seteamos la primera cuenta por defecto
    if (this.userAccounts.length > 0) {
      this.paymentForm.patchValue({ fromAccount: this.userAccounts[0].id });
    }
  }

  // Simulación de consulta de saldo (ej. ANDA)
  consultarSaldo() {
    this.isConsulting = true;
    this.consultedBalance = undefined;
    console.log('Consultando saldo para NPE:', this.paymentForm.get('npe')?.value);

    // Simular llamada API
    setTimeout(() => {
      const saldoSimulado = 35.75; // Saldo simulado
      this.consultedBalance = saldoSimulado;
      this.paymentForm.patchValue({ amount: saldoSimulado }); // Autorellenar monto
      this.isConsulting = false;
    }, 1000);
  }

  onSubmit() {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    // Buscamos la cuenta seleccionada para pasar el número
    const selectedAccount = this.userAccounts.find(
      (acc) => acc.id === this.paymentForm.value.fromAccount
    );

    // Enviamos los datos al servicio
    this.stateService.setPaymentDetails({
      fromAccountId: this.paymentForm.value.fromAccount,
      accountNumber: selectedAccount?.number || '****',
      npe: this.paymentForm.value.npe,
      amount: this.paymentForm.value.amount,
      consultedBalance: this.consultedBalance,
    });
    // El servicio se encargará de avanzar al Paso 3
  }

  // Volver al paso 1
  goBack() {
    this.stateService.goToStep(1);
  }
}
