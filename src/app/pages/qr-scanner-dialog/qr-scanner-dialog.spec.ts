import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QrScannerDialog } from './qr-scanner-dialog';

describe('QrScannerDialog', () => {
  let component: QrScannerDialog;
  let fixture: ComponentFixture<QrScannerDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QrScannerDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrScannerDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
