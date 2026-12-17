import { Component, OnDestroy, OnInit } from '@angular/core';
import { DDV } from 'dynamsoft-document-viewer';
import { AnnotationPlugin } from "dynamsoft-document-viewer/annotation"
import { FormPlugin } from "dynamsoft-document-viewer/form"

// The external CSS for an Angular project should be imported via the angular.json file.
// import "dynamsoft-document-viewer/dist/ddv.css"

@Component({
  selector: 'app-viewer',
  standalone: true,
  imports: [],
  templateUrl: './viewer.component.html',
  styleUrl: './viewer.component.css'
})

export class ViewerComponent implements OnInit, OnDestroy {
  async ngOnInit() {
    DDV.on('error', (e) => {
      alert(e.message)
    })
    // Public trial license which is valid for 24 hours
    // You can request a 30-day trial key from https://www.dynamsoft.com/customer/license/trialLicense?product=ddv&deploymenttype=browser
    DDV.Core.license = 'DLS2eyJvcmdhbml6YXRpb25JRCI6IjIwMDAwMSJ9';
    DDV.Core.engineResourcePath = 'https://cdn.jsdelivr.net/npm/dynamsoft-document-viewer@latest/dist/engine';
    // Use DDV Plugin
    DDV.use(AnnotationPlugin);
    DDV.use(FormPlugin);
    // Preload DDV Resource
    await DDV.Core.init();

    const viewer = new DDV.EditViewer({
      container: 'container'
    });
  }

  ngOnDestroy() {
    DDV.unload();
  }
}
