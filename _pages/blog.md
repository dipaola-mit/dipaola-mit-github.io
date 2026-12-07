---
layout: page
permalink: /blog/
title: blog
description: "A random assortment of academia, AI, education, and democracy. Inspired by the academic bloggers that came before me (s/o [Crystal Lee](https://crystaljjlee.com/blog/))."
nav: true
nav_order: 5
---

<style>
  .post-description a { color: var(--global-theme-color); }
  .post-index { list-style: none; padding: 0; margin: 0; }
  .post-index li { display: flex; gap: 1.5rem; padding: 0.2rem 0; line-height: 1.5; }
  .post-index .post-date {
    flex: 0 0 auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    color: var(--global-text-color-light);
    white-space: nowrap;
  }
  .post-index a { flex: 1 1 auto; min-width: 0; }
  @media (max-width: 480px) {
    .post-index li { flex-direction: column; gap: 0; padding: 0.4rem 0; }
  }
</style>

<ul class="post-index">
{% for post in site.posts %}
  <li>
    <span class="post-date">{{ post.date | date: "%d %b %Y" }}</span>
    <a href="{% if post.redirect %}{{ post.redirect }}{% else %}{{ post.url | relative_url }}{% endif %}">{{ post.title }}</a>
  </li>
{% endfor %}
</ul>
