import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager sample with azure service
 */
export class Azure extends SampleBase<{},{}> {

    private hostUrl: string = "https://azure-service.syncfusion.com/";
    public render(): JSX.Element {
        return(
            <div>
                <div className="control-section">
                    <FileManagerComponent id="azure-file" ajaxSettings = {{
                        url: this.hostUrl + 'api/AzureFileManager/AzureFileOperations',
                        getImageUrl: this.hostUrl + 'api/AzureFileManager/AzureGetImage',
                        uploadUrl: this.hostUrl + 'api/AzureFileManager/AzureUpload',
                        downloadUrl: this.hostUrl + 'api/AzureFileManager/AzureDownload'
                    }}
                    toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'Selection', 'View', 'Details']}}
                    contextMenuSettings={{
                        file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
                        layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', '|', 'Details', '|', 'SelectAll'],
                        visible: true
                    }}>
                    <Inject services={[ NavigationPane, DetailsView, Toolbar]} />
                    </FileManagerComponent>
                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Azure />);