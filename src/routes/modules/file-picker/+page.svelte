<script lang="ts">
    import {Button,filePicker} from '@sierra-95/svelte-scaffold';
    import {routes} from '$lib/assets/company';

    function open(){
        filePicker.update(store => ({ 
			...store, 
            manage: true,
			MenuItems: ['Documents','Audio','Pictures', 'Videos', 'Others'],
            Actions: ['Properties', 'Download'],
			modalOpen: true,
		}));
    }
</script>

<title>Overview</title>

<main class="space-y-6">
    <h1 class="sierra-docs-h1">File Picker</h1>
    <section id={routes.modules.file_picker.base + 'file-picker'} data-title="File Picker" class="space-y-2">        
        <p>The file picker is a cloud solution for form filling that allows users to submit uploaded files,
            update new ones and never lose them all together.
        </p>
        <p>It is convenient for both the user and the developer. The developer only handles <span class="text-(--ss-neutral)">multipart form</span> data once, in the file picker, and can then populate forms using URLs. The user can access and reuse uploaded files at any time.</p> 
        <Button onclick={() => open()}>Launch File Picker</Button>
    </section>
    <ol class="sierra-docs-ol space-y-4">
        <li class="text-(--ss-error)">PLEASE NOTE</li>
        <p>Even as the one documenting this module, it’s been challenging to capture everything clearly. The module is highly dependent on server-side operations, which means a lot happens behind the scenes that isn’t visible to the developer.</p>
    </ol>
</main>