import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RateFormPageComponent } from './rate-form-page.component';

describe('RateFormPageComponent', () => {
  let component: RateFormPageComponent;
  let fixture: ComponentFixture<RateFormPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RateFormPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RateFormPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
