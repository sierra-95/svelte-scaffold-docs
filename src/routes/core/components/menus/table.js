export const DropdownTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "style" },
                { content: "object" },
                { content: "{top: 110%; width: auto; max-height: ; z-index: 5;}" }
            ],
            [
                { content: "open" },
                { content: "bindable boolean" },
                { content: "true" }
            ],
            [
                { content: "dropdownTrigger" },
                { content: "Snippet" },
                { content: "null" }
            ],
            [
                { content: "slidingHover" },
                { content: "boolean" },
                { content: "true" },
            ],
            [
                { content: "children" },
                { content: "Snippet" },
                { content: "null" }
            ],
        ]
    }
};

export const TabsTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "tabs" },
                { content: "array of { key, title, icon? }" },
                { content: "required" }
            ],
            [
                { content: "snippets" },
                { content: "object of snippets keyed by tab key" },
                { content: "required" }
            ],
            [
                { content: "children" },
                { content: "Snippet" },
                { content: "null" }
            ],
            [
                { content: "actions" },
                { content: "Snippet" },
                { content: "required" }
            ],
            [
                { content: "active" },
                { content: "bindable string" },
                { content: "undefined" }
            ],
            [
                { content: "style_icon" },
                { content: "object" },
                { content: '{ "font-size": "15px", color: "var(--ss-neutral)" }' }
            ],
            [
                { content: "style_surface" },
                { content: "object" },
                { content: '{ "box-shadow": "var(--ss-box-shadow)" }' }
            ],
            [
                { content: "style_tabrow " },
                { content: "object" },
                { content: 'undefined' }
            ],
            [
                { content: "style_content" },
                { content: "object" },
                { content: '{ padding: "1rem" }' }
            ]
        ]
    }
};
export const ContentSwitcherTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "items" },
                { content: "Snippet" },
                { content: "required" }
            ],
            [
                { content: "children" },
                { content: "Snippet" },
                { content: "required" }
            ],
            [
                { content: "style_nav" },
                { content: "object" },
                { content: '{ width: "300px", "background-color": "inherit" }' }
            ],
            [
                { content: "style_content" },
                { content: "object" },
                { content: '{ position: "static", padding: "24px", "background-color": "inherit" }' }
            ],
            [
                { content: "style_switcher" },
                { content: "object" },
                { content: '{ height: "100%" }' }
            ],
            [
                { content: "responsive" },
                { content: "boolean" },
                { content: "true" }
            ],
            [
                { content: "slidingHover" },
                { content: "boolean" },
                { content: "true" }
            ]
        ]
    }
};


export const HamburgerMenuTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "style_menu" },
                { content: "object" },
                { content: '{ "z-index": 15, padding: "20px", color: "currentColor", "background-color": "var(--ss-l-p)" }' }
            ],
            [
                { content: "style_close_button" },
                { content: "object" },
                { content: "{}" }
            ],
            [
                { content: "logo" },
                { content: "{ src, style }" },
                { content: '{ src: "", style: { width: "100px" } }' }
            ],
            [
                { content: "menuOpen" },
                { content: "bindable boolean" },
                { content: "false" }
            ],
            [
                { content: "children" },
                { content: "Snippet" },
                { content: "null" }
            ]
        ]
    }
};