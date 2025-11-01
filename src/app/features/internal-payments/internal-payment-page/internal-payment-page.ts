import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router'; // Para leer la URL y navegar
import { switchMap } from 'rxjs/operators';
import { Observable, of } from 'rxjs'; // Para simular la carga de datos

// --- Interfaces de simulación ---
interface UserAccount {
  id: string;
  name: string;
  number: string;
  balance: number;
}
interface ProductToPay {
  id: string;
  type: 'Tarjeta de Crédito' | 'Préstamo';
  name: string;
  number: string;
  // Datos de Tarjeta
  pagoMinimo?: number;
  pagoContado?: number;
  // Datos de Préstamo
  proximaCuota?: number;
  saldoPendiente?: number;
}

@Component({
  selector: 'app-internal-payment-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe],
  templateUrl: './internal-payment-page.html',
  // Reutilizamos los estilos de formulario que ya tenemos
  styleUrls: ['./internal-payment-page.scss'],
})
export class InternalPaymentPage implements OnInit {
  public paymentForm: FormGroup;
  public userAccounts: UserAccount[] = [];
  public productToPay: ProductToPay | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute, // Inyectamos para leer la URL
    private router: Router // Inyectamos para navegar
  ) {
    this.paymentForm = this.fb.group({
      fromAccount: [null, [Validators.required]],
      paymentType: ['other', [Validators.required]], // Tipo de pago (minimo, contado, otro)
      amount: [null, [Validators.required, Validators.min(0.01)]],
    });
  }

  ngOnInit(): void {
    // 1. Cargar cuentas de origen (simulación)
    this.userAccounts = [
      { id: 'cta-1', name: 'Cuenta de Ahorros', number: '**** 7025', balance: 1250.75 },
    ];
    if (this.userAccounts.length > 0) {
      this.paymentForm.patchValue({ fromAccount: this.userAccounts[0].id });
    }

    // 2. Leer el ID del producto desde la URL
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const productId = params.get('productId');
          // 3. Simular la carga del producto (en una app real, esto sería una llamada API)
          return this.loadProductDetails(productId);
        })
      )
      .subscribe((product: ProductToPay | null) => {
        this.productToPay = product;
        // 4. Configurar el formulario basado en el producto
        this.setupFormForProduct(product);
      });

    // 5. Escuchar cambios en el tipo de pago
    this.onPaymentTypeChange();
  }

  // Simulación de carga de datos del producto
  private loadProductDetails(productId: string | null): Observable<ProductToPay | null> {
    const mockProducts: { [key: string]: ProductToPay } = {
      'tdc-1': {
        id: 'tdc-1',
        type: 'Tarjeta de Crédito',
        name: 'Tarjeta de Crédito',
        number: '**** 4590',
        pagoMinimo: 85.0,
        pagoContado: 1350.2,
      },
      'prest-1': {
        id: 'prest-1',
        type: 'Préstamo',
        name: 'Préstamo Personal',
        number: '**** 9876',
        proximaCuota: 250.0,
        saldoPendiente: 8900.0,
      },
    };
    return of(mockProducts[productId || ''] || null);
  }

  private setupFormForProduct(product: ProductToPay | null) {
    if (!product) return;

    // Seleccionar un tipo de pago por defecto
    let defaultType = 'other';
    let defaultAmount = null;

    if (product.type === 'Tarjeta de Crédito') {
      defaultType = 'minimo'; // Por defecto, pagar el mínimo
      defaultAmount = product.pagoMinimo;
    } else if (product.type === 'Préstamo') {
      defaultType = 'cuota'; // Por defecto, pagar la cuota
      defaultAmount = product.proximaCuota;
    }

    this.paymentForm.patchValue({
      paymentType: defaultType,
      amount: defaultAmount,
    });

    // Si no es "otro", deshabilitamos el monto
    if (defaultType !== 'other') {
      this.paymentForm.get('amount')?.disable();
    }
  }

  private onPaymentTypeChange(): void {
    this.paymentForm.get('paymentType')?.valueChanges.subscribe((type) => {
      const amountControl = this.paymentForm.get('amount');
      if (!this.productToPay) return;

      if (type === 'minimo') {
        amountControl?.setValue(this.productToPay.pagoMinimo);
        amountControl?.disable();
      } else if (type === 'contado') {
        amountControl?.setValue(this.productToPay.pagoContado);
        amountControl?.disable();
      } else if (type === 'cuota') {
        amountControl?.setValue(this.productToPay.proximaCuota);
        amountControl?.disable();
      } else if (type === 'capital') {
        amountControl?.setValue(null); // Abono a capital requiere monto
        amountControl?.enable();
      } else if (type === 'other') {
        amountControl?.setValue(null);
        amountControl?.enable();
      }
    });
  }

  onSubmit(): void {
    // Re-habilitamos el campo 'amount' para obtener su valor antes de enviar
    const amountValue = this.paymentForm.getRawValue().amount;

    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    console.log('--- PAGO INTERNO ENVIADO ---');
    console.log('Producto a Pagar:', this.productToPay?.id);
    console.log('Cuenta Origen:', this.paymentForm.value.fromAccount);
    console.log('Tipo:', this.paymentForm.value.paymentType);
    console.log('Monto:', amountValue);

    alert('¡Pago realizado con éxito!');
    // Navegamos de regreso a la lista de productos
    this.router.navigate(['/productos']);
  }

  goBack(): void {
    // Navegar de regreso
    this.router.navigate(['/productos']);
  }

  // Helper
  get fc() {
    return this.paymentForm.controls;
  }
}
