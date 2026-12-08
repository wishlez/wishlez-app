---
layout: default
title: Wishlez — Make sense of your money
description: Wishlez is a local-first desktop personal-finance app for understanding your cash flow.
---

<section class="hero">
  <div class="container hero-grid">
    <div>
      <p class="eyebrow">Personal finance, with room to grow</p>
      <h1>Make sense of the money moving through your life.</h1>
      <p class="hero-copy">Wishlez is a local-first desktop personal-finance app for understanding where money goes across accounts and over time. Your portfolio is a file you keep and control.</p>
      <div class="hero-actions">
        <a class="button" href="https://github.com/wishlez/wishlez-app/releases">Explore releases <span aria-hidden="true">↗</span></a>
        <a class="button button-secondary" href="https://github.com/wishlez/wishlez-app">View the project <span aria-hidden="true">↗</span></a>
      </div>
      <p class="hero-note">A desktop app in active development. See the changelog for what’s available now.</p>
    </div>
    <div class="hero-art" role="img" aria-label="Illustration of a Wishlez portfolio organized into accounts, transactions, and tags">
      <span class="art-sun" aria-hidden="true"></span>
      <div class="portfolio-card" aria-hidden="true">
        <div class="portfolio-card-top">
          <div>
            <p class="portfolio-card-title">Your portfolio</p>
            <p class="portfolio-card-label">A clear place for your money story</p>
          </div>
          <span class="portfolio-dot"></span>
        </div>
        <ul class="portfolio-list">
          <li><span class="list-icon">◫</span> Accounts</li>
          <li><span class="list-icon">↔</span> Transactions</li>
          <li><span class="list-icon">⌑</span> Tags</li>
        </ul>
      </div>
      <span class="art-caption">Your money, in context</span>
    </div>
  </div>
</section>

<section class="section section-white" id="features">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">A useful foundation</p>
      <h2>Start with the way money actually moves.</h2>
      <p>Wishlez keeps the everyday view approachable while leaving room for more detailed records when you need them.</p>
    </div>
    <div class="feature-grid">
      <article class="feature-card">
        <span class="feature-number">01</span>
        <h3>Organize your accounts</h3>
        <p>Create accounts that reflect how you manage your money, set opening balances, and view their details.</p>
      </article>
      <article class="feature-card">
        <span class="feature-number">02</span>
        <h3>Follow the flow</h3>
        <p>Record and edit transactions to see how money moves between accounts and over time.</p>
      </article>
      <article class="feature-card">
        <span class="feature-number">03</span>
        <h3>Tags for the bigger picture</h3>
        <p>Create and manage tags, then use them to bring extra meaning to transactions and make your portfolio easier to understand.</p>
      </article>
    </div>
  </div>
</section>

<section class="section section-white" id="your-data">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Your data, your choice</p>
      <h2>Financial records that stay in your hands.</h2>
      <p>Wishlez works with portfolio files on your computer, so you can manage your finances without relying on a hosted service.</p>
    </div>
    <div class="feature-grid">
      <article class="feature-card">
        <span class="feature-number">01</span>
        <h3>Work offline</h3>
        <p>Open your portfolio and manage your records on your computer without an internet connection.</p>
      </article>
      <article class="feature-card">
        <span class="feature-number">02</span>
        <h3>Keep your own files</h3>
        <p>Choose where to save your <code>.wfolio</code> file. Close the portfolio before making a separate backup.</p>
      </article>
      <article class="feature-card">
        <span class="feature-number">03</span>
        <h3>Choose how to sync</h3>
        <p>You can use a third-party file-sync service to transfer a copy between devices. Wishlez does not provide built-in syncing.</p>
      </article>
    </div>
    <p class="hero-note">Portfolio files are not encrypted by Wishlez. Protect your device, backups, and any synced copies. To reduce sync conflicts, close the portfolio before copying it to a sync folder, wait for the transfer to finish before opening it elsewhere, and keep separate backups.</p>
  </div>
</section>

<section class="section" id="approach">
  <div class="container approach-panel">
    <div>
      <p class="eyebrow">The Wishlez approach</p>
      <h2>Break it down. Understand the whole.</h2>
    </div>
    <div class="approach-copy">
      <p>Wishlez is inspired by the idea of splitting something into parts to understand it better. Instead of treating your finances as a single number, it helps you consider where money comes from, where it goes, and what it’s for.</p>
      <p>The goal is a clearer picture of your cash flow—one that reflects the details that matter to you.</p>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">Built in the open</p>
      <h2>More ways to understand your money.</h2>
      <p>Wishlez is actively developed. These capabilities are planned, not yet available.</p>
    </div>
    <article class="roadmap-card planned">
      <span class="status-label">Planned</span>
      <ul>
        <li>Importing transactions from other sources</li>
        <li>Automated tagging and richer reconciliation workflows</li>
        <li>Reports that reveal patterns over time</li>
      </ul>
    </article>
  </div>
</section>

<section class="section section-white" id="start">
  <div class="container start-panel">
    <div>
      <p class="eyebrow">For developers</p>
      <h2>Run Wishlez from source.</h2>
      <p>Wishlez is built with Tauri, React, and Rust. The project README has the full local development and release instructions.</p>
      <a class="button" href="https://github.com/wishlez/wishlez-app/blob/main/docs/README.md">Read the setup guide <span aria-hidden="true">↗</span></a>
      <p class="requirements">You’ll need Node.js 22.12+, pnpm, Rust via rustup, and the Tauri platform prerequisites.</p>
    </div>
    <div class="code-card" aria-label="Commands to start Wishlez locally">
      <div class="code-card-header">From the repository root</div>
      <pre><code><span class="prompt">$</span>pnpm install
<span class="prompt">$</span>pnpm tauri dev</code></pre>
    </div>
  </div>
</section>
