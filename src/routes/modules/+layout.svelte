<script lang="ts">
	import { onMount } from 'svelte';
	import {filePicker} from '@sierra-95/svelte-scaffold';

	let { children } = $props();

	let storageFetched = $state(false);
	
	onMount(()=>{
		getStorageUsage();
		filePicker.update(store => ({ 
			...store, 
            getUrl: '/api/media/get',
            uploadUrl: '/api/media/upload',
            deleteUrl: '/api/media/delete',
            downloadUrl: '/api/media/download',
            onUpload : getStorageUsage,
            onDelete : getStorageUsage,
		}));
    })

	$effect(()=>{
		if(!storageFetched && $filePicker.user_id){
			getStorageUsage();
			storageFetched = true;
		}
	})

	let storage = $state<{ used_storage_bytes: number; storage_quota_bytes: number }>({
		used_storage_bytes: 0,
		storage_quota_bytes: 0
	});

	async function getStorageUsage() {
		try {
			const endpoint = 'https://backend.michaelmachohi.com/media/storage-usage?user_id=550e8400-e29b-41d4-a716-446655440000';
			const response = await fetch(endpoint);

			if (!response.ok) {
				throw new Error('Failed to fetch storage usage');
			}

			storage = await response.json();
			//console.log('Storage usage fetched:', storage);
			updateStorage();

		} catch (err) {
			console.error('Storage usage error:', err);
		}
	}	

	function updateStorage() {
		filePicker.update(store => {
			store.usedBytes = storage.used_storage_bytes;
			store.maxBytes = storage. storage_quota_bytes;
			return store;
		});
	}

</script>

{@render children()}
