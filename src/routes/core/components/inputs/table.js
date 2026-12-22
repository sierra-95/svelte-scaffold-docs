export const fileInputUploadTypeTable = {
    table: {
        headers: ['Name', 'type', 'Default', 'Description'],
        rows: [
            [
                { content: "uploadType" },
                { content: "Array"},
                { content: "['image','video','audio','documents', 'others']" },
                { content: "Decides the types of files allowed for upload"}
            ]
        ]
    }
};

export const fileInputDocumentListTable = {
    table: {
        headers: ['Documents list'],
        rows: [
            [
                { content: `
                    ['application/pdf',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                    'application/vnd.ms-excel',
                    'text/plain']
                `}
            ]
        ]
    }
};

export const inputsTable = {
    title: {
        name: "Components API"
    },
    table: {
        headers: [
            'Component',
            'id == name == label_for',
            'type',
            'label',
            'placeholder',
            'value',
            'rows',
            'options',
            'autocomplete',
            'showInput',
            'iconC',
            'rest'
        ],
        rows: [
            [
                { content: "Input" },
                { content: "string" },
                { content: "type_input" },
                { content: "string" },
                { content: "string" },
                { content: "bindable" },
                { content: "undefined" },
                { content: "undefined" },
                { content: "type_AutoFill" },
                { content: "true" },
                { content: "{}" },
                { content: "...rest" }
            ],
            [
                { content: "Select" },
                { content: "string" },
                { content: "undefined" },
                { content: "string" },
                { content: "undefined" },
                { content: "bindable" },
                { content: "undefined" },
                { content: "define" },
                { content: "undefined" },
                { content: "true" },
                { content: "undefined" },
                { content: "...rest" }
            ],
            [
                { content: "TextArea" },
                { content: "string" },
                { content: "undefined" },
                { content: "string" },
                { content: "string" },
                { content: "bindable" },
                { content: "4" },
                { content: "undefined" },
                { content: "undefined" },
                { content: "true" },
                { content: "undefined" },
                { content: "...rest" }
            ]
        ]
    }
};

export const inputsStyleTable = {
    title: {
        name: "Style API"
    },
    table: {
        headers: [
            'Component',
            'style',
        ],
        rows: [
            [
                { content: "Input" },
                { content: 'width: 100%; max-width: 500px; color: inherit; background-color: transparent; border-radius: 4px; underline: false;' },
            ],
            [
                { content: "Select" },
                { content: 'width: 100%; max-width: 500px; min-width: auto; color: inherit; height: 50px; padding: 0.5rem 0.75rem; border: 1px solid var(--ss-input-border); border-radius: 4px; background-color: transparent; option-color: inherit; option-background: var(--ss-l-p);' },
            ],
            [
                { content: "TextArea" },
                { content: 'width: 100%; max-width: 500px; min-width: auto; color: inherit; border: 1px solid var(--ss-input-border); border-radius: 4px; background-color: transparent; resize: vertical;' },
            ]
        ]
    }
};

export const SearchBarTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default', 'Description'],
        rows: [
            [
                { content: "value" },
                { content: "bindable string" },
                { content: '""' },
                { content: "The current search value." }
            ],
            [
                { content: "placeholder" },
                { content: "string" },
                { content: '"Search"' },
                { content: "Placeholder." }
            ],
            [
                { content: "enableHotkey" },
                { content: "boolean" },
                { content: "false" },
                { content: "Switches the component to hotkey mode, displaying the <strong>Ctrl K</strong> shortcut and making the input read-only." }
            ],
            [
                { content: "onHotkey" },
                { content: "function" },
                { content: "() => {}" },
                { content: "Function called when <strong>Ctrl + K</strong> / <strong>Cmd + K</strong> is pressed or when the hotkey-mode search input is clicked." }
            ],
            [
                { content: "onSearch" },
                { content: "function" },
                { content: "() => {}" },
                { content: "Function called when the search button is clicked. The current <strong>value</strong> is passed to the function." }
            ],
            [
                { content: "onClear" },
                { content: "function" },
                { content: "() => {}" },
                { content: "Function called when the clear button is clicked." }
            ],
            [
                { content: "inputEl" },
                { content: "bindable HTMLInputElement | null" },
                { content: "null" },
                { content: "Provides a reference to the underlying input element." }
            ],
            [
                { content: "style" },
                { content: "object" },
                { content: 'width: 300px; height: 40px; font-size: 0.9rem; border: 1px solid var(--ss-input-border); border-radius: 5px;' },
                { content: "Customizes the appearance of the SearchBar." }
            ]
        ]
    }
};

export const CheckboxTable = {
    title: {
        name: "Component API"
    },
    table: {
        headers: ['Prop', 'Type', 'Default'],
        rows: [
            [
                { content: "checked" },
                { content: "bindable boolean" },
                { content: "false" }
            ],
            [
                { content: "children" },
                { content: "Snippet" },
                { content: "required" }
            ],
            [
                { content: "style" },
                { content: "object" },
                { content: 'font-size: 1rem; color: inherit; border-radius: 2px; border-color: var(--ss-d-p);' }
            ],
            [
                { content: "...rest" },
                { content: "HTML attributes & event handlers" },
                { content: "" }
            ]
        ]
    }
};
