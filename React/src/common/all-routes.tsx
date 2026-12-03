import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { filemanagerRoutes } from '../file-manager/filemanager-routes';


export const routes = (
    <HashRouter>
        <Routes>
        {filemanagerRoutes}

            <Route path= '/' element={<Navigate replace to="tailwind3/file-manager/overview" />} />
        </Routes>
    </HashRouter>
)

export const category: any = {"file-manager": {"overview":{"name":"Overview","category":"File Manager"},"flat-data":{"name":"Flat Data","category":"File Manager"},"custom-thumbnail":{"name":"Custom Thumbnails","category":"File Manager"},"default":{"name":"API","category":"File Manager"},"drag-drop":{"name":"Drag and Drop","category":"File Manager"},"directory-upload":{"name":"Directory upload","category":"File Manager"},"sequential-upload":{"name":"Sequential upload","category":"File Manager"},"virtualization":{"name":"Virtualization","category":"File Manager"},"template":{"name":"Template","category":"File Manager"},"file-upload":{"name":"File Upload","category":"Use Case"},"access-control":{"name":"Access Control","category":"Use Case"},"azure-service":{"name":"Azure Blob Provider","category":"Cloud Service Providers"},"AmazonS3Provider":{"name":"Amazon S3 File Provider","category":"Cloud Service Providers"},"firebase":{"name":"Firebase Realtime File Provider","category":"Cloud Service Providers"},"ibm-cos-node-file-provider":{"name":"IBM Cloud File Provider","category":"Cloud Service Providers"},"defaultSample":"file-manager/overview"}
}

export let apiList:any={}