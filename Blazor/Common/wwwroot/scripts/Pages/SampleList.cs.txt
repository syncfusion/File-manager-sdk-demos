namespace BlazorDemos
{
    internal partial class SampleConfig
    {
        internal SampleConfig()
        {
#if SERVER
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "File Manager",
                Category = "File Management",
                Directory = "Navigations/FileManager",
                Samples = FileManager,
                ControllerName = "FileManager",
                DemoPath = "file-manager/overview"
            });
#if SERVER
#endif
        }
    }
}

