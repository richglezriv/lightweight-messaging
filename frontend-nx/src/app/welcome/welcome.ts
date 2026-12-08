import { Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  standalone: true,
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class Welcome {
  protected readonly features = [
    {
      title: 'Fast, by design',
      description: 'A focused experience that stays out of your way.',
    },
    {
      title: 'Your space',
      description: 'Conversations and settings live locally on your device.',
    },
    {
      title: 'Ready to connect',
      description: 'A clean foundation for the conversations that matter.',
    },
  ];
}
