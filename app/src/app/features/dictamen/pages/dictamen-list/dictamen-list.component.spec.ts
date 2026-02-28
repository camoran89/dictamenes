import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DictamenListComponent } from './dictamen-list.component';

describe('DictamenListComponent', () => {
  let component: DictamenListComponent;
  let fixture: ComponentFixture<DictamenListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictamenListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DictamenListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
