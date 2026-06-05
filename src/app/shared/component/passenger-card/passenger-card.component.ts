import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipass } from '../../model/pass';
import { PassengerService } from '../../service/passenger.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {

  @Input() passobj!:Ipass
  isineditmode:boolean=false
  @ViewChild('fullname') fullname!:ElementRef
  constructor(private _passservice:PassengerService, private _snackbar:SnackbarService) { }

  ngOnInit(): void {
  }

   onupdate(){
this.passobj.fullname = this.fullname.nativeElement.value
this._passservice.onupdatedpass(this.passobj)
.subscribe(res=>{
  this._snackbar.opensnackbar(res)
  this.isineditmode=false
})
}

onremove(){
  this._passservice.onremovepass(this.passobj.id)
  .subscribe(res=>{
    this._snackbar.opensnackbar(res)
  })
}

}
