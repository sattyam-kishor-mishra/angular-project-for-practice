import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PannelComponent } from './pannel';

describe('Pannel', () => {
  let component: PannelComponent;
  let fixture: ComponentFixture<PannelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PannelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PannelComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
