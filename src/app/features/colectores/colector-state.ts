import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// --- Interfaces para nuestros datos ---
export interface Colector {
  id: string;
  name: string;
  category: string;
  icon: string; // (ej. '⚡' o 'agua.png')
  npeLabel: string; // (ej. 'NPE', 'Número de Factura', 'NIS')
}

export interface PaymentData {
  colector: Colector | null;
  fromAccountId: string | null;
  accountNumber: string | null; // Para mostrar en resumen
  npe: string | null;
  amount: number | null;
  consultedBalance?: number | null; // Saldo consultado
}

// Estado inicial
const initialState: PaymentData = {
  colector: null,
  fromAccountId: null,
  accountNumber: null,
  npe: null,
  amount: null,
  consultedBalance: null,
};

@Injectable({
  providedIn: 'root',
})
export class ColectorState {
  // El BehaviorSubject mantiene el estado actual del pago
  private paymentState = new BehaviorSubject<PaymentData>(initialState);
  public paymentState$ = this.paymentState.asObservable();

  // El BehaviorSubject para controlar en qué paso estamos
  private currentStep = new BehaviorSubject<number>(1);
  public currentStep$ = this.currentStep.asObservable();

  constructor() {}

  // Se llama desde el Paso 1 (Select)
  public setColector(colector: Colector) {
    this.paymentState.next({
      ...initialState, // Resetea todo por si acaso
      colector: colector,
    });
    this.currentStep.next(2); // Avanza al paso 2
  }

  // Se llama desde el Paso 2 (Form)
  public setPaymentDetails(details: {
    fromAccountId: string;
    accountNumber: string;
    npe: string;
    amount: number;
    consultedBalance?: number;
  }) {
    this.paymentState.next({
      ...this.paymentState.value,
      fromAccountId: details.fromAccountId,
      accountNumber: details.accountNumber,
      npe: details.npe,
      amount: details.amount,
      consultedBalance: details.consultedBalance,
    });
    this.currentStep.next(3); // Avanza al paso 3
  }

  // Se llama desde el Paso 3 (Confirm)
  public confirmPayment(token: string) {
    // --- LÓGICA DE PAGO FINAL ---
    console.log('--- PAGO ENVIADO ---');
    console.log('Token:', token);
    console.log('Datos:', this.paymentState.value);
    alert('¡Pago realizado con éxito!');
    // ----------------------------

    this.reset(); // Reinicia el flujo
  }

  // Para volver atrás o cancelar
  public reset() {
    this.paymentState.next(initialState);
    this.currentStep.next(1); // Vuelve al paso 1
  }

  // Para volver un paso atrás
  public goToStep(step: number) {
    this.currentStep.next(step);
  }

  // Helper para obtener el valor actual
  public getSnapshot(): PaymentData {
    return this.paymentState.value;
  }
}
