import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, Toolbar, DetailsView } from '@syncfusion/ej2-react-filemanager';


/**
 * File Manager custom thumbnail sample
 */
const CustomThumbnail = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    let hostUrl: string = "https://physical-service.syncfusion.com/";
    return(
        <div>
            <div className="control-section">
                <FileManagerComponent id="Thumbnail_filemanager" ajaxSettings = {{url: hostUrl + "api/FileManager/FileOperations", getImageUrl: hostUrl + "api/FileManager/GetImage", uploadUrl: hostUrl + 'api/FileManager/Upload', downloadUrl: hostUrl + 'api/FileManager/Download'}} toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'Selection', 'View', 'Details']}} contextMenuSettings={{file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'], layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', '|', 'Details', '|', 'SelectAll'], visible: true }} view={"LargeIcons"} showThumbnail = {false}>
                    <Inject services={[ NavigationPane, Toolbar, DetailsView]} />
                </FileManagerComponent>
            </div>
        </div>
    );
}
export default CustomThumbnail;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CustomThumbnail />);