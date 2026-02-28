import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DictamenDetailComponent } from './dictamen-detail.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('DictamenDetailComponent', () => {
  let component: DictamenDetailComponent;
  let fixture: ComponentFixture<DictamenDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictamenDetailComponent, HttpClientTestingModule],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '1',
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DictamenDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
