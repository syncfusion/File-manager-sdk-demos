import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, Toolbar } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager API sample
 */
export class Default extends SampleBase<{},{}> {

    private hostUrl: string = "https://physical-service.syncfusion.com/";
    public fmObj: FileManagerComponent;

    public render(): JSX.Element {
        return(
            <div>
                <div className="control-section">
                    <FileManagerComponent id="api_filemanager" ref={(scope) => { this.fmObj = scope; }}
                        ajaxSettings={{
                            downloadUrl: this.hostUrl + 'api/FileManagerAccess/Download',
                            getImageUrl: this.hostUrl + 'api/FileManagerAccess/GetImage',
                            uploadUrl: this.hostUrl + 'api/FileManagerAccess/Upload',
                            url: this.hostUrl + 'api/FileManagerAccess/FileOperations'
                        }}
                        toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'Selection', 'View', 'Details']}}
                        uploadSettings={{ directoryUpload: true }}>
                        <Inject services={[ NavigationPane, Toolbar]} />
                    </FileManagerComponent>
                </div>
                
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);