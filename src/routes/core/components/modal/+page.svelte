<script>
    import {modalStore,Button, Input, Table} from '@sierra-95/svelte-scaffold';
    import {RenderCode} from '$lib';
    import { favicon, routes } from '$lib/assets/company';
    import { title, table } from './table';

    let value = '';
    function triggerPlainModal() {
        modalStore.update(m => ({
            ...m,
            open: true,
            header: {
                ...m.header,
                title: 'Confirm Action',
            },
            content: 'Modal has been triggered. This is a static modal with no custom content.',
            confirm: {
                ...m.confirm,
                text: 'Accept',
            },
            cancel: {
                ...m.cancel,
                text: 'Decline',
            },
        }));
    }

    function Submit(){}
    
    function triggerDynamicModal() {
        modalStore.update(m => ({
            ...m,
            open: true,
            header: {
                ...m.header,
                title: 'Editor',
                img_url: `${favicon}favicon.ico`,
            },
            confirm: {
                ...m.confirm,
                onConfirm: () => {
                    Submit();
                },
            },
            cancel: {
                ...m.cancel,
                onCancel: () => {
                    value = '';
                },
            },
            render: formContent,
        }));
    }
</script>

{#snippet formContent()}
    <Input underlined label="Enter Youtube URL" id="youtube-url" bind:value={value}/>
{/snippet}


<title>Modal</title>
<main class="space-y-6">
    <h1 class="sierra-docs-h1">Scaffold Modal<span>You can’t ignore me</span></h1>
    <h3>Modals are used to display important information or prompts to the user.</h3>
    
    <ol class="sierra-docs-ol space-y-4">

        <section id={routes.core.components.children.modal.ids.getting_started} data-title="Getting Started" class="space-y-4">
            <li>Getting Started</li>
            <h3>Place this anywhere in your app</h3>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import { Modal } from '@sierra-95/svelte-scaffold';
                <\/script>
                <Modal />
            `}/>
        </section>

        <ul class="subtitle space-y-4">
            <section id={routes.core.components.children.modal.ids.default_usage} data-title="Default Usage" class="space-y-4">
                <li>Default Usage</li>
                <Button onclick={triggerPlainModal}>Click to test</Button>
                <RenderCode
                    lang="svelte"
                    code={`
                    <\script>
                        import { modalStore, Button } from '@sierra-95/svelte-scaffold';

                        function triggerPlainModal() {
                            modalStore.update(m => ({
                                ...m,
                                open: true,
                                header: {
                                    ...m.header,
                                    title: 'Confirm Action',
                                },
                                content: 'Modal has been triggered. This is a static modal with no custom content.',
                                confirm: {
                                    ...m.confirm,
                                    text: 'Accept',
                                },
                                cancel: {
                                    ...m.cancel,
                                    text: 'Decline',
                                },
                            }));
                        }
                    <\/script>

                    <Button onclick={triggerPlainModal}>Click here</Button>

                `}/>
            </section>

            <section id={routes.core.components.children.modal.ids.render_content} data-title="Render Content" class="space-y-4">
                <li>Render Content</li>
                <h3>Used to render custom UI such as inputs, forms, or any arbitrary markup inside the modal.</h3>
                <Button onclick={triggerDynamicModal}>Click to test</Button>
                <RenderCode
                    lang="svelte"
                    code={`
                    <\script>
                        import { modalStore, Button, Input } from '@sierra-95/svelte-scaffold';

                        let value = '';
                        function Submit(){}
                
                        function triggerDynamicModal() {
                            modalStore.update(m => ({
                                ...m,
                                open: true,
                                header: {
                                    ...m.header,
                                    title: 'Editor',
                                    img_url: 'https://example.com/logo.png',
                                },
                                confirm: {
                                    ...m.confirm,
                                    onConfirm: () => {
                                        Submit();
                                    },
                                },
                                cancel: {
                                    ...m.cancel,
                                    onCancel: () => {
                                        value = '';
                                    },
                                },
                                render: formContent,
                            }));
                        }
                    <\/script>
                    {#snippet formContent()}
                        <Input underlined label="Enter Youtube URL" id="youtube-url" bind:value={value}/>
                    {/snippet}
                    <Button onclick={triggerPlainModal}>Click here</Button>

                `}/>
            </section>
        </ul>

        <section id={routes.core.components.children.modal.ids.modal_api} data-title="Modal API" class="space-y-4">
            <li>Modal API</li>
            <h3>Use <code class="note">modalStore.update()</code> for optional properties to keep defaults</h3>
            <Table {title} {table}/>
        </section>
    </ol>
</main>
