import { Injectable } from '@angular/core';
import {Reservation} from '../models/reservation';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private apiUrl = "http://localhost:3001";
  private reservations: Reservation[] = [];

  constructor(private http: HttpClient){

  }

  // constructor(){
  //   let savedReservations = localStorage.getItem("reservations");
  //   console.log("savedReservations", savedReservations);
  //   this.reservations = savedReservations? JSON.parse(savedReservations) : [];
  //   console.log("Reservation from local storage", this.reservations);
  // }

  //CRUD

  getReservations(): Observable<Reservation[]>{
    
    //return this.reservations;
    return this.http.get<Reservation[]>(this.apiUrl + "/reservations");
  }

  getReservation(id: string): Observable<Reservation>{
    //return this.reservations.find(res => res.id === id);
    return this.http.get<Reservation>(this.apiUrl + "/reservation/"+id);
  }

  addReservation(reservation: Reservation): Observable<void> {
    // reservation.id = Date.now().toString();
    // this.reservations.push(reservation);
    // console.log(this.reservations);
    //localStorage.setItem("reservations", JSON.stringify(this.reservations));
    return this.http.post<void>(this.apiUrl + "/reservation", reservation);
  }

  deleteReservation(id: string): Observable<void> {

    return this.http.delete<void>(this.apiUrl + "/reservation/"+id);
    // let index = this.reservations.findIndex(res => res.id === id);
    // this.reservations.splice(index,1);
    //localStorage.setItem("reservations", JSON.stringify(this.reservations));
  }
  updateReservation(id: string, updateReservation: Reservation): Observable<void> {
    //let index = this.reservations.findIndex(res => res.id === id);
    //this.reservations[index] = updateReservation;
    //localStorage.setItem("reservations", JSON.stringify(this.reservations));
    return this.http.put<void>(this.apiUrl + "/reservation/" + id, updateReservation);
  }
  
}
