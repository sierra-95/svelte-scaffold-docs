<script lang="ts">
  import { goto } from '$app/navigation';
  import { routes } from '$lib/assets/company';
  import { Button, theme } from '@sierra-95/svelte-scaffold';
</script>

<svelte:head>
  <title>@sierra-95/svelte-scaffold</title>
  <meta
    name="description"
    content="A Svelte toolkit packed with useful components, modules, stores, and utilities. Spend less time on setup and more time building."
  />
</svelte:head>

<div class="landing-page" class:light={$theme === 'light'}>
  <section class="hero-panel">
    <div class="hero-copy">
      <div class="eyebrow"><span class="eyebrow-dot"></span>You Belong</div>
      <h1>@sierra-95<br /><span>Svelte Scaffold</span></h1>
      <p class="hero-description">
        The useful bits your next Svelte project needs, already in one place. Pick up a component,
        plug in a module, and get straight to the good part.
      </p>
      <div class="hero-actions">
        <Button class="ss-translate" style="background-color: var(--accent); color:#1c0d07" startIcon="fa fa-arrow-up-right-from-square" onclick={() => goto(routes.installation.path)}>Get Started</Button>
        <Button class="ss-translate" style="border-color: var(--hero-line);color: var(--hero-text);" variant="outlined" onclick={() => goto(routes.modules.editor.path)}>Explore Modules</Button>
      </div>
      <div class="hero-footnote">Why build it twice? You already know how this ends..</div>
    </div>

    <div class="hero-art" aria-hidden="true">
      <div class="art-glow"></div>
      <div class="orbit orbit-one"></div>
      <div class="orbit orbit-two"></div>
      <div class="floating-label label-top"><span class="label-dot"></span>SKIP THE BLANK CANVAS</div>
      <div class="preview-window">
        <div class="preview-topbar">
          <div class="window-dots"><i></i><i></i><i></i></div>
          <span>svelte-scaffold</span>
          <img src="https://files.michaelmachohi.com/portfolio/svelte-logo-cutout.svg" alt="Svelte Logo" width="15" />
        </div>
        <div class="preview-content">
          <div class="preview-kicker">YOUR NEXT PROJECT</div>
          <div class="preview-title">A head start<br />looks good on you.</div>
          <div class="preview-rule"></div>
          <div class="preview-row">
            <div title="Explore Components" role="none" on:click={() => goto(routes.core.components.base)} class="preview-tile ss-translate"  style="border-color: var(--accent);"><i class="fa-solid fa-puzzle-piece"></i><small>Components</small></div>
            <div title="Explore Modules" role="none" on:click={() => goto(routes.modules.editor.path)} class="preview-tile ss-translate" style="border-color: var(--ss-success);"><i class="fa-solid fa-layer-group"></i><small>Modules</small></div>
            <div title="Explore Stores" role="none" on:click={() => goto(routes.stores.path)} class="preview-tile ss-translate" style="border-color: var(--ss-warning);"><i class="fa-solid fa-store"></i><small>Stores</small></div>
          </div>
          <div class="preview-bottom">
            <div class="preview-bottom-copy"><strong>Less boilerplate.</strong><small>You've got better things to do.</small></div>
            <div class="preview-arrow">↗</div>
          </div>
        </div>
      </div>
      <div class="floating-label label-bottom">TAKE IT. MAKE IT YOURS</div>
      <div class="art-sticker">GO<br />MAKE<br />THINGS<span>↗</span></div>
    </div>
  </section>


</div>

