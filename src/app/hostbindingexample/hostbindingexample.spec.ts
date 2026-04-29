import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hostbindingexample } from './hostbindingexample';

describe('Hostbindingexample', () => {
  let component: Hostbindingexample;
  let fixture: ComponentFixture<Hostbindingexample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hostbindingexample],
    }).compileComponents();

    fixture = TestBed.createComponent(Hostbindingexample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
