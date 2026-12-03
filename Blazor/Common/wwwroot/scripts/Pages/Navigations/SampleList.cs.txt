using System.Collections.Generic;
namespace BlazorDemos
{
    internal partial class SampleConfig
    {






        public List<Sample> FileManager { get; set; } = new List<Sample>{
            new Sample
            {
                Name = "Overview",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/overview",
                FileName = "Overview.razor",
                MetaTitle = "Blazor FileManager - Overview | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Overview",
                MetaDescription = "See how the Syncfusion Blazor File Manager browses, uploads, downloads, and manages files with an intuitive UI for efficient and reliable file operations.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Flat Data",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/flat-data",
                FileName = "FlatData.razor",
                MetaTitle = "Blazor FileManager - Flat Data | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Flat Data Binding",
                MetaDescription = "See how the Syncfusion Blazor File Manager supports flat data binding to display and manage files from non hierarchical structures with flexible views.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager",
                SourceFiles = new List<SourceCollection>()
                {
                    new SourceCollection
                    {
                        Id = "FlatData",
                        FileName = "FlatData.razor"
                    },
                    new SourceCollection
                    {
                        Id = "FileManagerService",
                        FileName = "FileManagerService.cs"
                    },
                },
            },
             new Sample
            {
                Name = "Custom Thumbnails",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/custom-thumbnail",
                FileName = "CustomThumbnail.razor",
                MetaTitle = "Blazor FileManager Demos - Custom Thumbnails Examples | Syncfusion",
                HeaderText = "Blazor File Manager Example - Custom Thumbnails",
                MetaDescription = "See how the Syncfusion Blazor File Manager enables custom thumbnails to create personalized previews for files and folders based on file types or conditions.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
             new Sample
            {
                Name = "Pagination",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/pagination",
                FileName = "Pagination.razor",
                MetaTitle = "Blazor FileManager - Pagination | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Pagination",
                MetaDescription = "See how the Syncfusion Blazor File Manager navigates large file lists using paging controls to enable organized browsing and improve overall performances.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
             new Sample
            {
                Name = "API",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/api",
                FileName = "API.razor",
                MetaTitle = "Blazor File Manager Examples - API | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - API Configuration",
                MetaDescription = "See how the Syncfusion Blazor File Manager uses API methods to control file operations programmatically and customize component behavior for better control.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Drag and Drop",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/drag-and-drop",
                FileName = "DragAndDrop.razor",
                MetaTitle = "Blazor File Manager - Drag and Drop | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Drag and Drop",
                MetaDescription = "See how the Syncfusion Blazor File Manager enables drag and drop to move files between folders for intuitive organization and efficient file management.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Directory Upload",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/directory-upload",
                FileName = "DirectoryUpload.razor",
                MetaTitle = "Blazor FileManager Demos - Directory Upload Examples | Syncfusion",
                HeaderText = "Blazor File Manager Example - Directory Upload",
                MetaDescription = "See how the Syncfusion Blazor File Manager supports directory upload to transfer entire folders while preserving structure for efficient bulk file management.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Sequential Upload",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/sequential-upload",
                FileName = "SequentialUpload.razor",
                MetaTitle = "Blazor FileManager Demos - Sequential Upload Examples | Syncfusion",
                HeaderText = "Blazor File Manager Example - Sequential Upload",
                MetaDescription = "See how the Syncfusion Blazor File Manager performs sequential uploads by sending files in queue order with progress tracking for reliable transfers easily.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Virtualization",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/virtualization",
                FileName = "Virtualization.razor",
                MetaTitle = "Blazor FileManager - Virtualization | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Virtualization",
                MetaDescription = "See how the Syncfusion Blazor File Manager renders only visible items with UI virtualization for smooth performance when handling large file collections",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Template",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/template",
                FileName = "Template.razor",
                MetaTitle = "Blazor FileManager - Template | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Custom Templates",
                MetaDescription = "See how the Syncfusion Blazor File Manager uses templates to customize navigation nodes and layout items with icons, images, and rich content for file browsing.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Keyboard Navigation",
                Category = "File Manager",
                Directory = "Navigations/FileManager",
                Url = "file-manager/keyboard-navigation",
                Type = SampleType.None,
                FileName = "KeyboardNavigation.razor",
                MetaTitle = "Blazor FileManager Demos - Keyboard Navigation Examples | Syncfusion",
                HeaderText = "Blazor File Manager Example - Keyboard Navigation",
                MetaDescription = "See how the Syncfusion Blazor File Manager navigates files and folders using keyboard shortcuts for accessible file management without mouse interaction",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            //new Sample
            //{
            //    Name = "Performance",
            //    Category = "Benchmark",
            //    Directory = "Navigations/FileManager",
            //    Url = "file-manager/flatdata-performance",
            //    Type = SampleType.New,
            //    FileName = "Performance.razor",
            //    MetaTitle = "Blazor FileManager - Performance | Navigations Demos | Syncfusion",
            //    HeaderText = "Blazor File Manager Example - Performance",
            //    MetaDescription = "See how the Syncfusion Blazor File Manager Performance demo handles large datasets with virtualization, efficient processing, and responsive UI rendering.",
            //    SourceFiles = new List<SourceCollection>()
            //    {
            //        new SourceCollection
            //        {
            //            Id = "Performance",
            //            FileName = "Performance.razor"
            //        },
            //        new SourceCollection
            //        {
            //            Id = "FileManagerLargeDataGenerator",
            //            FileName = "FileManagerLargeDataGenerator.cs"
            //        },
            //    },
            //},
            #if SERVER
            new Sample
            {
                Name = "Tag Search",
                Category = "Smart AI Solutions",
                Directory = "AISamples/FileManager",
                Url = "file-manager/ai-tagsearch",
                FileName = "FileManagerTagSearch.razor",
                MetaTitle = "Blazor FileManager - Tag Search | Navigations Demos | Syncfusion",
                HeaderText = "Blazor FileManager - AI Powered Tag Search Example",
                MetaDescription = "See how the Syncfusion Blazor File Manager supports AI-driven tag search and tagging to enhance file discovery and improve overall user experience efficiently.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager",
                Type = SampleType.AI,
                SourceFiles = new List<SourceCollection>()
                {
                    new SourceCollection
                    {
                        Id = "FileManagerTagSearch",
                        FileName = "FileManagerTagSearch.razor"
                    },
                    new SourceCollection
                    {
                        Id = "FileManagerTagSearchCodeBehind",
                        FileName = "FileManagerTagSearch.razor.cs"
                    }
                }
            },
#endif
            //new Sample
            //{
            //    Name = "File Upload",
            //    Category = "Use Case",
            //    Directory = "Navigations/FileManager",
            //    Url = "file-manager/file-upload",
            //    Type = SampleType.New,
            //    FileName = "FileUpload.razor"
            //},
		new Sample
            {
                Name = "Access Control",
                Category = "Use Case",
                Directory = "Navigations/FileManager",
                Url = "file-manager/access-control",
                FileName = "AccessControl.razor",
                MetaTitle = "Blazor FileManager - Access Control | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - Access Control",
                MetaDescription = "See how the Syncfusion Blazor File Manager enforces access control based on user permissions to ensure secure file handling and controlled operations.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "File Upload",
                Category = "Use Case",
                Directory = "Navigations/FileManager",
                Url = "file-manager/file-upload",
                FileName = "FileUpload.razor",
                MetaTitle = "Blazor FileManager - File Upload | Navigations Demos | Syncfusion",
                HeaderText = "Blazor File Manager Example - File Upload",
                MetaDescription = "See how the Syncfusion Blazor File Manager supports file uploads with progress tracking and validation for secure and efficient file transfer operations.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            new Sample
            {
                Name = "Azure Blob Storage",
                Category = "Cloud Service Providers",
                Directory = "Navigations/FileManager",
                Url = "file-manager/azure",
                FileName = "Azure.razor",
                MetaTitle = "Blazor FileManager Demos - Azure Blob Storage Examples | Syncfusion",
                HeaderText = "Blazor File Manager Example - Azure Blob Storage Integration",
                MetaDescription = "See how the Syncfusion Blazor File Manager integrates Azure Blob Storage to browse and manage files stored securely in cloud environments for application use.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            //new Sample
            //{
            //    Name = "SQL Database Provider",
            //    Category = "Cloud Service Providers",
            //    Directory = "Navigations/FileManager",
            //    Url = "file-manager/sql-server-provider",
            //    Type = SampleType.None,
            //    FileName = "SQL.razor"
            //},
            // new Sample
            // {
            //     Name = "NodeJS File Provider",
            //     Category = "Cloud Service Providers",
            //     Directory = "Navigations/FileManager",
            //     Url = "file-manager/nodejs-file-provider",
            //     Type = SampleType.New,
            //     FileName = "NodeJS.razor",
            //     NotificationDescription = new string[]
            //     {
            //         @"Added the NodeJS file provider sample for the File Manager component."
            //     }
            // },
            new Sample
            {
                Name = "AmazonS3 File Provider",
                Category = "Cloud Service Providers",
                Directory = "Navigations/FileManager",
                Url = "file-manager/amazon-s3-provider",
                Type = SampleType.None,
                FileName = "AmazonS3.razor",
                MetaTitle = "Blazor FileManager Demos - AmazonS3 File Provider | Syncfusion",
                HeaderText = "Blazor File Manager Example - Amazon S3 Integration",
                MetaDescription = "See how the Syncfusion Blazor File Manager integrates with Amazon S3 to browse and manage files stored in scalable AWS cloud storage services for applications.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            },
            //new Sample
            //{
            //    Name = "Firebase File Provider",
            //    Category = "Cloud Service Providers",
            //    Directory = "Navigations/FileManager",
            //    Url = "file-manager/firebase",
            //    Type = SampleType.New,
            //    FileName = "Firebase.razor"
            //},
            // new Sample
            // {
            //     Name = "FTP File Provider",
            //     Category = "Cloud Service Providers",
            //     Directory = "Navigations/FileManager",
            //     Url = "file-manager/ftp-file-provider",
            //     Type = SampleType.None,
            //     FileName = "FTP.razor"
            // },
            new Sample
            {
                Name = "IBM Cloud File Provider",
                Category = "Cloud Service Providers",
                Directory = "Navigations/FileManager",
                Url = "file-manager/ibm-cos-node-file-provider",
                Type = SampleType.None,
                FileName = "IBM.razor",
                MetaTitle = "Blazor FileManager Demos - IBM Cloud File Provider | Syncfusion",
                HeaderText = "Blazor File Manager Example - IBM Cloud Object Storage Integration",
                MetaDescription = "See how the Syncfusion Blazor File Manager integrates with IBM Cloud Object Storage to browse and manage files stored in secure cloud environments efficiently.",
                CustomCanonicalUrl = "https://www.syncfusion.com/blazor-components/blazor-file-manager"
            }
        };




    }
}