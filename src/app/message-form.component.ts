
import { ChangeDetectionStrategy, Component, output, input, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Message } from './message.model';

@Component({
  selector: 'app-message-form',
  templateUrl: './message-form.component.html',
  styleUrls: ['./message-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class MessageFormComponent {
  message = input<Message | null>(null);
  save = output<{ text: string }>();
  cancel = output<void>();

  text = signal('');

  constructor() {
    effect(() => {
      const currentMessage = this.message();
      this.text.set(currentMessage?.text ?? '');
    });
  }

  onSubmit(): void {
    this.save.emit({ text: this.text() });
    this.text.set('');
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
