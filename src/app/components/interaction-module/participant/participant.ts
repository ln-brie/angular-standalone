import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Message } from '../../../models/message';
import { ChatMessageService } from '../../../services/chat-message';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-participant',
  imports: [FormsModule],
  templateUrl: './participant.html',
  styleUrl: './participant.css',
})
export class ParticipantComponent implements OnInit, OnDestroy{

  subscription! : Subscription
  messages: Message[] = []
  @Input() participant = ''
  outmsg : Message = {}

  constructor(private cms : ChatMessageService) {}
  ngOnInit(): void {
    this.subscription = this.cms.getMessage().subscribe(msg => {
      if (msg.participant != this.participant) {
        this.messages.push(msg)
      }
    })
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }

  send(form: NgForm) {
    this.outmsg.participant = this.participant
    this.cms.sendMessage(this.outmsg)
  }


}
