import { Component, Input, Output, EventEmitter, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AvatarComponent } from '../atoms/avatar.component';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: any;
}

@Component({
  selector: 'ou-chat-interface',
  standalone: true,
  imports: [CommonModule, FormsModule, AvatarComponent],
  template: `
    <div class="chat-container">
      <!-- Messages Area -->
      <div class="messages-area" #messagesContainer>
        @if (messages().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 class="empty-title">{{ emptyTitle }}</h3>
            <p class="empty-description">{{ emptyDescription }}</p>

            @if (suggestedPrompts.length > 0) {
              <div class="suggested-prompts">
                <p class="prompts-label">Try asking:</p>
                @for (prompt of suggestedPrompts; track prompt) {
                  <button class="prompt-chip" (click)="sendSuggested(prompt)">
                    {{ prompt }}
                  </button>
                }
              </div>
            }
          </div>
        } @else {
          <div class="messages-list">
            @for (message of messages(); track message.id) {
              <div class="message" [class.user-message]="message.role === 'user'" [class.assistant-message]="message.role === 'assistant'">
                <div class="message-avatar">
                  @if (message.role === 'assistant') {
                    <div class="bot-avatar">
                      <svg fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                        <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                      </svg>
                    </div>
                  } @else {
                    <ou-avatar [name]="'Demo User'" size="sm"></ou-avatar>
                  }
                </div>

                <div class="message-content">
                  <div class="message-header">
                    <span class="message-author">{{ message.role === 'user' ? 'You' : 'OU Transcript AI' }}</span>
                    <span class="message-time">{{ formatTime(message.timestamp) }}</span>
                  </div>
                  <div class="message-text">{{ message.content }}</div>
                </div>
              </div>
            }

            @if (isTyping()) {
              <div class="message assistant-message">
                <div class="message-avatar">
                  <div class="bot-avatar">
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                      <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                    </svg>
                  </div>
                </div>
                <div class="message-content">
                  <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            }
          </div>
        }
      </div>

      <!-- Input Area -->
      <div class="input-area">
        <form (submit)="sendMessage($event)" class="input-form">
          <textarea
            [(ngModel)]="inputText"
            name="message"
            placeholder="{{ placeholder }}"
            class="message-input"
            rows="1"
            (keydown.enter)="handleEnter($event)"
            (input)="autoResize($event)"
            #messageInput
          ></textarea>

          <button
            type="submit"
            class="send-button"
            [disabled]="!inputText.trim() || isTyping()"
            [attr.aria-label]="'Send message'"
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>

        <p class="input-hint">Press Enter to send, Shift + Enter for new line</p>
      </div>
    </div>
  `,
  styles: [`
    .chat-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #FFFFFF;
      border-radius: 0.75rem;
      overflow: hidden;
    }

    .messages-area {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      text-align: center;
      padding: 2rem;
    }

    .empty-icon {
      width: 4rem;
      height: 4rem;
      background-color: #FEF9F9;
      border-radius: 9999px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .empty-icon svg {
      width: 2rem;
      height: 2rem;
      color: #841617;
    }

    .empty-title {
      font-family: 'Inter Tight', sans-serif;
      font-size: 1.5rem;
      font-weight: 600;
      color: #000000;
      margin: 0 0 0.5rem 0;
    }

    .empty-description {
      font-size: 1rem;
      color: #323232;
      opacity: 0.7;
      margin: 0 0 2rem 0;
      max-width: 28rem;
    }

    .suggested-prompts {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      width: 100%;
      max-width: 32rem;
    }

    .prompts-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #323232;
      margin: 0 0 0.5rem 0;
      text-align: left;
    }

    .prompt-chip {
      padding: 0.75rem 1rem;
      background: #FEF9F9;
      border: 1px solid #FADEDE;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      color: #841617;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      text-align: left;
    }

    .prompt-chip:hover {
      background: #FADEDE;
      transform: translateY(-2px);
      box-shadow: 0 4px 6px -1px rgb(132 22 23 / 0.1);
    }

    .messages-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .message {
      display: flex;
      gap: 0.75rem;
      animation: message-in 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @keyframes message-in {
      from {
        opacity: 0;
        transform: translateY(0.5rem);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .message-avatar {
      flex-shrink: 0;
    }

    .bot-avatar {
      width: 2rem;
      height: 2rem;
      background: linear-gradient(135deg, #841617 0%, #6b1213 100%);
      border-radius: 9999px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .bot-avatar svg {
      width: 1.25rem;
      height: 1.25rem;
      color: #FFFFFF;
    }

    .message-content {
      flex: 1;
      min-width: 0;
    }

    .message-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.25rem;
    }

    .message-author {
      font-size: 0.875rem;
      font-weight: 600;
      color: #000000;
    }

    .message-time {
      font-size: 0.75rem;
      color: #323232;
      opacity: 0.5;
    }

    .message-text {
      font-size: 0.9375rem;
      line-height: 1.6;
      color: #323232;
      white-space: pre-wrap;
      word-wrap: break-word;
    }

    .assistant-message .message-text {
      padding: 0.75rem 1rem;
      background: #F9FAFB;
      border-radius: 0.5rem;
      border: 1px solid #E5E7EB;
    }

    .typing-indicator {
      display: flex;
      gap: 0.375rem;
      padding: 0.75rem 1rem;
      background: #F9FAFB;
      border-radius: 0.5rem;
      border: 1px solid #E5E7EB;
      width: fit-content;
    }

    .typing-indicator span {
      width: 0.5rem;
      height: 0.5rem;
      background: #841617;
      border-radius: 9999px;
      animation: typing 1.4s infinite;
    }

    .typing-indicator span:nth-child(2) {
      animation-delay: 0.2s;
    }

    .typing-indicator span:nth-child(3) {
      animation-delay: 0.4s;
    }

    @keyframes typing {
      0%, 60%, 100% {
        opacity: 0.3;
        transform: translateY(0);
      }
      30% {
        opacity: 1;
        transform: translateY(-0.25rem);
      }
    }

    .input-area {
      padding: 1rem;
      border-top: 1px solid #E5E7EB;
      background: #FFFFFF;
    }

    .input-form {
      display: flex;
      gap: 0.75rem;
      align-items: flex-end;
    }

    .message-input {
      flex: 1;
      min-height: 2.75rem;
      max-height: 10rem;
      padding: 0.75rem 1rem;
      font-family: 'Inter', sans-serif;
      font-size: 0.9375rem;
      line-height: 1.5;
      color: #000000;
      background: #F9FAFB;
      border: 1px solid #E5E7EB;
      border-radius: 0.5rem;
      resize: none;
      overflow-y: auto;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .message-input:focus {
      outline: none;
      border-color: #841617;
      background: #FFFFFF;
      box-shadow: 0 0 0 3px rgba(132, 22, 23, 0.1);
    }

    .message-input::placeholder {
      color: #9CA3AF;
    }

    .send-button {
      width: 2.75rem;
      height: 2.75rem;
      background: #841617;
      border: none;
      border-radius: 0.5rem;
      color: #FFFFFF;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      flex-shrink: 0;
    }

    .send-button:hover:not(:disabled) {
      background: #6b1213;
      transform: translateY(-2px);
      box-shadow: 0 4px 6px -1px rgba(132, 22, 23, 0.3);
    }

    .send-button:active:not(:disabled) {
      transform: translateY(0);
    }

    .send-button:disabled {
      background: #D1D5DB;
      cursor: not-allowed;
    }

    .send-button svg {
      width: 1.25rem;
      height: 1.25rem;
    }

    .input-hint {
      font-size: 0.75rem;
      color: #9CA3AF;
      margin: 0.5rem 0 0 0;
      text-align: center;
    }
  `]
})
export class ChatInterfaceComponent {
  @Input() emptyTitle = 'Start a conversation';
  @Input() emptyDescription = 'Ask questions about transcripts, request analysis, or explore your data';
  @Input() placeholder = 'Type your message...';
  @Input() suggestedPrompts: string[] = [];

