import FileManageroverview from './file-manager/overview.vue'; 
import FileManagerflatdata from './file-manager/flat-data.vue'; 
import FileManagercustomthumbnail from './file-manager/custom-thumbnail.vue'; 
import FileManagerdefault from './file-manager/default.vue'; 
import FileManagerdragdrop from './file-manager/drag-drop.vue'; 
import FileManagerdirectoryupload from './file-manager/directory-upload.vue'; 
import FileManagersequentialupload from './file-manager/sequential-upload.vue'; 
import FileManagervirtualization from './file-manager/virtualization.vue'; 
import FileManagertemplate from './file-manager/template.vue'; 
import FileManagerfileupload from './file-manager/file-upload.vue'; 
import FileManageraccesscontrol from './file-manager/access-control.vue'; 
import FileManagerazureservice from './file-manager/azure-service.vue'; 
import FileManageramazons3provider from './file-manager/amazon-s3-provider.vue'; 
import FileManagerfirebase from './file-manager/firebase.vue'; 
import FileManageribmcosnodefileprovider from './file-manager/ibm-cos-node-file-provider.vue'; 
export default [{path: '/', redirect: '/tailwind3/file-manager/overview'},{ path: '/:theme/file-manager/overview.html', component: FileManageroverview, meta: {"eCompName":"File Manager","eSampleName":"Overview","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/flat-data.html', component: FileManagerflatdata, meta: {"eCompName":"File Manager","eSampleName":"Flat Data","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/custom-thumbnail.html', component: FileManagercustomthumbnail, meta: {"eCompName":"File Manager","eSampleName":"Custom Thumbnails","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/default.html', component: FileManagerdefault, meta: {"eCompName":"File Manager","eSampleName":"API","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/drag-drop.html', component: FileManagerdragdrop, meta: {"eCompName":"File Manager","eSampleName":"Drag and Drop","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/directory-upload.html', component: FileManagerdirectoryupload, meta: {"eCompName":"File Manager","eSampleName":"Directory upload","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/sequential-upload.html', component: FileManagersequentialupload, meta: {"eCompName":"File Manager","eSampleName":"Sequential upload","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/virtualization.html', component: FileManagervirtualization, meta: {"eCompName":"File Manager","eSampleName":"Virtualization","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/template.html', component: FileManagertemplate, meta: {"eCompName":"File Manager","eSampleName":"Template","eCategoryName":"File Manager"} }
,{ path: '/:theme/file-manager/file-upload.html', component: FileManagerfileupload, meta: {"eCompName":"File Manager","eSampleName":"File Upload","eCategoryName":"Use Case"} }
,{ path: '/:theme/file-manager/access-control.html', component: FileManageraccesscontrol, meta: {"eCompName":"File Manager","eSampleName":"Access Control","eCategoryName":"Use Case"} }
,{ path: '/:theme/file-manager/azure-service.html', component: FileManagerazureservice, meta: {"eCompName":"File Manager","eSampleName":"Azure Blob Provider","eCategoryName":"Cloud Service Providers"} }
,{ path: '/:theme/file-manager/amazon-s3-provider.html', component: FileManageramazons3provider, meta: {"eCompName":"File Manager","eSampleName":"Amazon S3 File Provider","eCategoryName":"Cloud Service Providers"} }
,{ path: '/:theme/file-manager/firebase.html', component: FileManagerfirebase, meta: {"eCompName":"File Manager","eSampleName":"Firebase Realtime File Provider","eCategoryName":"Cloud Service Providers"} }
,{ path: '/:theme/file-manager/ibm-cos-node-file-provider.html', component: FileManageribmcosnodefileprovider, meta: {"eCompName":"File Manager","eSampleName":"IBM Cloud File Provider","eCategoryName":"Cloud Service Providers"} }
];