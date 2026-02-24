import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewRow } from './preview-row';

describe('PreviewRow', () => {
  let component: PreviewRow;
  let fixture: ComponentFixture<PreviewRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewRow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
