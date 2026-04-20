import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApipractiseComponent } from './apipractise.component';

describe('ApipractiseComponent', () => {
  let component: ApipractiseComponent;
  let fixture: ComponentFixture<ApipractiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApipractiseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApipractiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
