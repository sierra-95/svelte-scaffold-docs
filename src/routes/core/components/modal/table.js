export const title = {
    name: 'Component API'
};

export const table = {
    headers: ['Prop', 'Type', 'Default', 'Description'],
    rows: [
        [
            { content: "open" },
            { content: "boolean" },
            { content: "false" },
            { content: "Controls whether the modal is open." },
        ],
        [
            { content: "status" },
            { content: "'primary' | 'warning' | 'error'" },
            { content: "'primary'" },
            { content: "Defines the modal's status and visual variant." },
        ],
        [
            { content: "header" },
            { content: "{ title, img_url?, img_style?, style? }" },
            { content: '{ title: "Default Title", img_url: "", img_style: "width: 30px;", style: {} }' },
            { content: "Configures the modal header, including its title, optional image URL, image styles, and custom header styles." },
        ],
        [
            { content: "header.title" },
            { content: "string" },
            { content: "'Default Title'" },
            { content: "Text displayed as the modal header title." },
        ],
        [
            { content: "header.img_url" },
            { content: "string" },
            { content: "''" },
            { content: "Optional URL of an image displayed in the modal header." },
        ],
        [
            { content: "header.img_style" },
            { content: "string" },
            { content: "'width: 30px;'" },
            { content: "Inline CSS styles applied to the header image." },
        ],
        [
            { content: "header.style" },
            { content: "Record<string, string>" },
            { content: "{}" },
            { content: "Custom CSS properties applied to the modal header." },
        ],
        [
            { content: "content" },
            { content: "string" },
            { content: "''" },
            { content: "Optional text content displayed inside the modal." },
        ],
        [
            { content: "confirm" },
            { content: "{ text?, startIcon?, endIcon?, onConfirm? }" },
            { content: '{ text: "Confirm", startIcon: "", endIcon: "", onConfirm: null }' },
            { content: "Configures the confirmation button, including its text, optional start and end icons, and click callback." },
        ],
        [
            { content: "confirm.text" },
            { content: "string" },
            { content: "'Confirm'" },
            { content: "Text displayed on the confirmation button." },
        ],
        [
            { content: "confirm.startIcon" },
            { content: "string" },
            { content: "''" },
            { content: "Optional icon displayed before the confirmation button text." },
        ],
        [
            { content: "confirm.endIcon" },
            { content: "string" },
            { content: "''" },
            { content: "Optional icon displayed after the confirmation button text." },
        ],
        [
            { content: "confirm.onConfirm" },
            { content: "(() => void) | null" },
            { content: "null" },
            { content: "Callback function executed when the confirmation button is clicked." },
        ],
        [
            { content: "cancel" },
            { content: "{ text?, onCancel? }" },
            { content: '{ text: "Cancel", onCancel: null }' },
            { content: "Configures the cancellation button, including its text and click callback." },
        ],
        [
            { content: "cancel.text" },
            { content: "string" },
            { content: "'Cancel'" },
            { content: "Text displayed on the cancellation button." },
        ],
        [
            { content: "cancel.onCancel" },
            { content: "(() => void) | null" },
            { content: "null" },
            { content: "Callback function executed when the cancellation button is clicked." },
        ],
        [
            { content: "onClose" },
            { content: "(() => void) | null" },
            { content: "null" },
            { content: "Callback function executed when the modal is closed." },
        ],
        [
            { content: "render" },
            { content: "(() => any) | null" },
            { content: "null" },
            { content: "Optional function that returns dynamic modal content, such as inputs, forms, components, or arbitrary markup." },
        ],
    ],
};