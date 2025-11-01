import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import {
  ReactiveFormsModule, // Importamos los formularios reactivos
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

// Interfaces (puedes moverlas a un archivo /models)
interface UserAccount {
  id: string;
  name: string;
  number: string;
  balance: number;
}
interface Beneficiary {
  id: string;
  name: string;
  number: string;
}

@Component({
  selector: 'app-transfer-internal-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, // Añadimos esto a los imports
  ],
  templateUrl: './transfer-internal-page.html',
  styleUrls: ['./transfer-internal-page.scss'],
})
export class TransferInternalPage implements OnInit {
  public transferForm: FormGroup;
  public userAccounts: UserAccount[] = [];
  public ownBeneficiaries: Beneficiary[] = [];
  public thirdPartyBeneficiaries: Beneficiary[] = [];

  // Usamos 'FormBuilder' para crear el formulario
  constructor(private fb: FormBuilder) {
    this.transferForm = this.fb.group({
      fromAccount: [null, [Validators.required]],
      toAccountType: ['own', [Validators.required]], // 'own' o 'third-party'
      toAccount: [null, [Validators.required]],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.maxLength(100)]],
    });
  }

  ngOnInit(): void {
    // --- Mock Data (Simulación) ---
    this.userAccounts = [
      { id: 'cta-1', name: 'Cuenta de Ahorros', number: '**** 7025', balance: 1250.75 },
      { id: 'cta-2', name: 'Ahorro Programado', number: '**** 1122', balance: 500.0 },
    ];

    // Cuentas del mismo usuario (para "Cuentas Propias")
    this.ownBeneficiaries = [
      ...this.userAccounts.map((acc) => ({ id: acc.id, name: acc.name, number: acc.number })),
    ];

    // Cuentas de otros (para "Terceros Mismo Banco")
    this.thirdPartyBeneficiaries = [
      { id: 'ben-1', name: 'Juan Pérez', number: '**** 5544' },
      { id: 'ben-2', name: 'María López', number: '**** 8899' },
    ];
    // --- Fin Mock Data ---

    // Hacemos que la cuenta de origen sea la primera por defecto
    if (this.userAccounts.length > 0) {
      this.transferForm.patchValue({ fromAccount: this.userAccounts[0].id });
    }
  }

  // Método para obtener los beneficiarios correctos
  get beneficiaries(): Beneficiary[] {
    const type = this.transferForm.get('toAccountType')?.value;
    return type === 'own' ? this.ownBeneficiaries : this.thirdPartyBeneficiaries;
  }

  // Se llama al cambiar el tipo de destino (propias/terceros)
  onAccountTypeChange(): void {
    // Resetea la cuenta de destino cuando cambia el tipo
    this.transferForm.get('toAccount')?.setValue(null);
  }

  onSubmit(): void {
    if (this.transferForm.valid) {
      console.log('Formulario válido. Enviando transferencia...');
      console.log(this.transferForm.value);
      // Aquí iría la llamada al servicio (this.transferService.execute(...))
      alert('¡Transferencia enviada! (Ver consola)');
      this.transferForm.reset({
        fromAccount: this.userAccounts[0].id,
        toAccountType: 'own',
      });
    } else {
      console.error('Formulario no válido.');
      // Marcar todos los campos como "tocados" para mostrar errores
      this.transferForm.markAllAsTouched();
    }
  }

  // Helpers para acceder fácil a los controles en el HTML
  get fc() {
    return this.transferForm.controls;
  }
}
