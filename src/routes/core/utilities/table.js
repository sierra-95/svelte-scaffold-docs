export const AvatarTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default', 'Description'],
        rows: [
            [
                { content: "avatar" },
                { content: "{ size, style }" },
                { content: '{ size: upload ? "150px" : "50px", style: { border: "1px solid var(--ss-d-t)", "box-shadow": "", "background-color": "var(--ss-l-s)" } }' },
                { content: "Customizes the avatar container appearance." }
            ],
            [
                { content: "style_icon" },
                { content: "object" },
                { content: '{ "font-size": "24px", color: "var(--gray-300)" }' },
                { content: "Customizes the default avatar icon." }
            ],
            [
                { content: "upload" },
                { content: "boolean" },
                { content: "false" },
                { content: "Enables upload mode, enlarges the avatar, and displays an edit button." }
            ],
            [
                { content: "onClick" },
                { content: "function" },
                { content: "() => {}" },
                { content: "Runs when the edit button is clicked while upload mode is enabled." }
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