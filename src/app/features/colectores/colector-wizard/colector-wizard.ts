import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColectorState } from '../colector-state';
import { StepSelect } from '../step-select/step-select';
import { StepForm } from '../step-form/step-form';
import { StepConfirm } from '../step-confirm/step-confirm';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-colector-wizard',
  standalone: true,
  imports: [CommonModule, StepSelect, StepForm, StepConfirm],
  templateUrl: './colector-wizard.html',
  styleUrls: ['./colector-wizard.scss'],
})
export class ColectorWizard {
  public currentStep$: Observable<number>;

  constructor(private stateService: ColectorState) {
    this.currentStep$ = this.stateService.currentStep$;
  }

  /**
   * MÉTODO PÚBLICO PARA EL TEMPLATE
   * Este método sí es accesible desde el HTML.
   */
  public resetWizard(): void {
    this.stateService.reset();
  }
}
