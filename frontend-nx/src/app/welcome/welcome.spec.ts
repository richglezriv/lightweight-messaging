import { TestBed } from '@angular/core/testing';
import { Welcome } from './welcome';

describe('Welcome', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Welcome],
    }).compileComponents();
  });

  it('should introduce the messaging application', () => {
    const fixture = TestBed.createComponent(Welcome);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Conversation,without the noise.',
    );
    expect(compiled.querySelectorAll('.feature')).toHaveLength(3);
    expect(
      compiled.querySelector('.welcome__visual')?.getAttribute('aria-label'),
    ).toBe('Messaging preview');
  });
});
