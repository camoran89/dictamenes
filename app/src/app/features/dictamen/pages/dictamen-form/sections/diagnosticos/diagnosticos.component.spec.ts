import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiagnosticosComponent } from './diagnosticos.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('DiagnosticosComponent', () => {
  let component: DiagnosticosComponent;
  let fixture: ComponentFixture<DiagnosticosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiagnosticosComponent, HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DiagnosticosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
