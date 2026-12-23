<script lang="ts">
	import '../app.css';
	import { onMount, tick } from 'svelte';
	import {page} from '$app/state';
	import {browser} from '$app/environment';
	import {Layout, ButtonTheme, theme, isMobile, DropdownContainer, MenuItem, layoutStore, Navigator, filePicker, Hr} from '@sierra-95/svelte-scaffold';
	import { favicon, sections, routes, resources } from '$lib/assets/company';
	import site_webmanifest from '$lib/assets/site.webmanifest';
	import { Footer, PageMeta } from '$lib';

	let { children } = $props();

	let openMenu = $state(false);
	const githubIconBg = $derived($theme === 'light' ? '#181717' : '#ffffff');
	const isRoot = $derived(page.url.pathname === '/');

	onMount(()=>{
		filePicker.update(store => ({ 
			...store, 
            user_id: '550e8400-e29b-41d4-a716-446655440000',
		}));
		layoutStore.update(store =>{
			store.palette = {
				primary: '#FF3E00',
				accent: '#ff7a4d'
			}
			store.header = {
				...store.header,
				href: '/',
				contentLeft: headerLeftContent,
				contentRight: headerRightContent,
			}
			store.TOC = {
				...store.TOC,
				content: TOCContent
			}
			store.sections = sections;
			store.routes = routes;
			return store;
		})
    })

	$effect(()=>{
		if(browser){
			layoutStore.update(store =>{
				store.header = {
					...store.header,
					title: {text: '@sierra-95/svelte-scaffold'},
					logo: {
						...store.header.logo,
						src: "https://files.michaelmachohi.com/svelte-scaffold/svelte-scaffold.png"
					},
				}
				store.content = {
					...store.content,
					padding: isRoot ? '0px' : '20px'
				}
				return store;
			})
		}
	})

	function scrollToSection(sectionId: string) {
		const sectionElement = document.getElementById(sectionId);
		if (sectionElement) {
			sectionElement.scrollIntoView({ behavior: 'smooth' });
		}
	}

	onMount(async () => {
		await tick();
		const hash = page.url.hash;
		if (hash) scrollToSection(hash.substring(1));
	});

	const targetId = `docs-screen-start`;
	let previousPathname = page.url.pathname;
	$effect(() => {
		const pathname = page.url.pathname;
		const hash = page.url.hash;
		if (pathname !== previousPathname) {
			previousPathname = pathname;
			if (!hash) {
				//console.log("scrolling to top");
				scrollToSection(targetId);
			}
		}
	});

	let packageVersion = $state('');
    onMount(async () => {
        try {
            const response = await fetch(
                'https://registry.npmjs.org/@sierra-95%2Fsvelte-scaffold/latest'
            );
            const data = await response.json();
            packageVersion = data.version;
        } catch (error) {
            console.error('Failed to fetch package version:', error);
        }
    });
</script>

<svelte:head>
	<link rel="apple-touch-icon" sizes="180x180" href="{favicon}apple-touch-icon.png">
	<link rel="icon" type="image/png" sizes="32x32" href="{favicon}favicon-32x32.png">
	<link rel="icon" type="image/png" sizes="16x16" href="{favicon}favicon-16x16.png">
	<link rel="manifest" href="{site_webmanifest}">
	<script src="https://kit.fontawesome.com/dd0e902104.js" crossorigin="anonymous"></script>

	<meta property="og:title" content="@sierra-95/svelte-scaffold">
	<meta property="og:description" content="A powerful Svelte scaffold with pre-built components, modules, and stores to jumpstart your project.">
	<meta property="og:image" content="https://files.michaelmachohi.com/logos/og.png">
	<meta property="og:url" content="https://svelte.michaelmachohi.com/">
	<meta property="og:site_name" content="@sierra-95/svelte-scaffold">
	<meta property="og:type" content="website">
</svelte:head>

<!-- Settings Menu -->
{#snippet TriggerMenu()}
	<button class="w-10 text-xl" aria-label="Ellipsis" onclick={() => (openMenu = !openMenu)}>
		<i class="fa-solid fa-cog" style="transition: transform 0.5s ease; transform: rotate({openMenu ? 90 : 0}deg); color: {$layoutStore.palette.accent}; font-size: 18px"></i>
	</button>
{/snippet}
{#snippet headerRightContent()}
	<DropdownContainer style={{top: '40px'}}  bind:open={openMenu} dropdownTrigger={TriggerMenu}>		
		<MenuItem onclick={() => window.open(resources.package.github,'_blank','noopener,noreferrer')} leading={{icon: "fa-github", color: githubIconBg}}>Repository</MenuItem>
		<MenuItem onclick={() => window.open(resources.package.npm,'_blank','noopener,noreferrer')} leading={{icon: "fa-brands fa-npm", color: '#cb3837', size:'20px'}}>Package</MenuItem>
		<div style="display: flex; gap: 1rem; align-items: center; padding: 1rem">Theme<ButtonTheme /></div>
	</DropdownContainer>
{/snippet}

{#snippet headerLeftContent()}
	<a href={resources.package.npm} target="_blank" rel="noopener noreferrer" hidden={$isMobile} style="font-size: 0.9rem; font-weight: bold; border: 1px solid var(--ss-border); padding: 2px 10px; border-radius: 0.25rem;color: {$layoutStore.palette.accent}">V{packageVersion}</a>
{/snippet}

{#snippet Icon(icon:string, text?:string)}
	<div class="flex gap-2 items-center cursor-pointer transition-opacity duration-200 ease-in-out hover:opacity-70" style="border: 1px solid var(--ss-border); border-radius: 0.25rem; padding: 2px 5px;">
		<i class={icon}></i>
		<p>{text}</p>
	</div>
{/snippet}
<!-- TOC -->
{#snippet TOCContent()}
	<Hr/>
	<div class="text-sm space-y-4">
		<p><em>{$filePicker.user_id}</em></p>
		<p class="text-(--ss-d-t)">WAS THIS HELPFUL?</p>
		<div class="flex gap-4">
			{@render Icon('fa-regular fa-thumbs-up', 'Yes')}
			{@render Icon('fa-regular fa-thumbs-down', 'No')}
		</div>		
	</div>
{/snippet}

<Layout>
	<div id={targetId}></div>
	{@render children()}
	<div style:padding={isRoot ? '0 20px 20px' : null}>
		<PageMeta/>
		<Navigator/>
		<Footer/>
	</div>
</Layout>

