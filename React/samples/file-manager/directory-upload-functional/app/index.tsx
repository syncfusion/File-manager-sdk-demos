import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { updateSampleSection } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, ToolbarItemsDirective, ToolbarItemDirective } from '@syncfusion/ej2-react-filemanager';
import { DropDownButtonComponent, ItemModel} from '@syncfusion/ej2-react-splitbuttons';


/**
 * File Manager folder upload sample
 */
const DirectoryUpload = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const [isDirectoryUpload, setIsDirectoryUpload] = useState<boolean>(false);
    let fmObj = useRef<FileManagerComponent>(null);
    const dropBtnRef = useRef<DropDownButtonComponent>(null);
    let hostUrl: string = "https://physical-service.syncfusion.com/";
    const OnCreated=() => {
        if (fmObj.current && dropBtnRef.current) {
            const fm = fmObj.current;
            const uploadText = fm.localeObj.getConstant('Upload');
            dropBtnRef.current.content = `<span class="e-tbar-btn-text">${uploadText}</span>`;
            dropBtnRef.current.items = [
                { text: fm?.localeObj?.getConstant('Folder') || 'Folder' },
                { text: fm?.localeObj?.getConstant('File') || 'File' },
            ];
        }
    }
    const onSelect= (args) => {
        if (args.item.text === fmObj.current?.localeObj.getConstant('Folder')) {
            setIsDirectoryUpload(true);
        } else {
            setIsDirectoryUpload(false);
        }
        setTimeout( () => {
            let uploadBtn: HTMLElement = document.querySelector('.e-file-select-wrap button');
            uploadBtn.click();
        }, 100);
    }
    const uploadClick = (e) => {
        e.stopPropagation();
    }
    const uploadTemplate = () => {
        return(
            <DropDownButtonComponent ref={dropBtnRef} id="dropButton" cssClass= "e-tbar-btn e-tbtn-txt" onClick={uploadClick} iconCss='e-icons e-fe-upload' select={onSelect} created={OnCreated}>
            </DropDownButtonComponent>
            );
    }
    return(
        <div>
            <div className="control-section">
                <FileManagerComponent id="file" ref={fmObj} uploadSettings={{directoryUpload: isDirectoryUpload}} ajaxSettings = {{url: hostUrl + "api/FileManager/FileOperations", getImageUrl: hostUrl + "api/FileManager/GetImage", uploadUrl: hostUrl + 'api/FileManager/Upload', downloadUrl: hostUrl + 'api/FileManager/Download'}}
                    contextMenuSettings={{
                        file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],                        
                        visible: true
                    }}>
                    <ToolbarItemsDirective>
                            <ToolbarItemDirective name='NewFolder'/>
                            <ToolbarItemDirective template= {uploadTemplate} name="Upload"  />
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
                    <Inject services={[ NavigationPane, DetailsView, Toolbar]} />
                </FileManagerComponent>
            </div>
        </div>
    );
}
export default DirectoryUpload;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DirectoryUpload />);