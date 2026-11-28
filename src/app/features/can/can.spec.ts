import { TestBed } from '@angular/core/testing';
import { Can } from './can';
import { ALL_FLAVORS } from '../../core/data/site-content';

describe('Can', () => {
  it('applies flavor colors and an accessible label', async () => {
    const fixture = TestBed.createComponent(Can);
    const flavor = ALL_FLAVORS.find((f) => f.id === 'blueberry')!;
    fixture.componentRef.setInput('flavor', flavor);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.style.getPropertyValue('--c')).toBe(flavor.color);
    expect(host.getAttribute('aria-label')).toContain(flavor.name);
    expect(host.querySelectorAll('.label').length).toBe(2);
  });
});
