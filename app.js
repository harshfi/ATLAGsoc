(function () {
  const STORAGE_KEYS = {
    POSTS: "alta_blog_posts_v1",
    BOOKMARKS: "alta_blog_bookmarks_v1",
    LIKED: "alta_blog_liked_v1",
    THEME: "alta_blog_theme_v1"
  };

  let state = {
    posts: [],
    bookmarks: new Set(),
    liked: new Set(),
    category: "All",
    search: "",
    savedOnly: false,
    activePostId: null
  };

  // DOM Elements
  const els = {
    featured: document.getElementById("featured-section"),
    grid: document.getElementById("posts-grid"),
    emptyState: document.getElementById("empty-state"),
    resultsCount: document.getElementById("results-count"),
    categoryPills: document.getElementById("category-pills"),
    searchInput: document.getElementById("search-input"),
    savedFilterBtn: document.getElementById("saved-filter-btn"),
    savedCount: document.getElementById("saved-count"),
    themeToggle: document.getElementById("theme-toggle"),
    newPostBtn: document.getElementById("new-post-btn"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    resetDemoBtn: document.getElementById("reset-demo-btn"),
    brandHome: document.getElementById("brand-home"),
    newsletterForm: document.getElementById("newsletter-form"),
    newsletterEmail: document.getElementById("newsletter-email"),
    newsletterFeedback: document.getElementById("newsletter-feedback"),
    readingProgress: document.getElementById("reading-progress"),

    // Reader modal
    readerModal: document.getElementById("reader-modal"),
    readerCategory: document.getElementById("reader-category"),
    readerDate: document.getElementById("reader-date"),
    readerReadtime: document.getElementById("reader-readtime"),
    readerTitle: document.getElementById("reader-title"),
    readerExcerpt: document.getElementById("reader-excerpt"),
    readerAvatar: document.getElementById("reader-avatar"),
    readerAuthor: document.getElementById("reader-author"),
    readerRole: document.getElementById("reader-role"),
    readerCover: document.getElementById("reader-cover"),
    readerBody: document.getElementById("reader-body"),
    readerTags: document.getElementById("reader-tags"),
    readerLikeBtn: document.getElementById("reader-like-btn"),
    readerLikeCount: document.getElementById("reader-like-count"),
    readerBookmarkBtn: document.getElementById("reader-bookmark-btn"),
    readerBookmarkLabel: document.getElementById("reader-bookmark-label"),
    readerDeleteBtn: document.getElementById("reader-delete-btn"),
    commentsCount: document.getElementById("comments-count"),
    commentsList: document.getElementById("comments-list"),
    commentForm: document.getElementById("comment-form"),
    commentAuthor: document.getElementById("comment-author"),
    commentText: document.getElementById("comment-text"),

    // Editor modal
    editorModal: document.getElementById("editor-modal"),
    postForm: document.getElementById("post-form"),
    postTitle: document.getElementById("post-title"),
    postCategory: document.getElementById("post-category"),
    postAuthor: document.getElementById("post-author"),
    postTags: document.getElementById("post-tags"),
    postPalette: document.getElementById("post-palette"),
    postExcerpt: document.getElementById("post-excerpt"),
    postBody: document.getElementById("post-body")
  };

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();
    loadTheme();
    loadState();
    bindEvents();
    render();
  }

  function loadTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_KEYS.THEME, next);
  }

  function loadState() {
    try {
      const rawPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
      state.posts = rawPosts ? JSON.parse(rawPosts) : structuredClone(window.SEED_POSTS);
    } catch {
      state.posts = structuredClone(window.SEED_POSTS);
    }

    try {
      const rawBookmarks = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS) || "[]");
      state.bookmarks = new Set(rawBookmarks);
    } catch {
      state.bookmarks = new Set();
    }

    try {
      const rawLiked = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKED) || "[]");
      state.liked = new Set(rawLiked);
    } catch {
      state.liked = new Set();
    }
  }

  function savePosts() {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(state.posts));
  }

  function saveBookmarks() {
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify([...state.bookmarks]));
  }

  function saveLiked() {
    localStorage.setItem(STORAGE_KEYS.LIKED, JSON.stringify([...state.liked]));
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(escapedText) {
    return escapedText.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function renderArticleBody(rawBody) {
    const blocks = String(rawBody).trim().split(/\n\s*\n/);
    return blocks
      .map((block) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("## ")) {
          return `<h2>${formatInlineCode(escapeHTML(trimmed.slice(3)))}</h2>`;
        }
        if (trimmed.startsWith("> ")) {
          const quoteText = trimmed
            .split("\n")
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ");
          return `<blockquote>${formatInlineCode(escapeHTML(quoteText))}</blockquote>`;
        }
        return `<p>${formatInlineCode(escapeHTML(trimmed)).replace(/\n/g, "<br>")}</p>`;
      })
      .join("");
  }

  function estimateReadTime(text) {
    const words = String(text).trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.ceil(words / 200));
    return `${mins} min read`;
  }

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function getInitials(name) {
    return String(name)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((n) => n[0]?.toUpperCase() || "")
      .join("") || "A";
  }

  function getFilteredPosts() {
    const q = state.search.trim().toLowerCase();
    return state.posts.filter((post) => {
      if (state.savedOnly && !state.bookmarks.has(post.id)) return false;
      if (state.category !== "All" && post.category !== state.category) return false;
      if (!q) return true;
      const haystack = [
        post.title,
        post.excerpt,
        post.author,
        post.category,
        ...(post.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function render() {
    els.savedCount.textContent = state.bookmarks.size;
    els.savedFilterBtn.classList.toggle("active", state.savedOnly);

    const filtered = getFilteredPosts();
    const showFeatured =
      !state.savedOnly && state.category === "All" && !state.search.trim() && filtered.length > 0;

    let featuredPost = null;
    let gridPosts = filtered;

    if (showFeatured) {
      featuredPost = filtered.find((p) => p.featured) || filtered[0];
      gridPosts = filtered.filter((p) => p.id !== featuredPost.id);
    }

    renderFeatured(featuredPost);
    renderGrid(gridPosts, filtered.length);
  }

  function renderFeatured(post) {
    if (!post) {
      els.featured.innerHTML = "";
      els.featured.classList.add("hidden");
      return;
    }

    els.featured.classList.remove("hidden");
    els.featured.innerHTML = `
      <article class="featured-card" data-post-id="${escapeHTML(post.id)}" tabindex="0">
        <div>
          <div class="featured-eyebrow">
            <span>Featured Story</span>
            <span>&middot;</span>
            <span>${escapeHTML(post.category)}</span>
          </div>
          <h1 class="featured-title">${escapeHTML(post.title)}</h1>
          <p class="featured-excerpt">${escapeHTML(post.excerpt)}</p>
          <div class="post-card-footer" style="border-top:none; padding-top:0;">
            <div class="author-mini">
              <span class="avatar-sm">${escapeHTML(getInitials(post.author))}</span>
              <span>${escapeHTML(post.author)}</span>
              <span style="color:var(--text-faint);font-weight:400;">&middot; ${formatDate(post.date)} &middot; ${estimateReadTime(post.body)}</span>
            </div>
          </div>
        </div>
        <div class="featured-cover">
          ${window.renderCoverSVG(post.palette, post.variant)}
        </div>
      </article>
    `;
  }

  function renderGrid(posts, totalMatching) {
    if (totalMatching === 0) {
      els.grid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      els.resultsCount.textContent = "0 stories";
      return;
    }

    els.emptyState.classList.add("hidden");
    const label = state.savedOnly ? "saved" : state.category === "All" ? "total" : state.category;
    els.resultsCount.textContent = `Showing ${totalMatching} ${label} ${totalMatching === 1 ? "story" : "stories"}`;

    els.grid.innerHTML = posts
      .map((post) => {
        const isSaved = state.bookmarks.has(post.id);
        return `
          <article class="post-card" data-post-id="${escapeHTML(post.id)}" tabindex="0">
            <div class="post-cover">
              ${window.renderCoverSVG(post.palette, post.variant)}
            </div>
            <div class="post-card-body">
              <div class="post-meta-top">
                <span class="category-tag">${escapeHTML(post.category)}</span>
                <span>${estimateReadTime(post.body)}</span>
              </div>
              <h2 class="post-card-title">${escapeHTML(post.title)}</h2>
              <p class="post-card-excerpt">${escapeHTML(post.excerpt)}</p>
              <div class="post-card-footer">
                <div class="author-mini">
                  <span class="avatar-sm">${escapeHTML(getInitials(post.author))}</span>
                  <span>${escapeHTML(post.author)}</span>
                </div>
                <div class="card-stats">
                  <span title="Likes">&hearts; ${post.likes || 0}</span>
                  ${isSaved ? '<span title="Saved" style="color:var(--accent);">★</span>' : ""}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openReader(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;

    state.activePostId = postId;
    els.readerCategory.textContent = post.category;
    els.readerDate.textContent = formatDate(post.date);
    els.readerReadtime.textContent = estimateReadTime(post.body);
    els.readerTitle.textContent = post.title;
    els.readerExcerpt.textContent = post.excerpt;
    els.readerAvatar.textContent = getInitials(post.author);
    els.readerAuthor.textContent = post.author;
    els.readerRole.textContent = post.role || "Contributor";
    els.readerCover.innerHTML = window.renderCoverSVG(post.palette, post.variant);
    els.readerBody.innerHTML = renderArticleBody(post.body);

    els.readerTags.innerHTML = (post.tags || [])
      .map((tag) => `<span class="tag-chip">#${escapeHTML(tag)}</span>`)
      .join("");

    els.readerDeleteBtn.classList.toggle("hidden", !post.isUserCreated);

    updateReaderActions(post);
    renderComments(post);

    els.readerModal.classList.remove("hidden");
    els.readerModal.scrollTop = 0;
    document.body.style.overflow = "hidden";
    updateReadingProgress();
  }

  function updateReaderActions(post) {
    const isLiked = state.liked.has(post.id);
    const isSaved = state.bookmarks.has(post.id);
    els.readerLikeBtn.classList.toggle("active", isLiked);
    els.readerLikeCount.textContent = post.likes || 0;
    els.readerBookmarkBtn.classList.toggle("active", isSaved);
    els.readerBookmarkLabel.textContent = isSaved ? "Saved" : "Save";
  }

  function renderComments(post) {
    const comments = post.comments || [];
    els.commentsCount.textContent = comments.length;
    if (comments.length === 0) {
      els.commentsList.innerHTML = `<p style="color:var(--text-faint);font-size:0.9rem;">No responses yet. Start the conversation above.</p>`;
      return;
    }
    els.commentsList.innerHTML = comments
      .map(
        (c) => `
        <div class="comment-item">
          <div class="comment-header">
            <span class="comment-author">${escapeHTML(c.author)}</span>
            <span class="comment-date">${formatDate(c.date)}</span>
          </div>
          <p class="comment-body">${escapeHTML(c.text)}</p>
        </div>`
      )
      .join("");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
    document.body.style.overflow = "";
    if (modalEl === els.readerModal) {
      state.activePostId = null;
      els.readingProgress.style.width = "0%";
    }
  }

  function updateReadingProgress() {
    if (els.readerModal.classList.contains("hidden")) {
      els.readingProgress.style.width = "0%";
      return;
    }
    const maxScroll = els.readerModal.scrollHeight - els.readerModal.clientHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.round((els.readerModal.scrollTop / maxScroll) * 100)) : 100;
    els.readingProgress.style.width = `${pct}%`;
  }

  function bindEvents() {
    els.themeToggle.addEventListener("click", toggleTheme);

    els.brandHome.addEventListener("click", (e) => {
      e.preventDefault();
      resetFilters();
    });

    els.categoryPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.category = btn.dataset.category;
      els.categoryPills.querySelectorAll(".pill").forEach((p) => {
        const active = p === btn;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      render();
    });

    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      render();
    });

    els.savedFilterBtn.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      render();
    });

    els.resetFiltersBtn.addEventListener("click", resetFilters);

    els.resetDemoBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.POSTS);
      localStorage.removeItem(STORAGE_KEYS.BOOKMARKS);
      localStorage.removeItem(STORAGE_KEYS.LIKED);
      loadState();
      resetFilters();
    });

    // Open article from featured or grid
    [els.featured, els.grid].forEach((container) => {
      container.addEventListener("click", (e) => {
        const card = e.target.closest("[data-post-id]");
        if (card) openReader(card.dataset.postId);
      });
      container.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const card = e.target.closest("[data-post-id]");
          if (card) openReader(card.dataset.postId);
        }
      });
    });

    // Modal close handlers
    document.querySelectorAll('[data-close="reader"]').forEach((el) => {
      el.addEventListener("click", () => closeModal(els.readerModal));
    });
    document.querySelectorAll('[data-close="editor"]').forEach((el) => {
      el.addEventListener("click", () => closeModal(els.editorModal));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.readerModal.classList.contains("hidden")) closeModal(els.readerModal);
        if (!els.editorModal.classList.contains("hidden")) closeModal(els.editorModal);
      }
    });

    els.readerModal.addEventListener("scroll", updateReadingProgress);

    // Reader actions
    els.readerLikeBtn.addEventListener("click", () => {
      const post = state.posts.find((p) => p.id === state.activePostId);
      if (!post) return;
      if (state.liked.has(post.id)) {
        state.liked.delete(post.id);
        post.likes = Math.max(0, (post.likes || 1) - 1);
      } else {
        state.liked.add(post.id);
        post.likes = (post.likes || 0) + 1;
      }
      saveLiked();
      savePosts();
      updateReaderActions(post);
      render();
    });

    els.readerBookmarkBtn.addEventListener("click", () => {
      const post = state.posts.find((p) => p.id === state.activePostId);
      if (!post) return;
      if (state.bookmarks.has(post.id)) {
        state.bookmarks.delete(post.id);
      } else {
        state.bookmarks.add(post.id);
      }
      saveBookmarks();
      updateReaderActions(post);
      render();
    });

    els.readerDeleteBtn.addEventListener("click", () => {
      if (!state.activePostId) return;
      state.posts = state.posts.filter((p) => p.id !== state.activePostId);
      state.bookmarks.delete(state.activePostId);
      state.liked.delete(state.activePostId);
      savePosts();
      saveBookmarks();
      saveLiked();
      closeModal(els.readerModal);
      render();
    });

    els.commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const post = state.posts.find((p) => p.id === state.activePostId);
      if (!post) return;
      const author = els.commentAuthor.value.trim();
      const text = els.commentText.value.trim();
      if (!author || !text) return;

      post.comments = post.comments || [];
      post.comments.unshift({
        id: "c-" + Date.now(),
        author,
        date: new Date().toISOString().slice(0, 10),
        text
      });
      savePosts();
      renderComments(post);
      els.commentForm.reset();
    });

    // Editor modal
    els.newPostBtn.addEventListener("click", () => {
      els.editorModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      els.postTitle.focus();
    });

    els.postForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const tags = els.postTags.value
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

      const newPost = {
        id: "post-" + Date.now(),
        featured: false,
        isUserCreated: true,
        title: els.postTitle.value.trim(),
        category: els.postCategory.value,
        author: els.postAuthor.value.trim(),
        role: "Guest Author",
        date: new Date().toISOString().slice(0, 10),
        palette: els.postPalette.value,
        variant: Math.floor(Math.random() * 4),
        tags: tags.length ? tags : ["story"],
        excerpt: els.postExcerpt.value.trim(),
        body: els.postBody.value.trim(),
        likes: 0,
        comments: []
      };

      state.posts.unshift(newPost);
      savePosts();
      els.postForm.reset();
      closeModal(els.editorModal);
      resetFilters();
      openReader(newPost.id);
    });

    // Newsletter
    els.newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = els.newsletterEmail.value.trim();
      if (!email) return;
      els.newsletterFeedback.textContent = `Subscribed ${email} to the Sunday dispatch.`;
      els.newsletterForm.reset();
    });
  }

  function resetFilters() {
    state.category = "All";
    state.search = "";
    state.savedOnly = false;
    els.searchInput.value = "";
    els.categoryPills.querySelectorAll(".pill").forEach((p) => {
      const isAll = p.dataset.category === "All";
      p.classList.toggle("active", isAll);
      p.setAttribute("aria-selected", String(isAll));
    });
    render();
  }

  init();
})();
