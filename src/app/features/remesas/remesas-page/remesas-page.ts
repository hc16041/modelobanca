import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common'; // Para CurrencyPipe
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// --- Interfaces de Simulación ---
interface UserAccount {
  id: string;
  name: string;
  number: string;
  balance: number;
}
interface Remesadora {
  id: string;
  name: string;
}
interface RemesaDetails {
  monto: number;
  moneda: string;
  remitente: string;
  ciudadOrigen: string;
}

@Component({
  selector: 'app-remesas-page',
  standalone: true,
  imports: [
    CommonModule, // Necesario para pipes como CurrencyPipe
    ReactiveFormsModule, // Para formularios reactivos
  ],
  templateUrl: './remesas-page.html',
  // Reutilizamos el mismo SCSS de los otros formularios
  styleUrls: [
    '../../transfers/transfer-internal-page/transfer-internal-page.scss',
    './remesas-page.scss',
  ],
})
export class RemesasPage implements OnInit {
  public formStep: number = 1; // 1 = Formulario, 2 = Confirmación
  public remesaForm: FormGroup;
  public userAccounts: UserAccount[] = [];
  public remesadoras: Remesadora[] = [];

  public isConsulting: boolean = false;
  public consultaError: string | null = null;
  public remesaDetails: RemesaDetails | null = null;

  constructor(private fb: FormBuilder, private router: Router) {
    this.remesaForm = this.fb.group({
      remesadora: [null, [Validators.required]],
      codigoRemesa: ['', [Validators.required, Validators.minLength(8)]],
      toAccount: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {
    // --- Simulación de Carga de Datos ---
    this.userAccounts = [
      { id: 'cta-1', name: 'Cuenta de Ahorros', number: '**** 7025', balance: 1250.75 },
    ];
    this.remesadoras = [
      { id: 'wu', name: 'Western Union' },
      { id: 'mg', name: 'MoneyGram' },
      { id: 'ria', name: 'Ria Money Transfer' },
      { id: 'otra', name: 'Otra Remesadora' },
    ];
    // --- Fin Simulación ---

    // Pre-seleccionar valores por defecto
    if (this.userAccounts.length > 0) {
      this.remesaForm.patchValue({ toAccount: this.userAccounts[0].id });
    }
    if (this.remesadoras.length > 0) {
      this.remesaForm.patchValue({ remesadora: this.remesadoras[0].id });
    }
  }

  // Helper para acceder a los controles del formulario en el HTML
  get fc() {
    return this.remesaForm.controls;
  }

  /**
   * Paso 1: Se llama al hacer clic en "Consultar Remesa"
   */
  onConsultar(): void {
    if (this.remesaForm.invalid) {
      this.remesaForm.markAllAsTouched();
      return;
    }

    this.isConsulting = true;
    this.consultaError = null;
    this.remesaDetails = null;

    console.log('Consultando remesa:', this.remesaForm.value);

    // --- Simulación de llamada API ---
    setTimeout(() => {
      this.isConsulting = false;

      // Simulación de éxito
      if (this.remesaForm.value.codigoRemesa.includes('123')) {
        this.remesaDetails = {
          monto: 250.0,
          moneda: 'USD',
          remitente: 'Juan Sánchez',
          ciudadOrigen: 'Los Ángeles, CA',
        };
        this.formStep = 2; // Avanza al paso de confirmación
      } else {
        // Simulación de error
        this.consultaError = 'No se encontró la remesa. Verifica el código o la remesadora.';
      }
    }, 1500); // Simula 1.5 segundos de espera
  }

  /**
   * Paso 2: Se llama al hacer clic en "Confirmar Abono"
   */
  onConfirmarAbono(): void {
    if (!this.remesaDetails) return;

    console.log('Confirmando abono de:', this.remesaDetails.monto);

    // --- Simulación de API de Abono ---
    alert('¡Remesa abonada con éxito a tu cuenta!');
    this.router.navigate(['/inicio']); // Regresa al inicio
  }

  /**
   * Se usa en el Paso 2 para volver al Paso 1
   */
  goBack(): void {
    this.formStep = 1;
    this.remesaDetails = null;
    this.consultaError = null;
  }
}
