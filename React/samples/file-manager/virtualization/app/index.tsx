import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, Virtualization } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager virtualization feature sample
 */
export class VirtualizationSample extends SampleBase<{},{}> {

    private hostUrl: string = "https://physical-service.syncfusion.com/";

    public render(): JSX.Element {
        return(
            <div>
                <div className="control-section">
                    <FileManagerComponent id="filemanager" ajaxSettings = {{
                        url: this.hostUrl + "api/Virtualization/FileOperations",
                        getImageUrl: this.hostUrl + "api/Virtualization/GetImage",
                        uploadUrl: this.hostUrl + 'api/Virtualization/Upload',
                        downloadUrl: this.hostUrl + 'api/Virtualization/Download'
                    }}
                    toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'View', 'Details']}}
                    contextMenuSettings={{
                        file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
                        layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', '|', 'Details', '|', 'SelectAll'],
                        visible: true
                    }}
                    view = {"Details"}
                    enableVirtualization = {true}>
                <Inject services={[ NavigationPane, DetailsView, Toolbar, Virtualization]} />
                    </FileManagerComponent>
                </div>
            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<VirtualizationSample />);