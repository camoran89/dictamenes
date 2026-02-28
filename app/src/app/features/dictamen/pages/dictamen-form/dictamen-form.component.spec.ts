import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DictamenFormComponent } from './dictamen-form.component';

describe('DictamenFormComponent', () => {
  let component: DictamenFormComponent;
  let fixture: ComponentFixture<DictamenFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictamenFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DictamenFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
