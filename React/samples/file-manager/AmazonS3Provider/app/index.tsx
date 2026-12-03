import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, ContextMenu } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager sample with Amazon S3 file provider service
 */
export class AmazonS3Provider extends SampleBase<{},{}> {

    private hostUrl: string = "https://amazon-service.syncfusion.com/api/AmazonS3Provider/";
    public render(): JSX.Element {
        return(
            <div>
                <div className="control-section">
                    <FileManagerComponent id="filemanager" ajaxSettings = {{
                             url: this.hostUrl +'AmazonS3FileOperations',
                             getImageUrl: this.hostUrl + 'AmazonS3GetImage',
                             uploadUrl: this.hostUrl + 'AmazonS3Upload',
                             downloadUrl: this.hostUrl + 'AmazonS3Download'
                    }} searchSettings={{allowSearchOnTyping: false}}
                    toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'Selection', 'View', 'Details']}}
                    contextMenuSettings={{
                        file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
                        layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', '|', 'Details', '|', 'SelectAll'],
                        visible: true
                    }}>
                    <Inject services={[ NavigationPane, DetailsView, Toolbar, ContextMenu]} />
                    </FileManagerComponent>
                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AmazonS3Provider />);