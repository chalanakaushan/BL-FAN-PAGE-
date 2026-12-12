/* ==========================================================================
   MOONLIT BL — Shared UI Renderer, Feed Filtering, Post Reader & Composer
   ========================================================================== */

(function (global) {
  const {
    REGIONS,
    COVER_PRESETS,
    isFirebaseConfigured,
    onAuthChange,
    signInAdmin,
    signOutAdmin,
    seedCloudStarterPosts,
    getPosts,
    getPostById,
    addPost,
    deletePost,
    getLikedIds,
    toggleLike,
    getSavedIds,
    toggleSave,
    addComment,
    getTheme,
    setTheme,
  } = global.BLStore;

  const ADMIN_KEY = "cha";
  const ADMIN_STORAGE_KEY = "moonlit_bl_admin_v1";
  let cloudAdminUser = null;
  let authListeners = [];

  function isAdmin() {
    if (isFirebaseConfigured()) {
      return Boolean(cloudAdminUser);
    }
    return localStorage.getItem(ADMIN_STORAGE_KEY) === "true";
  }

  function notifyAuthListeners() {
    const active = isAdmin();
    document.body.classList.toggle("is-admin", active);
    authListeners.forEach((fn) => {
      try {
        fn(active);
      } catch (err) {
        console.error(err);
      }
    });
  }

  function setAdminMode(enabled) {
    if (!isFirebaseConfigured()) {
      if (enabled) {
        localStorage.setItem(ADMIN_STORAGE_KEY, "true");
      } else {
        localStorage.removeItem(ADMIN_STORAGE_KEY);
      }
    }
    notifyAuthListeners();
  }

  function syncAdminModeFromUrl() {
    if (isFirebaseConfigured()) {
      onAuthChange((user) => {
        cloudAdminUser = user;
        notifyAuthListeners();
      });
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const adminParam = params.get("admin");
    if (adminParam === ADMIN_KEY) {
      setAdminMode(true);
      showToast("Admin Mode Unlocked 🔓");
    } else if (adminParam === "logout") {
      setAdminMode(false);
      showToast("Admin Mode Locked 🔒");
    } else {
      notifyAuthListeners();
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    let toast = document.getElementById("bl-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "bl-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  /* ========================================================================
     Shared Header & Footer Initialization
     ======================================================================== */
  function initChrome(activePage) {
    setTheme(getTheme());
    syncAdminModeFromUrl();

    const navPlaceholder = document.getElementById("site-navbar");
    if (navPlaceholder) {
      const savedCount = getSavedIds().length;
      navPlaceholder.innerHTML = `
        <header class="navbar">
          <div class="container nav-inner">
            <a href="index.html" class="brand">
              <div class="brand-icon">🌙</div>
              <div class="brand-text">
                <span class="brand-title">Moonlit BL</span>
                <span class="brand-sub">Fantasy &amp; Fandom</span>
              </div>
            </a>

            <nav>
              <ul class="nav-links" id="nav-links">
                <li><a class="nav-link ${activePage === "home" ? "active" : ""}" href="index.html">Home</a></li>
                <li><a class="nav-link ${activePage === "korean" ? "active" : ""}" href="korean-bl.html">Korean BL</a></li>
                <li><a class="nav-link ${activePage === "thai" ? "active" : ""}" href="thai-bl.html">Thai BL</a></li>
                <li><a class="nav-link ${activePage === "chinese" ? "active" : ""}" href="chinese-bl.html">Chinese BL</a></li>
                <li><a class="nav-link ${activePage === "taiwanese" ? "active" : ""}" href="taiwanese-bl.html">Taiwanese BL</a></li>
                <li><a class="nav-link ${activePage === "saved" ? "active" : ""}" href="saved.html">Saved (<span id="nav-saved-count">${savedCount}</span>)</a></li>
              </ul>
            </nav>

            <div class="nav-actions">
              <button type="button" class="btn btn-secondary btn-sm lang-switch-btn notranslate" id="nav-lang-switch" title="Switch Language">
                🌐 සිංහල
              </button>
              <button class="icon-btn" id="theme-toggle" title="Switch Theme" aria-label="Switch Theme">
                ${getTheme() === "dark" ? "☀️" : "🌙"}
              </button>
              <a href="create-post.html" class="btn btn-primary btn-sm admin-only">+ Create Post</a>
              <button class="icon-btn admin-only" id="admin-lock-btn" title="Lock Admin Mode" aria-label="Lock Admin Mode">🔓</button>
              <button class="icon-btn mobile-toggle" id="mobile-toggle" aria-label="Menu">☰</button>
            </div>
          </div>
        </header>
      `;

      const themeBtn = document.getElementById("theme-toggle");
      themeBtn?.addEventListener("click", () => {
        const next = getTheme() === "dark" ? "light" : "dark";
        setTheme(next);
        themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
        showToast(next === "dark" ? "Midnight Velvet Mode" : "Soft Blossom Mode");
      });

      document.getElementById("admin-lock-btn")?.addEventListener("click", async () => {
        if (isFirebaseConfigured()) {
          await signOutAdmin();
        } else {
          setAdminMode(false);
        }
        showToast("Admin Mode Locked 🔒");
        if (window.location.pathname.endsWith("create-post.html")) {
          window.location.reload();
        }
      });

      const mobileBtn = document.getElementById("mobile-toggle");
      const navLinks = document.getElementById("nav-links");
      mobileBtn?.addEventListener("click", () => {
        navLinks?.classList.toggle("open");
      });

      document.getElementById("nav-lang-switch")?.addEventListener("click", () => {
        global.BLTranslator?.toggleTranslation();
      });
    }

    global.BLTranslator?.initHomeLanguageBar();
    global.BLTranslator?.syncControls();

    const footerPlaceholder = document.getElementById("site-footer");
    if (footerPlaceholder) {
      footerPlaceholder.innerHTML = `
        <footer class="footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="index.html" class="brand" style="margin-bottom: 12px;">
                  <div class="brand-icon">🌙</div>
                  <div class="brand-text">
                    <span class="brand-title">Moonlit BL</span>
                    <span class="brand-sub">BL Fantasy Community</span>
                  </div>
                </a>
                <p style="color: var(--text-muted); font-size: 0.9rem; max-width: 340px;">
                  A cozy sanctuary for Boys' Love fans to share original fantasy stories, drama reviews, soulmate AUs, and comfort ship moments across Asia.
                </p>
              </div>
              <div>
                <h4 class="footer-title">BL Realms</h4>
                <ul class="footer-links">
                  <li><a href="korean-bl.html">Korean BL</a></li>
                  <li><a href="thai-bl.html">Thai BL</a></li>
                  <li><a href="chinese-bl.html">Chinese BL (Danmei)</a></li>
                  <li><a href="taiwanese-bl.html">Taiwanese BL</a></li>
                </ul>
              </div>
              <div>
                <h4 class="footer-title">Community</h4>
                <ul class="footer-links">
                  <li class="admin-only-block"><a href="create-post.html">Write a BL Post</a></li>
                  <li><a href="saved.html">Saved Watchlist</a></li>
                  <li><a href="index.html#feed">Trending Stories</a></li>
                </ul>
              </div>
              <div class="admin-only-block">
                <h4 class="footer-title">Admin Quick Post</h4>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 12px;">
                  Have a BL fantasy or ship review on your mind? Publish it now!
                </p>
                <a href="create-post.html" class="btn btn-primary btn-sm">Publish Now</a>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© 2026 Moonlit BL Fan Community. Made for BL Fantasy Dreamers.</span>
              <span>Korean BL · Thai BL · Chinese BL · Taiwanese BL</span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  function refreshSavedCounter() {
    const el = document.getElementById("nav-saved-count");
    if (el) el.textContent = String(getSavedIds().length);
  }

  /* ========================================================================
     Post Card Renderer
     ======================================================================== */
  function renderPostCard(post) {
    const region = REGIONS[post.region] || REGIONS.korean;
    const likedSet = new Set(getLikedIds());
    const savedSet = new Set(getSavedIds());
    const isLiked = likedSet.has(post.id);
    const isSaved = savedSet.has(post.id);
    const initials = (post.author || "BL").slice(0, 2).toUpperCase();
    const commentCount = (post.comments || []).length;

    return `
      <article class="post-card" data-post-id="${escapeHTML(post.id)}">
        <a href="post.html?id=${encodeURIComponent(post.id)}" class="post-cover-wrap">
          <img class="post-cover" src="${escapeHTML(post.cover)}" alt="${escapeHTML(post.title)}" loading="lazy" />
          <div class="post-cover-badges">
            <span class="region-pill ${region.pillClass}">${escapeHTML(region.name)}</span>
            <span class="type-badge">${escapeHTML(post.type)}</span>
          </div>
        </a>
        <div class="post-body">
          <div class="post-drama">${escapeHTML(post.drama)}</div>
          <h3 class="post-title">
            <a href="post.html?id=${encodeURIComponent(post.id)}">${escapeHTML(post.title)}</a>
          </h3>
          <p class="post-excerpt">${escapeHTML(post.excerpt)}</p>
          <div class="post-tags">
            ${(post.tags || [])
              .slice(0, 3)
              .map((t) => `<span class="tag">#${escapeHTML(t)}</span>`)
              .join("")}
          </div>
          <div class="post-footer">
            <div class="author-info">
              <div class="author-avatar">${escapeHTML(initials)}</div>
              <div>
                <div class="author-name">${escapeHTML(post.author)}</div>
                <div class="post-date">${escapeHTML(post.date)}</div>
              </div>
            </div>
            <div class="post-actions">
              <button class="action-pill js-like-btn ${isLiked ? "liked" : ""}" data-id="${escapeHTML(post.id)}" title="Like post">
                <span>♥</span> <span class="js-like-count">${post.likes}</span>
              </button>
              <a class="action-pill" href="post.html?id=${encodeURIComponent(post.id)}#comments" title="Comments">
                💬 <span>${commentCount}</span>
              </a>
              <button class="action-pill js-save-btn ${isSaved ? "saved" : ""}" data-id="${escapeHTML(post.id)}" title="Save post">
                ${isSaved ? "★" : "☆"}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardActions(container) {
    if (!container) return;
    container.addEventListener("click", async (e) => {
      const likeBtn = e.target.closest(".js-like-btn");
      if (likeBtn) {
        const id = likeBtn.dataset.id;
        const { isNowLiked, likes } = await toggleLike(id);
        likeBtn.classList.toggle("liked", isNowLiked);
        const countEl = likeBtn.querySelector(".js-like-count");
        if (countEl) countEl.textContent = String(likes);
        showToast(isNowLiked ? "Added heart to post ♥" : "Removed heart");
        return;
      }

      const saveBtn = e.target.closest(".js-save-btn");
      if (saveBtn) {
        const id = saveBtn.dataset.id;
        const isNowSaved = toggleSave(id);
        saveBtn.classList.toggle("saved", isNowSaved);
        saveBtn.textContent = isNowSaved ? "★" : "☆";
        refreshSavedCounter();
        showToast(isNowSaved ? "Saved to your BL Watchlist ★" : "Removed from Saved");
      }
    });
  }

  /* ========================================================================
     Feed Controller (Home + All 4 Regional Pages + Saved Page)
     ======================================================================== */
  function initFeed(options = {}) {
    const {
      fixedRegion = "all",
      mode = "feed", // "feed" or "saved"
      gridId = "posts-grid",
      searchId = "search-input",
      sortId = "sort-select",
      regionFilterId = "region-filter",
      typeChipsId = "type-chips",
    } = options;

    const grid = document.getElementById(gridId);
    if (!grid) return;

    const searchInput = document.getElementById(searchId);
    const sortSelect = document.getElementById(sortId);
    const regionSelect = document.getElementById(regionFilterId);
    const chipsContainer = document.getElementById(typeChipsId);

    let activeType = "all";
    let savedTab = "saved";
    let cachedPosts = null;

    async function render() {
      if (!cachedPosts) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><h3>Loading BL stories... 🌙</h3></div>`;
        cachedPosts = await getPosts();
      }
      let posts = [...cachedPosts];

      if (mode === "saved") {
        const ids = new Set(savedTab === "saved" ? getSavedIds() : getLikedIds());
        posts = posts.filter((p) => ids.has(p.id));
      }

      if (fixedRegion !== "all") {
        posts = posts.filter((p) => p.region === fixedRegion);
      } else if (regionSelect && regionSelect.value !== "all") {
        posts = posts.filter((p) => p.region === regionSelect.value);
      }

      if (activeType !== "all") {
        posts = posts.filter((p) => p.type === activeType);
      }

      const query = (searchInput?.value || "").trim().toLowerCase();
      if (query) {
        posts = posts.filter((p) => {
          const haystack = [
            p.title,
            p.drama,
            p.excerpt,
            p.author,
            ...(p.tags || []),
            REGIONS[p.region]?.name || "",
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(query);
        });
      }

      const sortMode = sortSelect?.value || "latest";
      if (sortMode === "popular") {
        posts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
      } else if (sortMode === "discussed") {
        posts.sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0));
      } else {
        posts.sort((a, b) => {
          const msDiff = (b.createdAtMs || 0) - (a.createdAtMs || 0);
          if (msDiff !== 0) return msDiff;
          return b.date > a.date ? 1 : b.date < a.date ? -1 : 0;
        });
      }

      const resultCount = document.getElementById("result-count");
      if (resultCount) {
        resultCount.textContent = `${posts.length} ${posts.length === 1 ? "post" : "posts"}`;
      }

      if (posts.length === 0) {
        const createHref =
          fixedRegion !== "all" ? `create-post.html?region=${fixedRegion}` : "create-post.html";
        const canCreate = mode !== "saved" && isAdmin();
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No BL posts match right now ✨</h3>
            <p>${
              mode === "saved"
                ? "Explore Korean, Thai, Chinese, or Taiwanese BL posts and tap ☆ or ♥ to save your favorites here."
                : "Try clearing your search filter or check back soon for new BL fantasy stories!"
            }</p>
            ${
              canCreate
                ? `<a href="${createHref}" class="btn btn-primary">+ Write a BL Post</a>`
                : `<a href="index.html" class="btn btn-primary">Explore All Stories</a>`
            }
          </div>
        `;
        return;
      }

      grid.innerHTML = posts.map(renderPostCard).join("");
      global.BLTranslator?.reapplyIfActive();
    }

    bindCardActions(grid);

    searchInput?.addEventListener("input", render);
    sortSelect?.addEventListener("change", render);
    regionSelect?.addEventListener("change", render);

    chipsContainer?.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      chipsContainer.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeType = chip.dataset.type || "all";
      render();
    });

    const savedTabs = document.getElementById("saved-tabs");
    savedTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      savedTabs.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      savedTab = btn.dataset.tab || "saved";
      render();
    });

    render();
  }

  async function updateRegionStats() {
    const posts = await getPosts();
    const totalEl = document.getElementById("stat-total-posts");
    if (totalEl) totalEl.textContent = `${posts.length}+`;

    Object.keys(REGIONS).forEach((key) => {
      const countEl = document.getElementById(`count-${key}`);
      if (countEl) {
        const count = posts.filter((p) => p.region === key).length;
        countEl.textContent = `${count} ${count === 1 ? "Post" : "Posts"}`;
      }
    });
    global.BLTranslator?.reapplyIfActive();
  }

  /* ========================================================================
     Post Reader Page (post.html?id=...)
     ======================================================================== */
  async function initPostReader() {
    const root = document.getElementById("reader-root");
    if (!root) return;

    root.innerHTML = `<div class="empty-state"><h3>Loading story... 🌙</h3></div>`;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    let post = null;
    if (id) {
      post = await getPostById(id);
    } else {
      const all = await getPosts();
      post = all[0] || null;
    }

    if (!post) {
      root.innerHTML = `
        <div class="empty-state">
          <h3>Post not found 🌙</h3>
          <p>This story may have been removed or the link is invalid.</p>
          <a href="index.html" class="btn btn-primary">Back to Home</a>
        </div>
      `;
      return;
    }

    document.title = `${post.title} — Moonlit BL`;
    const region = REGIONS[post.region] || REGIONS.korean;
    const isLiked = new Set(getLikedIds()).has(post.id);
    const isSaved = new Set(getSavedIds()).has(post.id);
    const comments = [...(post.comments || [])].sort(
      (a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)
    );

    root.innerHTML = `
      <div style="margin-bottom: 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <a href="${region.page}" class="btn btn-secondary btn-sm">← Back to ${escapeHTML(region.name)}</a>
        <button id="delete-post-btn" class="btn btn-secondary btn-sm admin-only" style="border-color: #ef4444; color: #f87171;">🗑 Delete Post</button>
      </div>

      <article class="reader-hero">
        <img class="reader-cover" src="${escapeHTML(post.cover)}" alt="${escapeHTML(post.title)}" />
        <div class="reader-meta-box">
          <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
            <a href="${region.page}" class="region-pill ${region.pillClass}" style="margin: 0;">${escapeHTML(region.name)}</a>
            <span class="type-badge" style="background: var(--bg-secondary); color: var(--text-primary); border-color: var(--border-subtle);">${escapeHTML(post.type)}</span>
            <span style="font-size: 0.84rem; color: var(--accent-rose); font-weight: 700;">${escapeHTML(post.drama)}</span>
          </div>
          <h1 class="reader-title">${escapeHTML(post.title)}</h1>
          <div class="author-info">
            <div class="author-avatar">${escapeHTML((post.author || "BL").slice(0, 2).toUpperCase())}</div>
            <div>
              <div class="author-name">Posted by ${escapeHTML(post.author)}</div>
              <div class="post-date">${escapeHTML(post.date)}</div>
            </div>
          </div>
        </div>
      </article>

      <section class="reader-content">
        ${(post.content || [])
          .map((para) => `<p>${escapeHTML(para)}</p>`)
          .join("")}

        <div class="post-tags" style="margin-top: 24px; margin-bottom: 0;">
          ${(post.tags || []).map((t) => `<span class="tag">#${escapeHTML(t)}</span>`).join("")}
        </div>

        <div class="reaction-bar">
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button id="reader-like-btn" class="btn btn-secondary btn-sm ${isLiked ? "liked" : ""}" style="${isLiked ? "border-color: var(--accent-rose); color: var(--accent-rose);" : ""}">
              ♥ Love (<span id="reader-like-count">${post.likes}</span>)
            </button>
            <button id="reader-save-btn" class="btn btn-secondary btn-sm" style="${isSaved ? "border-color: var(--accent-gold); color: var(--accent-gold);" : ""}">
              ${isSaved ? "★ Saved in Watchlist" : "☆ Save Post"}
            </button>
          </div>
          <button id="reader-share-btn" class="btn btn-secondary btn-sm">🔗 Copy Post Link</button>
        </div>
      </section>

      <section class="comments-box" id="comments">
        <h2 class="section-title" style="font-size: 1.45rem; margin-bottom: 14px;">
          Fandom Comments (<span id="comment-count">${comments.length}</span>)
        </h2>

        <form id="comment-form" style="margin-bottom: 22px;">
          <div class="form-row" style="margin-bottom: 10px;">
            <input type="text" id="comment-author" class="form-control" placeholder="Your fan nickname (e.g. VelvetShipper)" required />
            <button type="submit" class="btn btn-primary">Post Comment</button>
          </div>
          <textarea id="comment-text" class="form-control" style="min-height: 90px;" placeholder="Share your thoughts, favorite scene, or fantasy theory..." required></textarea>
        </form>

        <div id="comments-list">
          ${renderCommentsList(comments)}
        </div>
      </section>
    `;

    // Related posts
    const relatedEl = document.getElementById("related-posts");
    if (relatedEl) {
      const all = await getPosts();
      const related = all
        .filter((p) => p.id !== post.id && p.region === post.region)
        .slice(0, 3);
      relatedEl.innerHTML = related.map(renderPostCard).join("");
      bindCardActions(relatedEl);
    }

    global.BLTranslator?.reapplyIfActive();

    document.getElementById("reader-like-btn")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      const { isNowLiked, likes } = await toggleLike(post.id);
      document.getElementById("reader-like-count").textContent = String(likes);
      btn.style.borderColor = isNowLiked ? "var(--accent-rose)" : "";
      btn.style.color = isNowLiked ? "var(--accent-rose)" : "";
      showToast(isNowLiked ? "Loved this post ♥" : "Removed love");
    });

    document.getElementById("reader-save-btn")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const nowSaved = toggleSave(post.id);
      btn.textContent = nowSaved ? "★ Saved in Watchlist" : "☆ Save Post";
      btn.style.borderColor = nowSaved ? "var(--accent-gold)" : "";
      btn.style.color = nowSaved ? "var(--accent-gold)" : "";
      refreshSavedCounter();
      showToast(nowSaved ? "Saved to Watchlist ★" : "Removed from Watchlist");
    });

    document.getElementById("reader-share-btn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copied to clipboard!");
      } catch {
        showToast("Copy the URL from your browser bar!");
      }
    });

    document.getElementById("delete-post-btn")?.addEventListener("click", async () => {
      if (!confirm("Delete this post permanently?")) return;
      try {
        await deletePost(post.id);
        showToast("Post deleted");
        setTimeout(() => {
          window.location.href = region.page;
        }, 600);
      } catch (err) {
        showToast("Delete failed: " + (err.message || "Check admin login"));
      }
    });

    document.getElementById("comment-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const authorInput = document.getElementById("comment-author");
      const textInput = document.getElementById("comment-text");
      try {
        const created = await addComment(post.id, authorInput.value, textInput.value);
        if (created) {
          const updated = await getPostById(post.id);
          const sorted = [...(updated?.comments || [created])].sort(
            (a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)
          );
          document.getElementById("comments-list").innerHTML = renderCommentsList(sorted);
          document.getElementById("comment-count").textContent = String(sorted.length);
          textInput.value = "";
          showToast("Comment posted! 💬");
          global.BLTranslator?.reapplyIfActive();
        }
      } catch (err) {
        showToast("Could not post comment: " + (err.message || "Try again"));
      }
    });
  }

  function renderCommentsList(comments) {
    if (!comments || comments.length === 0) {
      return `<p style="color: var(--text-muted); font-size: 0.92rem;">No comments yet. Be the first BL fan to leave your thoughts!</p>`;
    }
    return comments
      .map(
        (c) => `
      <div class="comment-item">
        <div class="comment-head">
          <strong>${escapeHTML(c.author)}</strong>
          <span class="post-date">${escapeHTML(c.date)}</span>
        </div>
        <p class="comment-text">${escapeHTML(c.text)}</p>
      </div>
    `
      )
      .join("");
  }

  /* ========================================================================
     Create Post Page (create-post.html)
     ======================================================================== */
  function compressImageFile(file, maxWidth = 1000, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = evt.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function initCreatePost() {
    const adminGate = document.getElementById("admin-gate");
    const unlockForm = document.getElementById("admin-unlock-form");
    const emailGroup = document.getElementById("admin-email-group");
    const emailInput = document.getElementById("admin-email-input");
    const keyInput = document.getElementById("admin-key-input");
    const gateDesc = document.getElementById("admin-gate-desc");
    const lockBtn = document.getElementById("composer-lock-btn");
    const cloudBadge = document.getElementById("cloud-status-badge");

    const firebaseReady = isFirebaseConfigured();
    if (firebaseReady) {
      if (emailGroup) emailGroup.style.display = "block";
      if (emailInput) emailInput.required = true;
      if (keyInput) keyInput.placeholder = "Enter Admin Password...";
      if (cloudBadge) cloudBadge.textContent = "☁️ Firebase Cloud Connected";
    } else {
      if (gateDesc) {
        gateDesc.textContent =
          "Firebase is not configured yet in js/firebase-config.js (running in Local Mode). Enter your local Admin Key to preview.";
      }
      if (cloudBadge) cloudBadge.textContent = "💾 Local Mode (Add Firebase Config)";
    }

    const syncGateVisibility = () => {
      if (adminGate) {
        adminGate.style.display = isAdmin() ? "none" : "block";
      }
    };
    syncGateVisibility();
    authListeners.push(async (loggedIn) => {
      syncGateVisibility();
      if (loggedIn && firebaseReady) {
        try {
          const seeded = await seedCloudStarterPosts();
          if (seeded) showToast("Starter BL posts synced to Cloud ☁️");
        } catch (err) {
          console.warn("Starter seed skipped:", err);
        }
      }
    });

    unlockForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (firebaseReady) {
        const submitBtn = document.getElementById("admin-login-submit");
        if (submitBtn) submitBtn.disabled = true;
        try {
          await signInAdmin(emailInput.value, keyInput.value);
          await seedCloudStarterPosts().catch(() => {});
          showToast("Signed in to Cloud Admin Studio! 🔓");
        } catch (err) {
          showToast(err.message || "Admin sign-in failed ❌");
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      const entered = keyInput?.value.trim();
      if (entered === ADMIN_KEY) {
        setAdminMode(true);
        syncGateVisibility();
        showToast("Admin Studio Unlocked! 🔓");
      } else {
        showToast("Incorrect Admin Key ❌");
      }
    });

    lockBtn?.addEventListener("click", async () => {
      if (firebaseReady) {
        await signOutAdmin();
      } else {
        setAdminMode(false);
      }
      syncGateVisibility();
      showToast("Admin Mode Locked 🔒");
    });

    const form = document.getElementById("create-post-form");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const preRegion = params.get("region");

    const regionInput = document.getElementById("post-region");
    const typeInput = document.getElementById("post-type");
    const dramaInput = document.getElementById("post-drama");
    const titleInput = document.getElementById("post-title");
    const authorInput = document.getElementById("post-author");
    const tagsInput = document.getElementById("post-tags");
    const contentInput = document.getElementById("post-content");
    const customUrlInput = document.getElementById("post-cover-url");
    const fileUploadInput = document.getElementById("post-cover-file");
    const galleryEl = document.getElementById("cover-picker");
    const previewEl = document.getElementById("live-preview");

    if (preRegion && REGIONS[preRegion]) {
      regionInput.value = preRegion;
    }

    let selectedCover = REGIONS[regionInput.value]?.banner || COVER_PRESETS[0].src;

    if (galleryEl) {
      galleryEl.innerHTML = COVER_PRESETS.map(
        (item, idx) => `
        <div class="cover-option ${idx === 0 ? "selected" : ""}" data-src="${escapeHTML(item.src)}" title="${escapeHTML(item.label)}">
          <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.label)}" />
        </div>
      `
      ).join("");

      const syncGallerySelection = (src) => {
        galleryEl.querySelectorAll(".cover-option").forEach((el) => {
          el.classList.toggle("selected", el.dataset.src === src);
        });
      };
      syncGallerySelection(selectedCover);

      galleryEl.addEventListener("click", (e) => {
        const opt = e.target.closest(".cover-option");
        if (!opt) return;
        selectedCover = opt.dataset.src;
        customUrlInput.value = "";
        syncGallerySelection(selectedCover);
        updatePreview();
      });

      regionInput.addEventListener("change", () => {
        if (!customUrlInput.value && !selectedCover.startsWith("data:")) {
          selectedCover = REGIONS[regionInput.value]?.banner || COVER_PRESETS[0].src;
          syncGallerySelection(selectedCover);
        }
        updatePreview();
      });
    }

    customUrlInput?.addEventListener("input", () => {
      if (customUrlInput.value.trim()) {
        selectedCover = customUrlInput.value.trim();
        updatePreview();
      }
    });

    fileUploadInput?.addEventListener("change", async () => {
      const file = fileUploadInput.files?.[0];
      if (!file) return;
      try {
        selectedCover = await compressImageFile(file, 1000, 0.8);
        customUrlInput.value = "";
        updatePreview();
        showToast("Custom cover image optimized & loaded!");
      } catch {
        showToast("Could not load image file");
      }
    });

    // Quick trope chip filler
    document.getElementById("quick-tropes")?.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      const trope = chip.dataset.trope;
      const current = tagsInput.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (!current.includes(trope)) {
        current.push(trope);
        tagsInput.value = current.join(", ");
        updatePreview();
      }
    });

    function updatePreview() {
      if (!previewEl) return;
      const region = REGIONS[regionInput.value] || REGIONS.korean;
      const title = titleInput.value.trim() || "Your Dreamy BL Fantasy Title...";
      const drama = dramaInput.value.trim() || "Original BL Fantasy AU";
      const author = authorInput.value.trim() || "Moonlit Fan";
      const rawContent = contentInput.value.trim() || "Write your story, drama review, or soulmate fantasy here and see it come alive on the community feed...";
      const tags = tagsInput.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      previewEl.innerHTML = `
        <article class="post-card">
          <div class="post-cover-wrap">
            <img class="post-cover" src="${escapeHTML(selectedCover)}" alt="Preview Cover" />
            <div class="post-cover-badges">
              <span class="region-pill ${region.pillClass}">${escapeHTML(region.name)}</span>
              <span class="type-badge">${escapeHTML(typeInput.value)}</span>
            </div>
          </div>
          <div class="post-body">
            <div class="post-drama">${escapeHTML(drama)}</div>
            <h3 class="post-title">${escapeHTML(title)}</h3>
            <p class="post-excerpt">${escapeHTML(rawContent)}</p>
            <div class="post-tags">
              ${(tags.length ? tags : ["BL Fantasy"]).slice(0, 4).map((t) => `<span class="tag">#${escapeHTML(t)}</span>`).join("")}
            </div>
            <div class="post-footer">
              <div class="author-info">
                <div class="author-avatar">${escapeHTML(author.slice(0, 2).toUpperCase())}</div>
                <div>
                  <div class="author-name">${escapeHTML(author)}</div>
                  <div class="post-date">Just now</div>
                </div>
              </div>
              <div class="post-actions">
                <span class="action-pill">♥ 1</span>
                <span class="action-pill">☆</span>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    [regionInput, typeInput, dramaInput, titleInput, authorInput, tagsInput, contentInput].forEach((el) => {
      el?.addEventListener("input", updatePreview);
    });
    updatePreview();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const paragraphs = contentInput.value
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean);

      if (paragraphs.length === 0) {
        showToast("Please write some story or post content!");
        return;
      }

      const tags = tagsInput.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "⏳ Publishing...";
      }

      try {
        const created = await addPost({
          region: regionInput.value,
          type: typeInput.value,
          drama: dramaInput.value,
          title: titleInput.value,
          author: authorInput.value,
          tags,
          cover: selectedCover,
          content: paragraphs,
        });

        showToast("Your BL post is live for everyone! ✨");
        setTimeout(() => {
          window.location.href = `post.html?id=${encodeURIComponent(created.id)}`;
        }, 650);
      } catch (err) {
        showToast("Publish failed: " + (err.message || "Check Firebase login & rules"));
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "✨ Publish BL Post Now";
        }
      }
    });

    document.getElementById("copy-json-btn")?.addEventListener("click", async () => {
      const paragraphs = contentInput.value
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean);
      const tags = tagsInput.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      if (!titleInput.value.trim() || paragraphs.length === 0) {
        showToast("Fill in Title and Content before copying JSON!");
        return;
      }

      const jsonObj = {
        id: `${regionInput.value.slice(0, 3)}-${Date.now()}`,
        region: regionInput.value,
        type: typeInput.value,
        drama: dramaInput.value.trim() || "Original BL Fantasy",
        title: titleInput.value.trim(),
        excerpt: paragraphs[0].slice(0, 155) + (paragraphs[0].length > 155 ? "..." : ""),
        content: paragraphs,
        tags: tags.length ? tags : ["BL Fantasy"],
        cover: selectedCover,
        author: authorInput.value.trim() || "Moonlit Admin",
        date: new Date().toISOString().slice(0, 10),
        likes: 1,
        comments: [],
      };

      const snippet = JSON.stringify(jsonObj, null, 2) + ",";
      try {
        await navigator.clipboard.writeText(snippet);
        showToast("Copied Post JSON! Paste into SEED_POSTS in js/data.js 📋");
      } catch {
        prompt("Copy this Post JSON and paste into SEED_POSTS in js/data.js:", snippet);
      }
    });
  }

  global.BLApp = {
    initChrome,
    initFeed,
    updateRegionStats,
    initPostReader,
    initCreatePost,
  };
})(window);
