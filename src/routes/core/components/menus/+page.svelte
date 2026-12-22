<script>
    import {page} from '$app/state';
    import {goto} from '$app/navigation';
    import {MenuItem, DropdownContainer, buttonRipple, Hr,  Tabs, Table, 
    HamburgerMenu, ContentSwitcher, Avatar} from '@sierra-95/svelte-scaffold';
	import {RenderCode} from '$lib';
    import { favicon, routes } from '$lib/assets/company';
    import { DropdownTable, TabsTable, ContentSwitcherTable, HamburgerMenuTable } from './table';


    let openMenu = $state(true);
    let openUserMenu = $state(true);
    let hamburgerMenuOpen = $state(false);
    let activeMenu = $state(1);

    const active = $derived.by(() => {
        const pathname = page.url.pathname;
        if (pathname === routes.core.components.children.menus.path) return 'menus';
        if (pathname === routes.core.components.children.modal.path) return 'modal';
        return 'table';
    });
</script>


<title>Menus</title>
<main class="space-y-6">
    <h1 class="sierra-docs-h1">Scaffold Menus<span>Me & u</span></h1>
    <ol class="sierra-docs-ol space-y-4">
        <section id={routes.core.components.children.menus.ids.dropdown_menu} data-title="Dropdown Menu" class="space-y-4">
            <li>Dropdown Menu</li>
            <p>
                The dropdown container lets you build any dropdown menu quickly.
                It only requires a trigger element (such as a button or icon)
                and the content to be displayed inside the dropdown.
            </p>
            {#snippet TriggerMenu()}
                <button use:buttonRipple class="text-3xl" aria-label="Menu" onclick={() => (openMenu = !openMenu)}>
                    <i class="fa-solid fa-bars"></i>
                </button>
            {/snippet}
            <DropdownContainer bind:open={openMenu} dropdownTrigger={TriggerMenu}>
                <MenuItem>New Tab</MenuItem>
                <MenuItem>More Tools</MenuItem>
                <MenuItem>Settings</MenuItem>
            </DropdownContainer>
            {#if openMenu}
                <div class="h-37.5"></div>
            {/if}

            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import {DropdownContainer, MenuItem, buttonRipple} from '@sierra-95/svelte-scaffold'
                    
                    let openMenu = $state(true);
                <\/script>
                
                {#snippet TriggerMenu()}
                    <button use:buttonRipple aria-label="Menu" onclick={() => (openMenu = !openMenu)}>
                        <i class="fa-solid fa-bars"></i>
                    </button>
                {/snippet}
                <DropdownContainer bind:open={openMenu} dropdownTrigger={TriggerMenu}>
                    <MenuItem>New Tab</MenuItem>
                    <MenuItem>More Tools</MenuItem>
                    <MenuItem>Settings</MenuItem>
                </DropdownContainer>
            `}/>
            <Table title={DropdownTable.title} table={DropdownTable.table}/>
        </section>
        <section id={routes.core.components.children.menus.ids.user_menu} data-title="User Menu" class="space-y-4">
            <li>User Menu</li>
            {#snippet TriggerUserInfo()}
                <button class="text-3xl" aria-label="User Menu" onclick={() => (openUserMenu = !openUserMenu)}>
                    <i class="fa-solid fa-user"></i>
                </button>
            {/snippet}
            <DropdownContainer style={{width:"300px"}} bind:open={openUserMenu} dropdownTrigger={TriggerUserInfo}>
                <div class="flex gap-4 p-2">
                    <Avatar/>
                    <div>
                        <h3>John Doe</h3>
                        <p class="text-sm text-(--ss-d-t)">john.doe@example.com</p>
                    </div>
                </div>
                <Hr style={{margin:"0rem"}}/>
                <MenuItem  leading={{icon:"fa-user"}}>Profile</MenuItem>
                <MenuItem  leading={{icon:"fa-right-from-bracket"}}>Logout</MenuItem>
            </DropdownContainer>
            {#if openUserMenu}
                <div class="h-50"></div>
            {/if}
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import { goto } from '$app/navigation';
                    import {MenuItem, DropdownContainer, buttonRipple, Hr} from '@sierra-95/svelte-scaffold';

                    let openUserMenu = $state(true);
                <\/script>
                
                {#snippet TriggerUserInfo()}
                    <button use:buttonRipple class="text-3xl" aria-label="User Menu" onclick={() => (openUserMenu = !openUserMenu)}>
                        <i class="fa-solid fa-user"></i>
                    </button>
                {/snippet}
                <DropdownContainer style={{width:"300px"}} bind:open={openUserMenu} dropdownTrigger={TriggerUserInfo}>
                    <div class="flex gap-4 p-2">
                        <Avatar/>
                        <div>
                            <h3>John Doe</h3>
                            <p class="text-sm text-(--ss-d-t)">john.doe@example.com</p>
                        </div>
                    </div>
                    <Hr style={{margin:"0rem"}}/>
                    <MenuItem  leading={{icon:"fa-user"}}>Profile</MenuItem>
                    <MenuItem  leading={{icon:"fa-right-from-bracket"}}>Logout</MenuItem>
                </DropdownContainer>
            `}/>
        </section>
        
        <section id={routes.core.components.children.menus.ids.tabs_menu} data-title="Tabs" class="space-y-4">
            <li>Tabs</li>
            <p>Tabs allows you to create a tabbed interface for organizing content into separate views.</p>
            <ul class="subtitle space-y-4">
                <li>Default Usage</li>
                <p>Snippets can be used to display different content on the same page route.</p>
                {#snippet Home()} <h3>Welcome Home</h3>{/snippet}
                {#snippet Insert()}<h3>Insert Something</h3>{/snippet}
                {#snippet actions()}
                    <button use:buttonRipple class="w-10" aria-label="Ellipsis">
                        <i class="fa-solid fa-ellipsis-v"></i>
                    </button>
                {/snippet}

                <Tabs
                    tabs={[
                        { key: 'Home', title: 'Home', icon: 'fa-home' },
                        { key: 'Insert', title: 'Insert', icon: 'fa-plus' }
                    ]}
                    snippets={{ Home, Insert }}
                    actions={actions}
                />
                <h3>Snippet name should be same as key</h3>
                <RenderCode
                    lang="svelte"
                    code={`
                    <\script>
                        import {Tabs, useButtonRipple} from '@sierra-95/svelte-scaffold';
                    <\/script>

                    {#snippet Home()} <h3>Welcome Home</h3>{/snippet}
                    {#snippet Insert()}<h3>Insert Something</h3>{/snippet}
                    {#snippet actions()}
                        <button use:buttonRipple class="w-10" aria-label="Ellipsis">
                            <i class="fa-solid fa-ellipsis-v"></i>
                        </button>
                    {/snippet}

                    <Tabs
                        tabs={[
                            { key: 'Home', title: 'Home', icon: 'fa-home' },
                            { key: 'Insert', title: 'Insert', icon: 'fa-plus' }
                        ]}
                        snippets={{ Home, Insert }}
                        actions={actions}
                    />
                `}/>
                <li>+Layout.svelte</li>
                <p>You can also use Tabs in <code>+layout.svelte</code> to display different page content.</p>
                <Tabs
                    tabs={[
                        { key: 'menus', title: 'Menus', icon: 'fa-bars', onclick: () => goto(routes.core.components.children.menus.path) },
                        { key: 'modal', title: 'Modal', icon: 'fa-window-maximize', onclick: () => goto(routes.core.components.children.modal.path) },
                    ]}
                    {active}
                    children={Home}
                    style_surface={{"box-shadow": 'none'}}
                    style_tabrow={{"box-shadow": 'var(--ss-box-shadow)', "border-radius": "0.5rem"}}
                    style_content={{"padding": "10px 0px 0px 0px", "background-color": "transparent"}}
                />
                <p>Active should match the key of the active tab.</p>
                <RenderCode
                    lang="svelte"
                    code={`
                    <\script>
                        import {page} from '$app/state';
                        import {goto} from '$app/navigation';
                        import {Tabs} from '@sierra-95/svelte-scaffold';

                        const {children} = $props();
                        const active = \$derived.by(() => {
                            const pathname = page.url.pathname;
                            if (pathname === routes.core.components.children.menus.path) return 'menus';
                            if (pathname === routes.core.components.children.modal.path) return 'modal';
                            return 'table';
                        });
                    <\/script>

                    <Tabs
                        tabs={[
                            { key: 'menus', title: 'Menus', icon: 'fa-bars', onclick: () => goto(routes.core.components.children.menus.path) },
                            { key: 'modal', title: 'Modal', icon: 'fa-window-maximize', onclick: () => goto(routes.core.components.children.modal.path) },
                        ]}
                        {active}
                        children={children}
                        style_surface={{"box-shadow": 'none'}}
                        style_tabrow={{"box-shadow": 'var(--ss-box-shadow)', "border-radius": "0.5rem"}}
                        style_content={{"padding": "10px 0px 0px 0px", "background-color": "transparent"}}
                    />
                `}/>
            </ul> 
            <Table title={TabsTable.title} table={TabsTable.table}/>
        </section>

        <section id={routes.core.components.children.menus.ids.content_switcher} data-title="Content Switcher" class="space-y-4">
            <li>Content Switcher</li>
            <h3>This is a minimal Layout used for switching content or pages.
                <a href={routes.modules.layout.base} class="note">Explore Advanced Layout</a>
            </h3>
            <h3>
                Each clicked menu item opens the attached route or content. To switch between pages,
                place it in <code>+layout.svelte</code> and use an <code>onclick</code> action to navigate to the page.
            </h3>
            <div style="border: 1px dashed var(--ss-neutral); border-radius: 0.5rem;">
                {#snippet navItems()}
                    <MenuItem active={activeMenu === 1} onclick={() => activeMenu = 1} leading={{icon: "fa-file"}}>Files</MenuItem>
                    <MenuItem active={activeMenu === 2} onclick={() => activeMenu = 2} leading={{icon: "fa-folder"}}>Folders</MenuItem>
                    <MenuItem active={activeMenu === 3} onclick={() => activeMenu = 3} leading={{icon: "fa-share-alt"}}>Shared</MenuItem>
                {/snippet}
                <ContentSwitcher items={navItems}>

                    {#if activeMenu === 1}
                        <div>I am Files</div>
                    {/if}

                    {#if activeMenu === 2}
                        <div>I am Folders</div>
                    {/if}

                    {#if activeMenu === 3}
                        <div>I am Shared</div>
                    {/if}
                </ContentSwitcher>
            </div>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import {MenuItem, ContentSwitcher} from '@sierra-95/svelte-scaffold';

                    let activeMenu = \$state(1);
                </script>

                {#snippet navItems()}
                    <MenuItem active={activeMenu === 1} onclick={() => activeMenu = 1} leading={{icon: "fa-file"}}>Files</MenuItem>
                    <MenuItem active={activeMenu === 2} onclick={() => activeMenu = 2} leading={{icon: "fa-folder"}}>Folders</MenuItem>
                    <MenuItem active={activeMenu === 3} onclick={() => activeMenu = 3} leading={{icon: "fa-share-alt"}}>Shared</MenuItem>
                {/snippet}

                <ContentSwitcher items={navItems}>
                    {#if activeMenu === 1}
                        <div>I am Files</div>
                    {/if}
                    {#if activeMenu === 2}
                        <div>I am Folders</div>
                    {/if}
                    {#if activeMenu === 3}
                        <div>I am Shared</div>
                    {/if}
                </ContentSwitcher>
            `}/>
            <Table title={ContentSwitcherTable.title} table={ContentSwitcherTable.table}/>
        </section>

        <section id={routes.core.components.children.menus.ids.hamburger_menu} data-title="Hamburger Menu" class="space-y-4">
            <li>Hamburger Menu</li>
            <p>
                The HamburgerMenu component provides a responsive navigation menu that can be toggled open and closed.
                It is commonly used in mobile and responsive web design to save space and provide a clean user interface.
            </p>
            <div class="flex gap-4">
                <HamburgerMenu
                    bind:menuOpen={hamburgerMenuOpen}
                    logo = {{
                        src: favicon + 'favicon.ico',
                        style:{width: '30px'}
                    }}
                >
                    <div class="p-6">
                        <h2>Some Items</h2>
                        <h3>Item 1</h3>
                        <h3>Item 2</h3>
                        <h3>Item 3</h3>
                    </div>
                </HamburgerMenu>
                <p class="note">Click the menu button to open the hamburger menu.</p>
            </div>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import {HamburgerMenu} from '@sierra-95/svelte-scaffold';
                    let hamburgerMenuOpen = $state(false);
                <\/script>

                <HamburgerMenu
                    bind:menuOpen={hamburgerMenuOpen}
                    logo = {{
                        src: "https://example.com/logo.png",
                        style:{width: '30px'}
                    }}
                >
                    <div class="p-6">
                        <h2>Some Items</h2>
                        <h3>Item 1</h3>
                        <h3>Item 2</h3>
                        <h3>Item 3</h3>
                    </div>
                </HamburgerMenu>
            `}/>
            <Table title={HamburgerMenuTable.title} table={HamburgerMenuTable.table}/>
        </section>
    </ol>
</main>