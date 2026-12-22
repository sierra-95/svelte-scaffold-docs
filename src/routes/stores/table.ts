const sectionHeader = (
    name: string,
    columns: number = 4
) => [
    {
        content: name,
        colspan: columns,
        class: "font-bold bg-(--ss-l-s)"
    }
];

export const ModalStoreTable = {
    table: {
        headers: ['Property', 'Type', 'Default', 'Description'],
        rows: [          

            sectionHeader("General"),
            [
                { content: "open" },
                { content: "boolean" },
                { content: "false" },
                { content: "Controls the visibility of the modal." }
            ],
            [
                { content: "status" },
                { content: "string (primary, warning, error)" },
                { content: "'primary'" },
                { content: "Defines the modal's status and visual appearance." }
            ],
            [
                { content: "content" },
                { content: "string (optional)" },
                { content: "''" },
                { content: "Defines the main textual content displayed inside the modal." }
            ],
            [
                { content: "onClose" },
                { content: "() =&gt; void | null" },
                { content: "null" },
                { content: "Callback function executed when the modal is closed." }
            ],
            [
                { content: "render" },
                { content: "() =&gt; any | null" },
                { content: "null" },
                { content: "Optional render function for displaying custom content inside the modal." }
            ],

            sectionHeader("header:{}"),

            [
                { content: "title" },
                { content: "string" },
                { content: "'Default Title'" },
                { content: "Sets the title displayed in the modal header." }
            ],
            [
                { content: "img_url" },
                { content: "string (optional)" },
                { content: "''" },
                { content: "Specifies the URL of an optional image displayed in the modal header." }
            ],
            [
                { content: "img_style" },
                { content: "string (optional)" },
                { content: "'width: 30px;'" },
                { content: "Defines inline CSS styles for the header image." }
            ],
            [
                { content: "style" },
                { content: "Record&lt;string, string&gt; (optional)" },
                { content: "{}" },
                { content: "Defines custom CSS properties and values for styling the modal header." }
            ],

            sectionHeader("confirm:{}"),

            [
                { content: "text" },
                { content: "string (optional)" },
                { content: "'Confirm'" },
                { content: "Sets the label displayed on the confirmation button." }
            ],
            [
                { content: "startIcon" },
                { content: "string (optional)" },
                { content: "''" },
                { content: "Specifies the icon displayed before the confirmation button text." }
            ],
            [
                { content: "endIcon" },
                { content: "string (optional)" },
                { content: "''" },
                { content: "Specifies the icon displayed after the confirmation button text." }
            ],
            [
                { content: "onConfirm" },
                { content: "() =&gt; void | null (optional)" },
                { content: "null" },
                { content: "Callback function executed when the confirmation button is triggered." }
            ],

            sectionHeader("cancel:{}"),

            [
                { content: "text" },
                { content: "string (optional)" },
                { content: "'Cancel'" },
                { content: "Sets the label displayed on the cancellation button." }
            ],
            [
                { content: "onCancel" },
                { content: "() =&gt; void | null (optional)" },
                { content: "null" },
                { content: "Callback function executed when the cancellation button is triggered." }
            ],
        ]
    }
};

export const EditorStoreTable = {
    table: {
        headers: ['Property', 'Type', 'Default', 'Description'],
        rows: [
            sectionHeader("General"),

            [
                { content: "style" },
                { content: "Record&lt;string, string | number&gt;" },
                { content: "{}" },
                { content: "Custom CSS styles for the editor." }
            ],
            [
                { content: "style_tabs_icon" },
                { content: "Record&lt;string, string | number&gt;" },
                { content: "{}" },
                { content: "Custom CSS styles for the editor's tab icons." }
            ],
            sectionHeader("export:{}"),

            [
                { content: "start" },
                { content: "boolean" },
                { content: "false" },
                { content: "Requests an export operation." }
            ],
            [
                { content: "status" },
                { content: "string (idle, success, error)" },
                { content: "'idle'" },
                { content: "Current status of the export operation." }
            ],
            [
                { content: "content" },
                { content: "any" },
                { content: "{}" },
                { content: "Stores the exported editor content." }
            ],
            [
                { content: "onExport" },
                { content: "any (callback)" },
                { content: "() =&gt; {}" },
                { content: "Callback function for handling exported content." }
            ],

            sectionHeader("features:{}"),

            [
                { content: "enabled" },
                { content: "EditorFeature[]" },
                { content: "[]" },
                { content: "Defines the enabled editor features." }
            ],
            [
                { content: "imageModes" },
                { content: "ImageInsertMode[]" },
                { content: "['filepicker', 'url']" },
                { content: "Defines the available image insertion methods." }
            ],

            sectionHeader("commands:{}"),

            [
                { content: "clearContent" },
                { content: "() =&gt; void" },
                { content: "() =&gt; {}" },
                { content: "Clears the editor's content." }
            ],
        ]
    }
};

