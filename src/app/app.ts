
import { ChangeDetectionStrategy, Component, OnInit, signal, inject } from '@angular/core';
import { Message } from './message.model';
import { MessageService } from './message.service';
import { MessageListComponent } from './message-list.component';
import { MessageFormComponent } from './message-form.component';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MessageListComponent, MessageFormComponent, CommonModule],
})
export class AppComponent implements OnInit {
  private messageService = inject(MessageService);

  messages = signal<Message[]>([]);
  selectedMessage = signal<Message | null>(null);

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(): void {
    this.messageService.getMessages().subscribe({
      next: (messages) => {
        this.messages.set(messages);
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error loading messages:', error);
      },
    });
  }

  onSave(messageData: { text: string }): void {
    const currentMessage = this.selectedMessage();
    if (currentMessage) {
      // Update existing message
      this.messageService
        .updateMessage(currentMessage.id, messageData)
        .subscribe({
          next: (updatedMessage) => {
            this.messages.update((messages) =>
              messages.map((m) => (m.id === updatedMessage.id ? updatedMessage : m))
            );
            this.selectedMessage.set(null);
          },
          error: (error: HttpErrorResponse) => {
            console.error('Error updating message:', error);
          },
        });
    } else {
      // Create new message
      this.messageService.createMessage(messageData).subscribe({
        next: (newMessage) => {
          this.messages.update((messages) => [...messages, newMessage]);
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error creating message:', error);
        },
      });
    }
  }

  onEdit(message: Message): void {
    this.selectedMessage.set(message);
  }

  onCancelEdit(): void {
    this.selectedMessage.set(null);
  }

  onDelete(message: Message): void {
    this.messageService.deleteMessage(message.id).subscribe({
      next: () => {
        this.messages.update((messages) =>
          messages.filter((m) => m.id !== message.id)
        );
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error deleting message:', error);
      },
    });
  }
}
