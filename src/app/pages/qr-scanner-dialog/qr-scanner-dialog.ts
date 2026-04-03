import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Html5Qrcode } from 'html5-qrcode';

@Component({
  selector: 'app-qr-scanner-dialog',
  standalone: false,
  templateUrl: './qr-scanner-dialog.html',
  styleUrl: './qr-scanner-dialog.css',
})
export class QrScannerDialog  implements AfterViewInit {

  private html5QrCode!: Html5Qrcode;
  private currentCameraId!: string;

  scanning = false;

  constructor(private dialogRef: MatDialogRef<QrScannerDialog>) {}

  async ngAfterViewInit(): Promise<void> {

    await new Promise(resolve => requestAnimationFrame(resolve));

    this.html5QrCode = new Html5Qrcode("reader");

    try {
      const devices = await Html5Qrcode.getCameras();

      if (devices && devices.length) {

        const backCamera = devices.find(d =>
          d.label.toLowerCase().includes('back')
        );

        this.currentCameraId = backCamera
          ? backCamera.id
          : devices[0].id;

        await this.startScanner();
      }

    } catch (err) {
      console.error('Error accediendo a la cámara:', err);
    }
  }

  private async startScanner() {

    this.scanning = true;

    await this.html5QrCode.start(
      this.currentCameraId,
      {
        fps: 10,
        aspectRatio: 1
      },
      async (decodedText) => {
          console.log("Escaneado")
          await this.close();
          this.dialogRef.close(decodedText);
      },
      (errorMessage) => {
      }
    );
  }

  async switchCamera() {
    const devices = await Html5Qrcode.getCameras();

    if (devices.length > 1) {
      const nextCamera = devices.find(d => d.id !== this.currentCameraId);
      if (nextCamera) {
        await this.html5QrCode.stop();
        this.currentCameraId = nextCamera.id;
        await this.startScanner();
      }
    }
  }

  async close() {
    if (this.html5QrCode && this.scanning) {
      await this.html5QrCode.stop();
      await this.html5QrCode.clear();
    }
    this.dialogRef.close();
  }

  
}
