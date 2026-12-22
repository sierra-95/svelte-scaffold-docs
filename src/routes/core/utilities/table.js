export const AvatarTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default', 'Description'],
        rows: [
            [
                { content: "avatar" },
                { content: "{ src?, icon?, style?, style_icon? }" },
                { content: '{ src: undefined, icon: undefined, style: undefined, style_icon: {} }' },
                { content: "Configures the avatar, including its image source, icon, container styles, and icon styles." }
            ],
            [
                { content: "avatar.src" },
                { content: "string | undefined" },
                { content: "undefined" },
                { content: "Optional image URL displayed as the avatar." }
            ],
            [
                { content: "avatar.icon" },
                { content: "string | undefined" },
                { content: "undefined" },
                { content: "Optional icon displayed when an avatar image is not provided." }
            ],
            [
                { content: "avatar.style" },
                { content: "Record<string, string> | undefined" },
                { content: '{ border: "1px solid var(--ss-d-t)", "box-shadow": "", "background-color": "var(--ss-l-s)", width: upload.active ? "150px" : "50px", height: upload.active ? "150px" : "50px" }' },
                { content: "Customizes the avatar container appearance. Custom properties override the default styles." }
            ],
            [
                { content: "avatar.style_icon" },
                { content: "Record<string, string>" },
                { content: '{ "font-size": upload.active ? "40px" : "24px", color: "var(--gray-300)" }' },
                { content: "Customizes the default avatar icon appearance. Custom properties override the default icon styles." }
            ],
            [
                { content: "upload" },
                { content: "{ active, text?, onClick? }" },
                { content: '{ active: false, text: "Edit", onClick: () => {} }' },
                { content: "Configures the avatar upload/edit functionality." }
            ],
            [
                { content: "upload.active" },
                { content: "boolean" },
                { content: "false" },
                { content: "Enables upload mode, enlarges the avatar from 50px to 150px, and adjusts the default icon size from 24px to 40px." }
            ],
            [
                { content: "upload.text" },
                { content: "string" },
                { content: '"Edit"' },
                { content: "Text displayed on the upload/edit button." }
            ],
            [
                { content: "upload.onClick" },
                { content: "() => void" },
                { content: "() => {}" },
                { content: "Callback function executed when the upload/edit button is clicked." }
            ]
        ]
    }
};

export const CarouselTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "images" },
                { content: "array" },
                { content: "[]" }
            ],
            [
                { content: "period" },
                { content: "number" },
                { content: "5000" }
            ],
            [
                { content: "buttonColor" },
                { content: "string" },
                { content: '"white"' }
            ],
            [
                { content: "autoScale" },
                { content: "boolean" },
                { content: "true" }
            ],
            [
                { content: "autoplay" },
                { content: "boolean" },
                { content: "true" }
            ]
        ]
    }
};

export const HrTable = {
    title: {
        name: "Component API",
        fontSize: "0.9rem",
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "style" },
                { content: "object" },
                { content: '{ width: "100%", color: "var(--gray-400)", margin: "1rem 0" }' }
            ]
        ]
    }
};

export const HrSplitTable = {
    title: {
        name: "Component API",
        fontSize: "0.9rem",
    },
    table: {
        headers: ['Prop', 'Type', 'Default', 'Description'],
        rows: [
            [
                { content: "children" },
                { content: "Snippet" },
                { content: "required" },
                { content: "Content displayed between the two horizontal lines." }
            ],
            [
                { content: "style" },
                { content: "object" },
                { content: '{ color: "var(--ss-d-p)", "font-size": "1rem", margin: "1rem 0", height: "1px", "background-color": "var(--gray-400)" }' },
                { content: "Customizes the appearance of the component and horizontal lines." }
            ]
        ]
    }
};

export const VrTable = {
    title: {
        name: "Component API",
        fontSize: "0.9rem",
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "style" },
                { content: "object" },
                { content: '{ height: "20px", width: "1px", "background-color": "var(--ss-border)", margin: "0px" }' }
            ]
        ]
    }
};