<style>
  .landing-page {
    --ink: #171a22;
    --accent: #ff3e00;
    --hero-bg: #171311;
    --hero-text: #f6f6ef;
    --hero-muted: #b4b9ad;
    --hero-faint: #939a8c;
    --hero-eyebrow: #c5c9bd;
    --hero-line: #41463e;
    --hero-orbit: rgb(240 242 222 / 12%);
    --chip-bg: #2b211d;
    --label-bg: rgb(48 36 31 / 88%);
    --label-border: rgb(255 255 255 / 15%);
    --label-text: #e7eadf;
    color: var(--ink);
  }

  .landing-page.light {
    --hero-bg: var(--white-200);
    --hero-text: var(--black-400);
    --hero-muted: var(--black-100);
    --hero-faint: var(--black-100);
    --hero-eyebrow: var(--black-300);
    --hero-line: var(--white-500);
    --hero-orbit: rgb(0 0 0 / 10%);
    --chip-bg: var(--white-400);
    --label-bg: var(--white-100);
    --label-border: var(--white-500);
    --label-text: var(--black-400);
  }

  .hero-panel {
    position: relative;
    display: grid;
    grid-template-columns: 1.04fr 0.96fr;
    align-items: center;
    min-height: calc(100svh - 60px);
    overflow: hidden;
    isolation: isolate;
    padding: clamp(2rem, 5vw, 4.5rem);
    background: var(--hero-bg);
    color: var(--hero-text);
  }

  .hero-panel::before {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: radial-gradient(ellipse at 76% 52%, rgb(255 62 0 / 20%), transparent 42%),
      linear-gradient(125deg, transparent 40%, rgb(255 255 255 / 2%));
    content: '';
  }

  .hero-copy {
    position: relative;
    z-index: 2;
    max-width: 570px;
  }

  .eyebrow,
  .preview-kicker,
  .floating-label{
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.13em;
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    margin-bottom: 1.6rem;
    color: var(--hero-eyebrow);
  }

  .eyebrow-dot,
  .label-dot {
    width: 8px;
    height: 8px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 14px rgb(255 62 0 / 60%);
  }

  .hero-copy h1 {
    margin: 0;
    font-family: 'Striper Regular', 'Arial', sans-serif;
    font-size: clamp(3.25rem, 5.7vw, 5.25rem);
    font-weight: 400;
    letter-spacing: -0.075em;
    line-height: 0.93;
  }

  .hero-copy h1 span {
    color: var(--accent);
  }

  .hero-description {
    max-width: 440px;
    margin: 1.6rem 0 1.8rem;
    color: var(--hero-muted);
    font-size: 1rem;
    line-height: 1.75;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  }

  .hero-footnote {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    margin-top: 1.5rem;
    color: var(--hero-faint);
    font-size: 0.76rem;
  }

  .hero-art {
    position: relative;
    min-height: 390px;
  }

  .art-glow {
    position: absolute;
    top: 12%;
    right: 1%;
    width: 78%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle, rgb(255 62 0 / 24%), rgb(255 122 77 / 10%) 45%, transparent 70%);
    filter: blur(10px);
  }

  .orbit {
    position: absolute;
    top: 50%;
    left: 50%;
    border: 1px solid var(--hero-orbit);
    border-radius: 50%;
    transform: translate(-50%, -50%) rotate(-20deg);
  }

  .orbit-one {
    width: 108%;
    height: 70%;
  }

  .orbit-two {
    width: 120%;
    height: 85%;
    transform: translate(-50%, -50%) rotate(38deg);
  }

  .preview-window {
    position: absolute;
    top: 50%;
    left: 50%;
    width: min(94%, 385px);
    overflow: hidden;
    border: 1px solid rgb(255 255 255 / 65%);
    border-radius: 13px;
    background: #f5f5ee;
    box-shadow: 0 28px 90px rgb(0 0 0 / 38%);
    color: #1b2019;
    transform: translate(-48%, -48%) rotate(3deg);
  }

  .preview-topbar {
    display: flex;
    height: 39px;
    align-items: center;
    justify-content: space-between;
    padding: 0 0.85rem;
    border-bottom: 1px solid #e4e5dc;
    background: #fbfbf7;
    color: #74786f;
    font-size: 0.65rem;
  }

  .window-dots {
    display: flex;
    gap: 4px;
  }

  .window-dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #d5d7cd;
  }

  .preview-content {
    padding: 1.45rem 1.5rem 1.15rem;
  }

  .preview-kicker {
    color: #777c6f;
    font-size: 0.57rem;
  }

  .preview-title {
    margin-top: 0.45rem;
    font-family: 'Array Regular', sans-serif;
    font-size: clamp(1.65rem, 3vw, 2.1rem);
    letter-spacing: -0.055em;
    line-height: 1.02;
  }

  .preview-rule {
    height: 1px;
    margin: 1rem 0;
    background: #e0e2d8;
  }

  .preview-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.55rem;
  }

  .preview-tile {
    display: flex;
    min-height: 76px;
    flex-direction: column;
    justify-content: space-between;
    padding: 0.65rem;
    border: 1px solid;
    border-radius: 6px;
    cursor: pointer;
  }

  .preview-tile small {
    font-size: 0.58rem;
    font-weight: 700;
  }

  .preview-bottom {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    margin-top: 1rem;
  }

  .preview-bottom-copy {
    display: grid;
    gap: 2px;
    font-size: 0.63rem;
  }

  .preview-bottom-copy small {
    color: #777c72;
    font-size: 0.58rem;
  }

  .preview-arrow {
    display: grid;
    width: 27px;
    height: 27px;
    place-items: center;
    margin-left: auto;
    border-radius: 50%;
    background: var(--chip-bg);
    color: var(--accent);
    font-size: 0.8rem;
  }

  .floating-label {
    position: absolute;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--label-text);
    font-size: 0.55rem;
    white-space: nowrap;
  }

  .label-top {
    top: -2%;
    right: 2%;
    padding: 0.7rem 0.85rem;
    border: 1px solid var(--label-border);
    border-radius: 999px;
    background: var(--label-bg);
    transform: rotate(5deg);
  }

  .label-dot {
    width: 6px;
    height: 6px;
  }

  .label-bottom {
    bottom: -2%;
    left: -1%;
    padding: 0.7rem 0.85rem;
    border: 1px solid var(--label-border);
    border-radius: 999px;
    background: var(--label-bg);
    transform: rotate(-4deg);
  }

  .art-sticker {
    position: absolute;
    right: 1%;
    bottom: 2%;
    display: grid;
    width: 73px;
    height: 73px;
    align-content: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--accent);
    color: #1c0d07;
    font-size: 0.55rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    line-height: 1.15;
    transform: rotate(10deg);
  }

  .art-sticker span {
    position: absolute;
    top: 10px;
    right: 13px;
    font-size: 0.7rem;
  }

  @media (max-width: 900px) {
    .hero-panel {
      grid-template-columns: 1fr 0.8fr;
      padding: 2.5rem;
    }

    .hero-copy h1 {
      font-size: clamp(3.25rem, 7vw, 5rem);
    }

    .hero-art {
      min-height: 345px;
    }

    .preview-window {
      width: 100%;
    }

    .label-top {
      right: -5%;
    }
  }

  @media (max-width: 680px) {
    .hero-panel {
      grid-template-columns: 1fr;
      gap: 0.5rem;
      padding: 2.1rem 1.25rem 1rem;
    }

    .eyebrow {
      margin-bottom: 1.25rem;
      font-size: 0.58rem;
    }

    .hero-copy h1 {
      font-size: clamp(3.45rem, 13vw, 5.2rem);
    }

    .hero-description {
      margin: 1.25rem 0 1.4rem;
      font-size: 0.9rem;
    }

    .hero-footnote {
      margin-top: 1rem;
    }

    .hero-art {
      width: min(100%, 430px);
      min-height: 330px;
      margin: 0 auto;
    }

    .preview-window {
      width: min(86%, 360px);
    }

    .label-top {
      top: 4%;
      right: 0;
    }

    .label-bottom {
      bottom: 4%;
    }

    .art-sticker {
      right: 2%;
      bottom: 0;
      width: 63px;
      height: 63px;
      font-size: 0.48rem;
    }
  }

  @media (max-width: 380px) {
    .hero-actions {
      align-items: stretch;
      flex-direction: column;
    }
  }
</style>
