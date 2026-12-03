import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, ToolbarItemsDirective, ToolbarItemDirective } from '@syncfusion/ej2-react-filemanager';

/**
 * File Manager sequential upload sample
 */
const SequentialUpload = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    let fmObj = useRef<FileManagerComponent>(null);
    let hostUrl: string = "https://physical-service.syncfusion.com/";

    return (
        <div>
            <div className="control-section">
                <FileManagerComponent id="file-sequential" ref={fmObj} ajaxSettings={{
                    url: hostUrl + "api/FileManager/FileOperations",
                    getImageUrl: hostUrl + "api/FileManager/GetImage",
                    uploadUrl: hostUrl + 'api/FileManager/Upload',
                    downloadUrl: hostUrl + 'api/FileManager/Download'
                }}
                    uploadSettings={{ sequentialUpload: true, directoryUpload: true }}>
                    <ToolbarItemsDirective>
                        <ToolbarItemDirective name='NewFolder' />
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
export default SequentialUpload;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SequentialUpload />);