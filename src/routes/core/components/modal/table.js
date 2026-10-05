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
            { content: "Decides if the modal is open." },
        ],
        [
            { content: "title" },
            { content: "{ name, style }" },
            { content: '{ name: "", style: { "font-size": "1.3rem" } }' },
            { content: "Modal title and its styles." },
        ],
        [
            { content: "logo" },
            { content: "{ src, size, spacing }" },
            { content: '{ src: "", size: "30px", spacing: "1rem" }' },
            { content: "Logo configuration." },
        ],
        [
            { content: "content" },
            { content: "string" },
            { content: '""' },
            { content: "(Optional) Modal content." },
        ],
        [
            { content: "confirmText" },
            { content: "string" },
            { content: "'Confirm'" },
            { content: "Text displayed on the confirm button." },
        ],
        [
            { content: "cancelText" },
            { content: "string" },
            { content: "'Cancel'" },
            { content: "Text displayed on the cancel button." },
        ],
        [
            { content: "onConfirm" },
            { content: "function | null" },
            { content: "null" },
            { content: "Callback function when the confirm button is clicked." },
        ],
        [
            { content: "onCancel" },
            { content: "function | null" },
            { content: "null" },
            { content: "Callback function when the cancel button is clicked." },
        ],
        [
            { content: "onClose" },
            { content: "function | null" },
            { content: "null" },
            { content: "Callback function when the modal is closed." },
        ],
        [
            { content: "render" },
            { content: "() => Snippet | null" },
            { content: "null" },
            { content: "Optional function that returns dynamic modal content such as inputs, forms, or arbitrary markup." },
        ],
    ],
};