import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para el [(ngModel)] del filtro
import { Router } from '@angular/router';

// --- Interfaces para nuestros datos ---
interface Product {
  id: string;
  type: 'Cuenta de Ahorros' | 'Tarjeta de Crédito' | 'Préstamo';
  name: string;
  number: string;
  balance: number;
  details: any; // Aquí irían datos específicos por tipo
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  charge: number | null; // Cargos (egresos)
  credit: number | null; // Abonos (ingresos)
}

// --- Componente Principal ---
@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [
    CommonModule, // Para *ngIf, *ngFor, etc.
    FormsModule, // Para el filtro con ngModel
    CurrencyPipe, // Para formatear dinero
    DatePipe, // Para formatear fechas
  ],
  templateUrl: './products-page.html',
  styleUrls: ['./products-page.scss'],
})
export class ProductsPage implements OnInit {
  // --- Propiedades de Estado ---
  public products: Product[] = [];
  public selectedProduct: Product | null = null;
  public allTransactions: Transaction[] = []; // Todas las trans. del producto
  public filteredTransactions: Transaction[] = []; // Las que se muestran
  public searchTerm: string = '';

  constructor(private router: Router) {}

  // --- Datos Falsos (Mock Data) ---
  private mockProducts: Product[] = [
    {
      id: 'cta-1',
      type: 'Cuenta de Ahorros',
      name: 'Cuenta de Ahorros',
      number: '**** 7025',
      balance: 1250.75,
      details: { saldoFlotante: 50.0 },
    },
    {
      id: 'tdc-1',
      type: 'Tarjeta de Crédito',
      name: 'Tarjeta de Crédito',
      number: '**** 4590',
      balance: -1350.2, // Saldo deudor
      details: { pagoMinimo: 85.0, pagoContado: 1350.2, fechaLimite: '2025-11-20' },
    },
    {
      id: 'prest-1',
      type: 'Préstamo',
      name: 'Préstamo Personal',
      number: '**** 9876',
      balance: 8900.0, // Saldo pendiente
      details: { proximaCuota: 250.0, fechaPago: '2025-11-15' },
    },
  ];

  private mockTransactions: { [key: string]: Transaction[] } = {
    'cta-1': [
      { id: 't1', date: '2025-10-30', description: 'Pago Factura AES', charge: 45.5, credit: null },
      {
        id: 't2',
        date: '2025-10-29',
        description: 'Compra Supermercado',
        charge: 112.15,
        credit: null,
      },
      {
        id: 't3',
        date: '2025-10-28',
        description: 'Depósito de Cheque',
        charge: null,
        credit: 500.0,
      },
      { id: 't4', date: '2025-10-27', description: 'Retiro Cajero', charge: 60.0, credit: null },
      {
        id: 't5',
        date: '2025-10-25',
        description: 'Transferencia de Ana',
        charge: null,
        credit: 75.0,
      },
    ],
    'tdc-1': [
      {
        id: 't6',
        date: '2025-10-28',
        description: 'Restaurante El Fuego',
        charge: 85.0,
        credit: null,
      },
      { id: 't7', date: '2025-10-25', description: 'Gasolinera Uno', charge: 40.0, credit: null },
      { id: 't8', date: '2025-10-22', description: 'Netflix', charge: 15.99, credit: null },
    ],
    'prest-1': [
      {
        id: 't9',
        date: '2025-10-15',
        description: 'Pago de Cuota 10/12',
        charge: null,
        credit: 250.0,
      },
      {
        id: 't10',
        date: '2025-09-15',
        description: 'Pago de Cuota 09/12',
        charge: null,
        credit: 250.0,
      },
    ],
  };

  // --- Ciclo de Vida ---
  ngOnInit(): void {
    // Cargamos los productos
    this.products = this.mockProducts;
    // Seleccionamos el primero por defecto
    if (this.products.length > 0) {
      this.selectProduct(this.products[0]);
    }
  }

  // --- Métodos de Acción ---

  /**
   * Se llama al hacer clic en una tarjeta de producto.
   * Carga los movimientos de ese producto.
   */
  public selectProduct(product: Product): void {
    this.selectedProduct = product;
    this.searchTerm = ''; // Reseteamos la búsqueda
    this.loadTransactionsFor(product.id);
  }

  /**
   * Simula la carga de transacciones desde un servicio.
   */
  private loadTransactionsFor(productId: string): void {
    // En una app real, aquí harías una llamada HTTP
    this.allTransactions = this.mockTransactions[productId] || [];
    this.filteredTransactions = [...this.allTransactions];
  }

  /**
   * Filtra la lista de transacciones basado en el 'searchTerm'
   */
  public filterTransactions(): void {
    if (!this.searchTerm) {
      this.filteredTransactions = [...this.allTransactions];
      return;
    }

    const lowerTerm = this.searchTerm.toLowerCase();
    this.filteredTransactions = this.allTransactions.filter((tx) =>
      tx.description.toLowerCase().includes(lowerTerm)
    );
  }

  // --- Métodos de Botones (Acciones Falsas) ---
  /**
   * Navega a la página de pago de tarjeta de crédito.
   * @param event El evento de clic del mouse
   * @param productId El ID de la tarjeta a pagar
   */
  public payCard(event: MouseEvent, productId: string): void {
    // Detenemos la propagación para que no se active el clic
    // de la tarjeta (el que selecciona el producto).
    event.stopPropagation();

    console.log('Navegando a Pagar Tarjeta:', productId);
    this.router.navigate(['/productos/pago-interno', productId]);
  }

  /**
   * Navega a la página de transferencias.
   * @param event El evento de clic del mouse
   * @param productId El ID de la cuenta de origen
   */
  public transfer(event: MouseEvent, productId: string): void {
    event.stopPropagation();
    console.log('Navegando a Transferir desde:', productId);
    // (Podrías pasar el ID como QueryParam si quisieras pre-seleccionarlo)
    this.router.navigate(['/transferencias/internas']);
  }

  /**
   * Navega a la página de pago de préstamo.
   * @param event El evento de clic del mouse
   * @param productId El ID del préstamo a pagar
   */
  public payLoan(event: MouseEvent, productId: string): void {
    event.stopPropagation();
    console.log('Navegando a Abonar a Préstamo:', productId);
    this.router.navigate(['/productos/pago-interno', productId]);
  }

  public downloadStatement(): void {
    // ... (tu lógica de descarga)
    console.log('Descargando estado de cuenta para', this.selectedProduct?.name);
  }
}
