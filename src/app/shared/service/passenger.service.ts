import { Injectable } from '@angular/core';
import { Ipass } from '../model/pass';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
 passengerarry:Array<Ipass> = [{
        id: 1,
        fullname: 'Stephen',
        checkedIn: true,
        checkInDate: 1490742000000,
        children: null
    }, {
        id: 2,
        fullname: 'Rose',
        checkedIn: false,
        checkInDate: null,
        children: [{ name: 'Ted', age: 12 }, { name: 'Chloe', age: 7 }]
    }, {
        id: 3,
        fullname: 'James',
        checkedIn: true,
        checkInDate: 1491606000000,
        children: null
    }, {
        id: 4,
        fullname: 'Louise',
        checkedIn: true,
        checkInDate: 1488412800000,
        children: [{ name: 'Jessica', age: 1 }]
    }, {
        id: 5,
        fullname: 'Tina',
        checkedIn: false,
        checkInDate: null,
        children: null
    }];
  constructor() { }

  fetchdata():Observable<Ipass[]>{
    return of (this.passengerarry)
  }



  onupdatedpass(pid:Ipass):Observable<string>{
  let getindex = this.passengerarry.findIndex(t=>t.id===pid.id)
  this.passengerarry[getindex]=pid
  return of(`Passenger Added Successfully!!!`)
}

onremovepass(pid:number):Observable<string>{
  let getindex = this.passengerarry.findIndex(t=>t.id===pid)
  let rid = this.passengerarry.splice(getindex,1)
  return of(`Passenger ${rid[0].id} Successfully`)

}
}
