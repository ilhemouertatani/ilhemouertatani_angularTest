import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailResComponent } from './detail-res.component';

describe('DetailResComponent', () => {
  let component: DetailResComponent;
  let fixture: ComponentFixture<DetailResComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailResComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailResComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
