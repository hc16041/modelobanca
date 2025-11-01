import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Colector, ColectorState } from '../colector-state';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-step-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step-select.html',
  styleUrls: ['./step-select.scss'],
})
export class StepSelect {
  public searchTerm: string = '';
  public favorites: Colector[] = [
    { id: 'anda', name: 'ANDA', category: 'Agua', icon: '💧', npeLabel: 'NPE' },
    { id: 'aes', name: 'AES El Salvador', category: 'Electricidad', icon: '⚡', npeLabel: 'NIC' },
  ];
  public categories: { name: string; icon: string; colectores: Colector[] }[] = [
    {
      name: 'Electricidad',
      icon: '⚡',
      colectores: [
        {
          id: 'aes',
          name: 'AES El Salvador',
          category: 'Electricidad',
          icon: '⚡',
          npeLabel: 'NIC',
        },
        { id: 'delsur', name: 'DELSUR', category: 'Electricidad', icon: '⚡', npeLabel: 'NIS' },
      ],
    },
    {
      name: 'Agua Potable',
      icon: '💧',
      colectores: [{ id: 'anda', name: 'ANDA', category: 'Agua', icon: '💧', npeLabel: 'NPE' }],
    },
    {
      name: 'Telefonía y Cable',
      icon: '📱',
      colectores: [
        {
          id: 'tigo',
          name: 'Tigo Residencial',
          category: 'Telefonía',
          icon: '📱',
          npeLabel: 'Código de Cliente',
        },
        {
          id: 'claro',
          name: 'Claro Hogar',
          category: 'Telefonía',
          icon: '📱',
          npeLabel: 'Número de Contrato',
        },
      ],
    },
    // ... más categorías
  ];

  constructor(private stateService: ColectorState) {}

  selectColector(colector: Colector) {
    console.log('Colector seleccionado:', colector.name);
    // Le pasa el colector al servicio y avanza al siguiente paso
    this.stateService.setColector(colector);
  }

  // Aquí iría la lógica de búsqueda para 'searchTerm'
}