  @Output() messageSent = new EventEmitter<string>();

  messages = signal<ChatMessage[]>([]);
  inputText = '';
  isTyping = signal(false);

  constructor() {
    // Auto-scroll to bottom when new messages arrive
    effect(() => {
      const msgs = this.messages();
      if (msgs.length > 0) {
        setTimeout(() => this.scrollToBottom(), 100);
      }
    });
  }

  sendMessage(event: Event) {
    event.preventDefault();
    const text = this.inputText.trim();

    if (!text || this.isTyping()) return;

    this.addMessage('user', text);
    this.inputText = '';
    this.messageSent.emit(text);
  }

  sendSuggested(prompt: string) {
    this.inputText = prompt;
    const fakeEvent = new Event('submit');
    this.sendMessage(fakeEvent);
  }

  addMessage(role: 'user' | 'assistant', content: string) {
    const message: ChatMessage = {
      id: Date.now().toString(),
      role,
      content,
      timestamp: new Date()
    };

    this.messages.update(msgs => [...msgs, message]);
  }

  handleEnter(event: Event) {
    const keyEvent = event as KeyboardEvent;
    if (keyEvent.key === 'Enter' && !keyEvent.shiftKey) {
      keyEvent.preventDefault();
      const fakeEvent = new Event('submit');
      this.sendMessage(fakeEvent);
    }
  }

  autoResize(event: Event) {
    const textarea = event.target as HTMLTextAreaElement;
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  private scrollToBottom() {
    const container = document.querySelector('.messages-area');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  // Public method to add assistant responses
  addAssistantMessage(content: string) {
    this.addMessage('assistant', content);
  }

  // Public method to show typing indicator
  setTyping(typing: boolean) {
    this.isTyping.set(typing);
  }
}
