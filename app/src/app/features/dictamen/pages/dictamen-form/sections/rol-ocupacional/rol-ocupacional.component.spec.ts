import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RolOcupacionalComponent } from './rol-ocupacional.component';

describe('RolOcupacionalComponent', () => {
  let component: RolOcupacionalComponent;
  let fixture: ComponentFixture<RolOcupacionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RolOcupacionalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RolOcupacionalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