export const FileInputStoreTable = {
    table: {
        headers: ['Property', 'Type', 'Default', 'Description'],
        rows: [
            [
                { content: "selectedFiles" },
                { content: "File[]" },
                { content: "[]" },
                { content: "Array of files selected by the user." }
            ],
            [
                { content: "sizeConstraint" },
                { content: "number" },
                { content: "10485760 (10 MB)" },
                { content: "Maximum allowed file size in bytes." }
            ],
            [
                { content: "uploadType" },
                { content: "mediaCategory[]" },
                { content: "['Documents', 'Audio', 'Pictures', 'Videos', 'Others']" },
                { content: "Defines the media categories allowed for upload." }
            ],
            [
                { content: "previewExternal" },
                { content: "boolean" },
                { content: "false" },
                { content: "Enables external file previews." }
            ]
        ]
    }
};

export const FilePickerStoreTable = {
    table: {
        headers: ['Property', 'Type', 'Default', 'Description'],
        rows: [
            sectionHeader("actions"),

            [
                { content: "manage" },
                { content: "boolean" },
                { content: "false" },
                { content: "Enables file management mode." }
            ],
            [
                { content: "modalOpen" },
                { content: "boolean" },
                { content: "false" },
                { content: "Controls the visibility of the file picker modal." }
            ],
            [
                { content: "requestReload" },
                { content: "boolean" },
                { content: "false" },
                { content: "Requests a reload of the file picker data." }
            ],
            [
                { content: "processing" },
                { content: "boolean" },
                { content: "false" },
                { content: "Indicates whether a file operation is in progress." }
            ],

            sectionHeader("features"),

            [
                { content: "activeTab" },
                { content: "string (Cloud, Upload)" },
                { content: "'Cloud'" },
                { content: "Determines the currently active tab in the file picker." }
            ],
            [
                { content: "activeMenu" },
                { content: "mediaCategory" },
                { content: "'Documents'" },
                { content: "Determines the currently active media category." }
            ],
            [
                { content: "Actions" },
                { content: "Actions[]" },
                { content: "['Properties']" },
                { content: "Defines the available actions for media items." }
            ],
            [
                { content: "MenuItems" },
                { content: "mediaCategory[]" },
                { content: "['Pictures']" },
                { content: "Defines the available media categories in the file picker menu." }
            ],

            sectionHeader("data"),

            [
                { content: "selectedFiles" },
                { content: "MediaItem[]" },
                { content: "[]" },
                { content: "Array of media items selected by the user." }
            ],
            [
                { content: "insert" },
                { content: "MediaItem[]" },
                { content: "[]" },
                { content: "Array of media items to be inserted into the consuming component." }
            ],

            sectionHeader("configs"),

            [
                { content: "getUrl" },
                { content: "string" },
                { content: "''" },
                { content: "API endpoint for retrieving media items." }
            ],
            [
                { content: "uploadUrl" },
                { content: "string" },
                { content: "''" },
                { content: "API endpoint for uploading media files." }
            ],
            [
                { content: "deleteUrl" },
                { content: "string" },
                { content: "''" },
                { content: "API endpoint for deleting media items." }
            ],
            [
                { content: "downloadUrl" },
                { content: "string" },
                { content: "''" },
                { content: "API endpoint for downloading media files." }
            ],
            [
                { content: "onLoad" },
                { content: "() =&gt; void" },
                { content: "() =&gt; {}" },
                { content: "Callback function triggered when media items are loaded." }
            ],
            [
                { content: "onUpload" },
                { content: "() =&gt; void" },
                { content: "() =&gt; {}" },
                { content: "Callback function triggered during the upload operation." }
            ],
            [
                { content: "onDelete" },
                { content: "() =&gt; void" },
                { content: "() =&gt; {}" },
                { content: "Callback function triggered during the delete operation." }
            ],
            [
                { content: "onDownload" },
                { content: "() =&gt; void" },
                { content: "() =&gt; {}" },
                { content: "Callback function triggered during the download operation." }
            ],

            sectionHeader("Storage"),

            [
                { content: "usedBytes" },
                { content: "number" },
                { content: "0" },
                { content: "Amount of storage currently used in bytes." }
            ],
            [
                { content: "maxBytes" },
                { content: "number" },
                { content: "104857600 (100 MB)" },
                { content: "Maximum available storage capacity in bytes." }
            ],
            [
                { content: "user_id" },
                { content: "string" },
                { content: "''" },
                { content: "Optional identifier of the user associated with the media storage." }
            ]
        ]
    }
};

