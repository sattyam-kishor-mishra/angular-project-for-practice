import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Promisescomponent } from './promisescomponent';

describe('Promisescomponent', () => {
  let component: Promisescomponent;
  let fixture: ComponentFixture<Promisescomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Promisescomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Promisescomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
