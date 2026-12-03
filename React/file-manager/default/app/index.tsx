import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import {CheckBoxComponent, ChangeEventArgs} from '@syncfusion/ej2-react-buttons';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { FileManagerComponent, Inject, NavigationPane, DetailsView, Toolbar } from '@syncfusion/ej2-react-filemanager';

const defaultcss = `
#all-property-table .property-panel-section .property-panel-content table#property tr {
    height: 50px;
}

@media (max-width: 550px) {
    #rangeSelectionRow {
        display: none;
    }
}`

/**
 * File Manager API sample
 */
export class Default extends SampleBase<{},{}> {

    private hostUrl: string = "https://physical-service.syncfusion.com/";
    public fmObj: FileManagerComponent;
    public disableDropDownList: DropDownListComponent;
    public enableDropDownList: DropDownListComponent;
    public items = ['NewFolder', 'Cut', 'Copy', 'Paste', 'Download', 'Delete', 'Refresh', 'Selection', 'View', 'Details'];

    public toolCheck(args: ChangeEventArgs, id: string): void {
        if (id == "toolbar") {
            this.fmObj.toolbarSettings.visible = args.checked;
        }
        if (id == "fileExtension") {
            this.fmObj.showFileExtension = args.checked;
        }
        if (id == "thumbnail") {
            this.fmObj.showThumbnail = args.checked;
        }
        if (id == "rangeSelection") {
            this.fmObj.enableRangeSelection = args.checked;
        }
    }

    public onDisableItemChange(args: any): void {
        if (args.itemData != null){
            this.fmObj.disableToolbarItems([args.itemData.value]);
            if(args.value === this.enableDropDownList.value){
                this.enableDropDownList.value = null;
            }
        }
    }
    public onEnableItemChange(args: any): void {
        if (args.itemData != null){
            this.fmObj.enableToolbarItems([args.itemData.value]);
            if(args.value === this.disableDropDownList.value){
                this.disableDropDownList.value = null;
            }
        }
    }

    public render(): JSX.Element {
        return(
            <div>
                <style>{defaultcss}</style>
                <div className="col-lg-8 control-section">
                    <FileManagerComponent id="api_filemanager" ref={(scope) => { this.fmObj = scope; }}
                     ajaxSettings = {{
                        url: this.hostUrl + "api/FileManager/FileOperations",
                        getImageUrl: this.hostUrl + "api/FileManager/GetImage",
                        uploadUrl: this.hostUrl + 'api/FileManager/Upload',
                        downloadUrl: this.hostUrl + 'api/FileManager/Download'
                    }}
                    toolbarSettings={{items: ['NewFolder', 'SortBy', 'Cut', 'Copy', 'Paste', 'Delete', 'Refresh', 'Download', 'Rename', 'Selection', 'View', 'Details']}}
                    contextMenuSettings={{
                        file: [ 'Cut', 'Copy', '|', 'Delete', 'Download', 'Rename', '|', 'Details'],
                        layout: ['SortBy', 'View', 'Refresh', '|', 'Paste', '|', 'NewFolder', '|', 'Details', '|', 'SelectAll'],
                        visible: true
                    }}
                    view = {"LargeIcons"}
                    navigationPaneSettings={{visible: false}}
                    enableRangeSelection={true}>
                <Inject services={[ NavigationPane, DetailsView, Toolbar]} />
                    </FileManagerComponent>
                </div>
                <div id="all-property-table" className='col-lg-4 property-section'>
                <PropertyPane title='Properties'>
                <table id="property" title="Properties" className='property-panel-table' style={{ width: "100%" }}>
                    <tbody>
                    <tr id="rangeSelectionRow">
                        <td style={{ width: '50%' }}>
                            <div style={{ fontSize : '14px', paddingLeft: '0px' }}>Enable Range Selection</div>
                        </td>
                        <td style={{ width: '50%', paddingRight: '10px' }}>
                            <div>
                                <CheckBoxComponent id="rangeSelection" checked={true} change={(args) => this.toolCheck(args, "rangeSelection")}></CheckBoxComponent>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td style={{ width: '50%' }}>
                            <div style={{ fontSize : '14px', paddingLeft: '0px' }}>Toolbar</div>
                        </td>
                        <td style={{ width: '50%', paddingRight: '10px' }}>
                            <div>
                                <CheckBoxComponent id="toolbar" checked={true} change={(args) => this.toolCheck(args, "toolbar")}></CheckBoxComponent>
                            </div>
                        </td>
                    </tr>
                   <tr>
                        <td style={{ width: '50%' }}>
                            <div style={{ fontSize : '14px', paddingLeft: '0px' }}>Show File Extension</div>
                        </td>
                        <td style={{ width: '50%', paddingRight: '10px' }}>
                            <div>
                                <CheckBoxComponent id="fileExtension" checked={true} change={(args) => this.toolCheck(args, "fileExtension")}></CheckBoxComponent>
                            </div>
                        </td>
                   </tr>
                   <tr>
                        <td style={{ width: '50%' }}>
                            <div style={{ fontSize : '14px', paddingLeft: '0px' }}>Show Thumbnail</div>
                        </td>
                        <td style={{ width: '50%', paddingRight: '10px' }}>
                            <div>
                                <CheckBoxComponent id="thumbnail" checked={true} change={(args) => this.toolCheck(args, "thumbnail")}></CheckBoxComponent>
                            </div>
                        </td>
                    </tr>
                    <tr>    
                        <td style={{ width: '50%' }}>
                            <div style={{ fontSize : '14px', paddingLeft: '0px' }}>Disable Toolbar Item</div>
                        </td>
                        <td style={{ width: '50%', paddingLeft: '10px' }}>
                            <div>
                                <DropDownListComponent ref={(scope) => { this.disableDropDownList = scope; }} id="disable" dataSource={this.items} change={this.onDisableItemChange.bind(this)}></DropDownListComponent>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td style={{ width: '50%' }}>
                            <div style={{ fontSize : '14px', paddingLeft: '0px' }}>Enable Toolbar Item</div>
                        </td>
                        <td style={{ width: '50%', paddingLeft: '10px' }}>
                            <div>
                                <DropDownListComponent ref={(scope) => { this.enableDropDownList = scope; }} id="enable" dataSource={this.items} change={this.onEnableItemChange.bind(this)}></DropDownListComponent>
                            </div>
                        </td>
                    </tr>
                    </tbody>
                </table>
                </PropertyPane>
                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);