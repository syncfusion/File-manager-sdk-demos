import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, ToolbarItemsDirective, ToolbarItemDirective } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager sequential upload sample
 */
export class SequentialUpload extends SampleBase<{}, {}> {
    public fmObj: FileManagerComponent;
    private hostUrl: string = 'https://physical-service.syncfusion.com/';

    public render(): JSX.Element {
        return (
            <div>
                <div className="control-section">
                    <FileManagerComponent id="file-sequential" ref={(scope) => { this.fmObj = scope; }} ajaxSettings={{
                        url: this.hostUrl + 'api/FileManager/FileOperations',
                        getImageUrl: this.hostUrl + 'api/FileManager/GetImage',
                        uploadUrl: this.hostUrl + 'api/FileManager/Upload',
                        downloadUrl: this.hostUrl + 'api/FileManager/Download'
                    }}
                        uploadSettings={{ sequentialUpload: true, directoryUpload: true }}>
                        <ToolbarItemsDirective>
                            <ToolbarItemDirective name="NewFolder" />
                            <ToolbarItemDirective name="Upload" />
                            <ToolbarItemDirective name="SortBy" />
                            <ToolbarItemDirective name="Refresh" />
                            <ToolbarItemDirective name="Cut" />
                            <ToolbarItemDirective name="Copy" />
                            <ToolbarItemDirective name="Paste" />
                            <ToolbarItemDirective name="Delete" />
                            <ToolbarItemDirective name="Download" />
                            <ToolbarItemDirective name="Rename" />
                            <ToolbarItemDirective name="Selection" />
                            <ToolbarItemDirective name="View" />
                            <ToolbarItemDirective name="Details" />
                        </ToolbarItemsDirective>
                        <Inject services={[NavigationPane, DetailsView, Toolbar]} />
                    </FileManagerComponent>
                </div>


            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SequentialUpload />);