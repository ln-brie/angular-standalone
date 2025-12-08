import { Injectable } from '@angular/core';
import { Message } from '../models/message';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChatMessageService {
  private subject = new Subject<Message>()

  sendMessage(msg: Message) {
    this.subject.next(msg)
  }

  getMessage() {
    return this.subject
  }

}
