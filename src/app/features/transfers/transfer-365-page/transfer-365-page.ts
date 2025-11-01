import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Interfaces
interface UserAccount {
  id: string;
  name: string;
  number: string;
  balance: number;
}
interface Bank {
  id: string;
  name: string;
}

@Component({
  selector: 'app-transfer-365-page',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, ReactiveFormsModule],
  templateUrl: './transfer-365-page.html',
  styleUrls: ['./transfer-365-page.scss'],
})
export class Transfer365Page implements OnInit {
  public transfer365Form: FormGroup;
  public userAccounts: UserAccount[] = [];
  public bankList: Bank[] = [];
  public productTypes: string[] = [
    'Cuenta de Ahorros',
    'Cuenta Corriente',
    'Tarjeta de Crédito',
    'Préstamo',
  ];

  constructor(private fb: FormBuilder) {
    this.transfer365Form = this.fb.group({
      fromAccount: [null, [Validators.required]],
      toBank: [null, [Validators.required]],
      toProductType: [null, [Validators.required]],
      toProductNumber: ['', [Validators.required, Validators.pattern('^[0-9]*$')]], // Solo números
      toHolderName: ['', [Validators.required, Validators.minLength(5)]],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.maxLength(100)]],
    });
  }

  ngOnInit(): void {
    // --- Mock Data ---
    this.userAccounts = [
      { id: 'cta-1', name: 'Cuenta de Ahorros', number: '**** 7025', balance: 1250.75 },
    ];

    this.bankList = [
      { id: 'agricola', name: 'Banco Agrícola' },
      { id: 'cuscatlan', name: 'Banco Cuscatlán' },
      { id: 'davivienda', name: 'Banco Davivienda' },
      { id: 'bac', name: 'BAC Credomatic' },
      { id: 'promerica', name: 'Banco Promerica' },
    ];
    // --- Fin Mock Data ---

    if (this.userAccounts.length > 0) {
      this.transfer365Form.patchValue({ fromAccount: this.userAccounts[0].id });
    }
    if (this.productTypes.length > 0) {
      this.transfer365Form.patchValue({ toProductType: this.productTypes[0] });
    }
  }

  onSubmit(): void {
    if (this.transfer365Form.valid) {
      console.log('Formulario 365 válido. Enviando...');
      console.log(this.transfer365Form.value);
      alert('¡Transferencia 365 enviada! (Ver consola)');
      this.transfer365Form.reset({
        fromAccount: this.userAccounts[0].id,
        toProductType: this.productTypes[0],
      });
    } else {
      console.error('Formulario 365 no válido.');
      this.transfer365Form.markAllAsTouched();
    }
  }

  // Helper
  get fc() {
    return this.transfer365Form.controls;
  }
}
