import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApipracComponent } from './apiprac.component';

describe('ApipracComponent', () => {
  let component: ApipracComponent;
  let fixture: ComponentFixture<ApipracComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApipracComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApipracComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
