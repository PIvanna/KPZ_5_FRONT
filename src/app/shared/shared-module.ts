import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestPipePipe } from '../test-pipe-pipe';
import { TestDirective } from '../test-directive';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TestPipePipe,
    TestDirective
  ],
  exports: [
    TestPipePipe,
    TestDirective
  ]
})
export class SharedModule { }
