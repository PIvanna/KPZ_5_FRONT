import { Component, inject } from '@angular/core';
import { TestService } from '../test-service';

@Component({
  selector: 'app-test-component',
  imports: [],
  templateUrl: './test-component.html',
  styleUrl: './test-component.scss',
})
export class TestComponent {
  testService = inject(TestService);

  constructor() {
    console.log('TestComponent initialized with TestService');
  }
}
