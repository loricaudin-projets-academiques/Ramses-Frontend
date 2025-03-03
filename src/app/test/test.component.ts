import { Component } from '@angular/core';
import {CommonComponentComponent} from "@shared/components/common-component/common-component.component";
import {AbstractComponent} from "@shared/components/common-component/abstract/abstract.component";

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [
    CommonComponentComponent
  ],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css'
})
export class TestComponent extends AbstractComponent{

}
