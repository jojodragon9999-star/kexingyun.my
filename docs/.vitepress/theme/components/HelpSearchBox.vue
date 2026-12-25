<script setup lang="ts">
import { ref } from 'vue';

interface SearchResult {
  url: string;
  title: string;
  excerpt: string;
}

const query = ref('');
const results = ref<SearchResult[]>([]);
const loading = ref(false);
const searched = ref(false);
const unavailable = ref(false);

let pagefindInstance: any = null;

async function ensurePagefind() {
  if (pagefindInstance) return pagefindInstance;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    await mod.init();
    pagefindInstance = mod;
    return mod;
  } catch {
    unavailable.value = true;
    return null;
  }
}

async function onSearch() {
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    searched.value = false;
    return;
  }
  loading.value = true;
  searched.value = true;
  const pf = await ensurePagefind();
  if (!pf) {
    loading.value = false;
    return;
  }
  try {
    const res = await pf.search(q);
    const top = res.results.slice(0, 8);
    const items = await Promise.all(top.map((r: any) => r.data()));
    results.value = items.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt || ''
    }));
  } catch {
    results.value = [];
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="kx-help-search" data-pagefind-ignore>
    <div class="kx-search-input-wrap">
      <svg class="kx-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" stroke-linecap="round" />
      </svg>
      <input
        v-model="query"
        type="search"
        class="kx-search-input"
        placeholder="搜索教程与帮助文档，如：Clash、Shadowrocket、IEPL、倍率、连接失败..."
        aria-label="搜索可信云帮助中心文档"
        @input="onSearch"
      />
    </div>

    <div v-if="loading" class="kx-search-status">正在检索相关内容...</div>
    <div v-else-if="unavailable && searched" class="kx-search-status">
      当前为本地开发预览环境，请直接浏览下方分类文档，或在执行构建后使用全文检索。
    </div>
    <div v-else-if="searched && results.length === 0" class="kx-search-status">
      未找到与“{{ query }}”直接匹配的内容，建议尝试更简短的关键词或浏览下方文档分类。
    </div>

    <ul v-if="results.length > 0" class="kx-search-results">
      <li v-for="item in results" :key="item.url">
        <a :href="item.url" class="kx-search-item">
          <strong>{{ item.title }}</strong>
          <p v-html="item.excerpt" />
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kx-help-search {
  margin-bottom: 32px;
}

.kx-search-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.kx-search-icon {
  position: absolute;
  left: 18px;
  color: var(--kx-text-muted);
  pointer-events: none;
}

.kx-search-input {
  width: 100%;
  min-height: 52px;
  padding: 12px 18px 12px 48px;
  border-radius: var(--kx-radius-md);
  border: 1px solid var(--kx-border);
  background: #ffffff;
  font-size: 15px;
  color: var(--kx-navy);
  box-shadow: var(--kx-shadow-xs);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.kx-search-input:focus {
  outline: none;
  border-color: var(--kx-electric);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.kx-search-status {
  margin-top: 12px;
  font-size: 14px;
  color: var(--kx-text-muted);
}

.kx-search-results {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.kx-search-item {
  display: block;
  padding: 16px 18px;
  border-radius: var(--kx-radius-sm);
  background: var(--kx-surface);
  border: 1px solid var(--kx-border);
  text-decoration: none !important;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.kx-search-item:hover {
  border-color: var(--kx-border-strong);
  background: #ffffff;
}

.kx-search-item strong {
  display: block;
  font-size: 15.5px;
  color: var(--kx-navy);
  margin-bottom: 4px;
}

.kx-search-item p {
  margin: 0;
  font-size: 13.5px;
  color: var(--kx-text-secondary);
  line-height: 1.6;
}
</style>
