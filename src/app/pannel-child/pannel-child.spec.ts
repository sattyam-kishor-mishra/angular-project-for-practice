import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PannelChild } from './pannel-child';

describe('PannelChild', () => {
  let component: PannelChild;
  let fixture: ComponentFixture<PannelChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PannelChild],
    }).compileComponents();

    fixture = TestBed.createComponent(PannelChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
