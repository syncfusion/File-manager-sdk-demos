import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar, ToolbarItemsDirective, ToolbarItemDirective } from '@syncfusion/ej2-react-filemanager';
import { DropDownButtonComponent, ItemModel } from '@syncfusion/ej2-react-splitbuttons';

/**
 * File Manager folder upload sample
 */
export class DirectoryUpload extends SampleBase<{},{}> {
    public fmObj: FileManagerComponent;
    public dropBtnObj: DropDownButtonComponent;
    private hostUrl: string = "https://physical-service.syncfusion.com/";

    private onCreated() {
        if (this.fmObj && this.dropBtnObj) {
            this.dropBtnObj.content = this.fmObj.localeObj.getConstant('Upload');
            this.dropBtnObj.items = [
                { text: this.fmObj?.localeObj?.getConstant('Folder') || 'Folder' },
                { text: this.fmObj?.localeObj?.getConstant('File') || 'File' },
            ];
        }
    }

    private uploadTemplate(){
        return(
            <DropDownButtonComponent id="dropButton" ref={(scope) => { this.dropBtnObj = scope; }} iconCss='e-icons e-fe-upload' cssClass= "e-tbar-btn e-tbtn-txt" select={this.onSelect.bind(this)} onClick={this.uploadClick.bind(this)} created={this.onCreated.bind(this)} >
            </DropDownButtonComponent>
        );
    }
    private uploadClick(e) {
        e.stopPropagation();
    }
    private onSelect(args){
        if (args.item.text === this.fmObj?.localeObj.getConstant('Folder')) {
            this.fmObj.uploadSettings.directoryUpload = true;
          } else {
            this.fmObj.uploadSettings.directoryUpload = false;
          }
          setTimeout(function () {
            let uploadBtn: HTMLElement = document.querySelector('.e-file-select-wrap button');
            uploadBtn.click();
          }, 100);
    }       
    
    public render(): JSX.Element {
        return(
            <div>
                <div className="control-section">
                    <FileManagerComponent id="file" ref={(scope) => { this.fmObj = scope; }} ajaxSettings={{
                        url: this.hostUrl + "api/FileManager/FileOperations",
                        getImageUrl: this.hostUrl + "api/FileManager/GetImage",
                        uploadUrl: this.hostUrl + 'api/FileManager/Upload',
                        downloadUrl: this.hostUrl + 'api/FileManager/Download'}}
                        contextMenuSettings={{
                            file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
                            visible: true
                        }}>
                        <ToolbarItemsDirective>
                            <ToolbarItemDirective name='NewFolder'/>
                            <ToolbarItemDirective template={this.uploadTemplate.bind(this)} name="Upload" />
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
root.render(<DirectoryUpload />);