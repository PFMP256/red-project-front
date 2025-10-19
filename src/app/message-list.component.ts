
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Message } from './message.model';

@Component({
  selector: 'app-message-list',
  templateUrl: './message-list.component.html',
  styleUrls: ['./message-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageListComponent {
  messages = input.required<Message[]>();
  selectedMessage = input<Message | null>();

  edit = output<Message>();
  delete = output<Message>();

  onEdit(message: Message): void {
    this.edit.emit(message);
  }

  onDelete(message: Message): void {
    this.delete.emit(message);
  }
}
