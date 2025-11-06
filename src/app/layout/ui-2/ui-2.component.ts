import { Component } from '@angular/core';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-ui-2',
  templateUrl: './ui-2.component.html',
  styleUrl: './ui-2.component.css'
})
export class Ui2Component {

  constructor(
    private rout:Router
  ){}
gotodash(){
  this.rout.navigateByUrl('/dashboard')
}

}
