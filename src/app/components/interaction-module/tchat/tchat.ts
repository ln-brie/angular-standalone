import { Component } from '@angular/core';
import { ParticipantComponent } from '../participant/participant';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-tchat',
  imports: [ParticipantComponent, FormsModule],
  templateUrl: './tchat.html',
  styleUrl: './tchat.css',
})
export class TchatComponent {
  participants : string[] = []
  nom = ''

  addParticipant(form : NgForm) {
    this.nom = form.value['nom']
    this.participants.push(this.nom)
    this.nom = ''

    console.log(this.participants);
  }


}
