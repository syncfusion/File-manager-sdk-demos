import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, Virtualization } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager virtualization feature sample
 */
const VirtualizationSample = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    let hostUrl: string = "https://physical-service.syncfusion.com/";
    const onBeforeSend = (args) => {
        args.ajaxSettings.beforeSend = (args) => {
            args.httpRequest.setRequestHeader('Authorization', 'FileBrowser');
        };
    }
    const beforeImageLoad = (args) => {
        args.imageUrl = args.imageUrl + '&rootName=' + 'FileBrowser';
    }
    const beforeDownload = (args) => {
        args.data.rootFolderName = 'FileBrowser';
    }
    return(
        <div>
            <div className="control-section">
                <FileManagerComponent id="filemanager" ajaxSettings={{url: hostUrl + "api/Virtualization/FileOperations", getImageUrl: hostUrl + "api/Virtualization/GetImage", uploadUrl: hostUrl + 'api/Virtualization/Upload', downloadUrl: hostUrl + 'api/Virtualization/Download'}} toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'View', 'Details']}} contextMenuSettings={{file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'], layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', '|', 'Details', '|', 'SelectAll'], visible: true }} view={"Details"} enableVirtualization={true} beforeSend={onBeforeSend.bind(this)} beforeImageLoad={beforeImageLoad.bind(this)} beforeDownload={beforeDownload.bind(this)}>
                    <Inject services={[ NavigationPane, DetailsView, Toolbar, Virtualization]} />
                </FileManagerComponent>
            </div>
        </div>
    );
}
export default VirtualizationSample;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<VirtualizationSample />);