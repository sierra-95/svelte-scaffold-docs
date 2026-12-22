<script>
    import {handleRedirect, Button, slidingHighlight, MenuItem} from '@sierra-95/svelte-scaffold';
    import {RenderCode} from '$lib';
    import {routes} from '$lib/assets/company';

    function navigate() {
        handleRedirect({ 
            baseUrl: '/utils', 
            baseParams: { source: 'admin_panel' }, 
            redirectTo: { 
                path: '/manage/user', 
                params: { status: 'pending', filter: 'email_verified' } 
            } 
        });
    }
</script>


<title>Utils</title>
<main class="space-y-6">
    <h1 class="sierra-docs-h1">Scaffold Utils <span>Just call me, i know a guy</span></h1>

    <ol class="sierra-docs-ol space-y-4">
        <section id={routes.utils.ids.isValidEmail} data-title="Validate Email" class="space-y-4">
            <li>isValidEmail</li>
            <h3>A utility function for validating email addresses.</h3>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import { isValidEmail } from '@sierra-95/svelte-scaffold';

                    const emailToTest = 'johndoe@example.com';
                    function submit(){
                        const form = new FormData();
                        if(isValidEmail(emailToTest)) form.append('email', emailToTest);
                    }
                <\/script>
            `}/>
        </section>

        <section id={routes.utils.ids.isValidUrl} data-title="Validate URL" class="space-y-4">
            <li>isValidUrl</li>
            <h3>A utility function for validating URLs.</h3>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import { isValidUrl } from '@sierra-95/svelte-scaffold';

                    const urlToTest = 'https://example.com';
                    const finalURL = $derived(
                        isValidUrl(urlToTest) ? urlToTest : 'https://fallback.com'
                    );
                <\/script>
            `}/>
        </section>
	
        <section id={routes.utils.ids.handleRedirect} data-title="Handle Redirect" class="space-y-4">
            <li>handleRedirect</li>

            <h3>
            The most practical way to understand this is through a Sign In / Sign Up flow. Imagine a user is on page X and tries to access page Y, but page Y requires authentication. In that case, the user is redirected to a login page, and after successful authentication, sent back to their original destination.
            </h3>

            <h3>
            <code>handleRedirect</code> builds this flow by taking a base route (e.g. the login page), an optional redirect target, and structured parameters for both. It then constructs the final URL and handles the navigation.
            </h3>

            <h3>
            Keep in mind that your login page must read and handle the <code>redirectTo</code> parameter to complete the flow. Below are examples showing how to use <code>handleRedirect</code> in different scenarios.
            </h3>

            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import {handleRedirect} from '@sierra-95/svelte-scaffold';
                <\/script>
            `}/>
            <h3>Type definition:</h3>
            <RenderCode
                lang="typescript"
                code={`
                type RedirectConfig = {
                    baseUrl: string;
                    baseParams?: Record<string, string>;

                    redirectTo?: {
                        path: string;
                        params?: Record<string, string>;
                    };

                    navigation?: {
                        replaceState?: boolean;
                        softRedirect?: boolean; // true = goto, false = window.location
                    };
                };
            `}/>
            <ul class="subtitle space-y-4">
                <li>Simple navigation with params</li>
                <p>http://localhost:5173/login?reason=session_expired&retry=true</p>
                <RenderCode
                    lang="typescript"
                    code={`
                    handleRedirect({ 
                        baseUrl: '/login', 
                        baseParams: { reason: 'session_expired', retry: 'true' } 
                    });
                `}/>
                <li>Basic redirect</li>
                <p>http://localhost:5173/login?redirectTo=%2Fdashboard</p>
                <RenderCode
                    lang="typescript"
                    code={`
                    handleRedirect({ 
                        baseUrl: '/login', 
                        redirectTo: { path: '/dashboard' } 
                    });
                `}/>
                <li>Redirect with params</li>
                <p>http://localhost:5173/utils?source=admin_panel&redirectTo=%2Fmanage%2Fuser%3Fstatus%3Dpending%26filter%3Demail_verified</p>
                <Button onclick={navigate}>Click to test</Button>
                <RenderCode
                    lang="typescript"
                    code={`
                    handleRedirect({ 
                        baseUrl: '/login', 
                        baseParams: { source: 'admin_panel' }, 
                        redirectTo: { 
                            path: '/manage/user', 
                            params: { status: 'pending', filter: 'email_verified' } 
                        } 
                    });
                `}/>
                <li>Replace state</li>
                <RenderCode
                    lang="typescript"
                    code={`
                    handleRedirect({ 
                        baseUrl: '/login', 
                        navigation: { replaceState: true } 
                    });
                `}/>
                <li>Hard redirect</li>
                <p>By default, <code>handleRedirect</code> uses <code>goto</code>. If <code>softRedirect</code> is set to <code>false</code>, it will use <code>window.location</code> for a hard redirect.</p>
                <RenderCode
                    lang="typescript"
                    code={`
                    handleRedirect({ 
                        baseUrl: '/login', 
                        navigation: { softRedirect: false } 
                    });
                `}/>
            </ul>
        </section>
        <section id={routes.utils.ids.buttonRipple} data-title="Button Ripple" class="space-y-4">
            <li>Button Ripple</li>
            <h3>All the library buttons use this feature to create a ripple effect when clicked.</h3>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import { buttonRipple } from '@sierra-95/svelte-scaffold';
                <\/script>

                <button use:buttonRipple>Click me</button>
            `}/>
            <Button variant="outlined">Click me (my ripple is in-built)</Button>
        </section>
        <section id={routes.utils.ids.slidingHighlight} data-title="Sliding Highlight" class="space-y-4">
            <li>Sliding Highlight</li>
            <h3>Sliding Highlight creates a smooth, fluid transition between menu items. Components like 
                <a href={routes.core.components.children.menus.path + '#' + routes.core.components.children.menus.ids.content_switcher} class="note">Content Switcher</a> and 
                <a href={routes.core.components.children.menus.path + '#' + routes.core.components.children.menus.ids.dropdown_menu} class="note">Dropdown Menu</a> have it built in.
            </h3>
            <ul class="subtitle space-y-4">
                <li>Without sliding highlight</li>
                <div style="border: 1px dashed var(--ss-d-s); border-radius: 0.5rem;">
                    <MenuItem>First Item</MenuItem>
                    <MenuItem>Second Item</MenuItem>
                    <MenuItem>Third Item</MenuItem>
                    <MenuItem>Fourth Item</MenuItem>
                </div>
                <li>With sliding highlight <i style="color: var(--ss-success);" class="fa fa-check-circle"></i></li>
                <div use:slidingHighlight={true} style="position: relative;border: 1px dashed var(--ss-success); border-radius: 0.5rem;">
                    <MenuItem>First Item</MenuItem>
                    <MenuItem>Second Item</MenuItem>
                    <MenuItem>Third Item</MenuItem>
                    <MenuItem>Fourth Item</MenuItem>
                </div>
            </ul>
            <RenderCode
                lang="svelte"
                code={`
                <\script>
                    import { slidingHighlight } from '@sierra-95/svelte-scaffold';
                <\/script>

                <div use:slidingHighlight={true} style="position: relative;">
                    <MenuItem>First Item</MenuItem>
                    <MenuItem>Second Item</MenuItem>
                    <MenuItem>Third Item</MenuItem>
                    <MenuItem>Fourth Item</MenuItem>
                </div>
            `}/>
        </section>
    </ol>
</main>