import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { updateSampleSection } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, Toolbar } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager API sample
 */
const Default = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    let hostUrl: string = "https://physical-service.syncfusion.com/";
    
    return(
        <div>
            <div className="control-section">
                <FileManagerComponent id="api_filemanager"
                    ajaxSettings={{
                        downloadUrl: hostUrl + 'api/FileManagerAccess/Download',
                        getImageUrl: hostUrl + 'api/FileManagerAccess/GetImage',
                        uploadUrl: hostUrl + 'api/FileManagerAccess/Upload',
                        url: hostUrl + 'api/FileManagerAccess/FileOperations'
                    }}
                    toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'Selection', 'View', 'Details']}}
                    uploadSettings={{ directoryUpload: true }}>
                    <Inject services={[NavigationPane, Toolbar]} />
                </FileManagerComponent>
            </div>
        </div>
    );
}
export default Default;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);