"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiList = exports.category = exports.routes = void 0;
var React = require("react");
var react_router_dom_1 = require("react-router-dom");
var filemanager_routes_1 = require("../file-manager/filemanager-routes");
exports.routes = (React.createElement(react_router_dom_1.HashRouter, null,
    React.createElement(react_router_dom_1.Routes, null,
        filemanager_routes_1.filemanagerRoutes,
        React.createElement(react_router_dom_1.Route, { path: '/', element: React.createElement(react_router_dom_1.Navigate, { replace: true, to: "tailwind3/file-manager/overview" }) }))));
exports.category = { "file-manager": { "overview": { "name": "Overview", "category": "File Manager" }, "flat-data": { "name": "Flat Data", "category": "File Manager" }, "custom-thumbnail": { "name": "Custom Thumbnails", "category": "File Manager" }, "default": { "name": "API", "category": "File Manager" }, "drag-drop": { "name": "Drag and Drop", "category": "File Manager" }, "directory-upload": { "name": "Directory upload", "category": "File Manager" }, "sequential-upload": { "name": "Sequential upload", "category": "File Manager" }, "virtualization": { "name": "Virtualization", "category": "File Manager" }, "template": { "name": "Template", "category": "File Manager" }, "file-upload": { "name": "File Upload", "category": "Use Case" }, "access-control": { "name": "Access Control", "category": "Use Case" }, "azure-service": { "name": "Azure Blob Provider", "category": "Cloud Service Providers" }, "AmazonS3Provider": { "name": "Amazon S3 File Provider", "category": "Cloud Service Providers" }, "firebase": { "name": "Firebase Realtime File Provider", "category": "Cloud Service Providers" }, "ibm-cos-node-file-provider": { "name": "IBM Cloud File Provider", "category": "Cloud Service Providers" }, "defaultSample": "file-manager/overview" }
};
exports.apiList = {};
