import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, Sidebar],
  templateUrl: './layout.html',
  styleUrls: ['./layout.scss'],
})
export class Layout {}
