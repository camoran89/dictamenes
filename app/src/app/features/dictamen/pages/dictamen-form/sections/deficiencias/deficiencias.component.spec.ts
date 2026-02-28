import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeficienciasComponent } from './deficiencias.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('DeficienciasComponent', () => {
  let component: DeficienciasComponent;
  let fixture: ComponentFixture<DeficienciasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeficienciasComponent, HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DeficienciasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
