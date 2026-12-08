---
layout: default
title: Wishlez backlog
description: Explore the Wishlez project backlog, grouped by its current board lists.
permalink: /backlog/
---

<section class="backlog-page">
  <div class="container">
    <header class="backlog-heading">
      <p class="eyebrow">Project notes</p>
      <h1>The backlog, in the open.</h1>
      <p>Browse what’s being explored, worked on, completed, or set aside. Each card opens with its original notes and decisions.</p>
    </header>

    <aside class="backlog-note">
      <span aria-hidden="true">↗</span>
      <div>Use <strong><a href="https://github.com/cdevroe/signboard">Signboard</a></strong> to open and manage the backlog board in <code>docs/Wishlez</code>.</div>
    </aside>

    {% include backlog-section.html title="Technical" anchor="technical" path_prefix="Wishlez/000-Technical todo-stock/" open="true" %}
    {% include backlog-section.html title="Features" anchor="features" path_prefix="Wishlez/001-Features todo-stock/" open="true" %}
    {% include backlog-section.html title="In progress" anchor="in-progress" path_prefix="Wishlez/002-In progress-stock/" open="true" %}
    {% include backlog-section.html title="Done" anchor="done" path_prefix="Wishlez/003-Done-stock/" %}
    {% include backlog-section.html title="Cancelled" anchor="cancelled" path_prefix="Wishlez/004-Cancelled-stock/" %}
  </div>
</section>