export const LayoutStoreTable = {
    table: {
        headers: ['Property', 'Type', 'Default', 'Description'],
        rows: [
            sectionHeader("General"),

            [
                { content: "sections" },
                { content: "Section[]" },
                { content: "[]" },
                { content: "Defines the navigation sections and their associated menu nodes." }
            ],

            [
                { content: "routes" },
                { content: "Record&lt;string, any&gt;" },
                { content: "undefined" },
                { content: "Optional mapping of route paths to their associated content or configuration." }
            ],

            [
                { content: "accessLevels" },
                { content: "Record&lt;string, number&gt;" },
                { content: "undefined" },
                { content: "Maps access level names to their numerical hierarchy values." }
            ],

            sectionHeader("palette:{}"),

            [
                { content: "primary" },
                { content: "string" },
                { content: "var(--ss-neutral)" },
                { content: "The primary color for the layout." }
            ],
            [
                { content: "accent" },
                { content: "string" },
                { content: "var(--ss-neutral)" },
                { content: "The accent color for the layout." }
            ],
            sectionHeader("header:{}"),

            [
                { content: "title" },
                { content: "object" },
                { content: "{ text: '', style: {} }" },
                { content: "Defines the header title and its styling." }
            ],
            [
                { content: "logo" },
                { content: "object" },
                { content: "{ src: '', style: {} }" },
                { content: "Defines the header logo source and its styling." }
            ],
            [
                { content: "href" },
                { content: "string" },
                { content: "''" },
                { content: "Defines the navigation URL associated with the header." }
            ],
            [
                { content: "contentLeft" },
                { content: "any" },
                { content: "null" },
                { content: "Custom content displayed on the left side of the header." }
            ],
            [
                { content: "contentMiddle" },
                { content: "any" },
                { content: "null" },
                { content: "Custom content displayed in the middle of the header." }
            ],
            [
                { content: "contentRight" },
                { content: "any" },
                { content: "null" },
                { content: "Custom content displayed on the right side of the header." }
            ],
            [
                { content: "backgroundColor" },
                { content: "string" },
                { content: "'var(--ss-default-theme)'" },
                { content: "Sets the background color of the header." }
            ],
            [
                { content: "globalSearch" },
                { content: "boolean" },
                { content: "true" },
                { content: "Enables or disables the global search functionality." }
            ],

            sectionHeader("menu:{}"),

            [
                { content: "isMenuOpen" },
                { content: "boolean" },
                { content: "false" },
                { content: "Controls whether the navigation menu is open." }
            ],
            [
                { content: "activeIconColor" },
                { content: "string" },
                { content: "'var(--ss-neutral)'" },
                { content: "Sets the color of the active menu item icon." }
            ],
            [
                { content: "toggleMenuColor" },
                { content: "string" },
                { content: "'var(--ss-d-p)'" },
                { content: "Sets the color of the menu toggle icon." }
            ],
            [
                { content: "backgroundColor" },
                { content: "string" },
                { content: "'var(--ss-default-theme)'" },
                { content: "Sets the background color of the navigation menu." }
            ],

            sectionHeader("dropdown:{}"),

            [
                { content: "activate" },
                { content: "boolean" },
                { content: "false" },
                { content: "Enables or disables the dropdown functionality." }
            ],
            [
                { content: "isOpen" },
                { content: "boolean" },
                { content: "false" },
                { content: "Controls the visibility of the dropdown." }
            ],
            [
                { content: "content" },
                { content: "any" },
                { content: "null" },
                { content: "Defines the content displayed inside the dropdown." }
            ],

            sectionHeader("content:{}"),

            [
                { content: "backgroundColor" },
                { content: "string" },
                { content: "'var(--ss-default-theme)'" },
                { content: "Sets the background color of the main content area." }
            ],
            [
                { content: "padding" },
                { content: "string" },
                { content: "'20px'" },
                { content: "Sets the internal padding of the main content area." }
            ],

            sectionHeader("TOC:{}"),

            [
                { content: "activate" },
                { content: "boolean" },
                { content: "true" },
                { content: "Enables or disables the table of contents." }
            ],
            [
                { content: "content" },
                { content: "any" },
                { content: "null" },
                { content: "Defines the content of the table of contents." }
            ],

            sectionHeader("access:{}"),

            [
                { content: "min" },
                { content: "string" },
                { content: "undefined" },
                { content: "Defines the minimum required access level." }
            ],
            [
                { content: "only" },
                { content: "string[]" },
                { content: "undefined" },
                { content: "Restricts access to the specified access levels." }
            ],
        ]
    }
};