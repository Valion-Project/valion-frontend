import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QrScaner } from './qr-scanner';

describe('QrScaner', () => {
  let component: QrScaner;
  let fixture: ComponentFixture<QrScaner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QrScaner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrScaner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
