import { Component, OnInit } from '@angular/core';
import { Ipass } from '../../model/pass';
import { PassengerService } from '../../service/passenger.service';

@Component({
  selector: 'app-passenger-dashbord',
  templateUrl: './passenger-dashbord.component.html',
  styleUrls: ['./passenger-dashbord.component.scss']
})
export class PassengerDashbordComponent implements OnInit {

  passarry:Array<Ipass> =[]
  checkingpass!:number

  constructor(private _passservise:PassengerService) { }

  ngOnInit(): void {
    this._passservise.fetchdata()
    .subscribe(res=>{
      this.passarry=res
    })
  }

  get getcheckingcount(){
   return this.checkingpass=this.passarry.filter(t=>t.checkedIn).length
  }

}
