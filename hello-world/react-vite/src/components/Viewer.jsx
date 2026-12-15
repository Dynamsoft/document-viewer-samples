import { useEffect } from 'react'
import { DDV } from 'dynamsoft-document-viewer'
import { AnnotationPlugin } from "dynamsoft-document-viewer/annotation"
import { FormPlugin } from "dynamsoft-document-viewer/form"
import "dynamsoft-document-viewer/dist/ddv.css"
import "./Viewer.css"
export default function Viewer() {
  const init = async () => {
    DDV.on('error', (e) => {
      alert(e.message)
    })

    // Public trial license which is valid for 24 hours
    // You can request a 30-day trial key from https://www.dynamsoft.com/customer/license/trialLicense?product=ddv&deploymenttype=browser
    DDV.Core.license = "DLS2eyJvcmdhbml6YXRpb25JRCI6IjIwMDAwMSJ9";
    DDV.Core.engineResourcePath = "https://cdn.jsdelivr.net/npm/dynamsoft-document-viewer@latest/dist/engine";
    // Use DDV Plugin
    // DDV.use registers plugins; it is not a React hook.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    DDV.use(AnnotationPlugin);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    DDV.use(FormPlugin);
    // Preload DDV Resource
    await DDV.Core.init();

    new DDV.EditViewer({
      container: 'container'
    });
  }

  useEffect(() => {
    init();

    return () => {
      DDV.unload();
    }
  }, [])

  return (
    <div id="container"></div>
  )
}
