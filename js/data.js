/* ==========================================================================
   MOONLIT BL — Seed Data, Categories & LocalStorage Persistence Store
   ========================================================================== */

(function (global) {
  const STORAGE_KEYS = {
    POSTS: "moonlit_bl_posts_v1",
    LIKED: "moonlit_bl_liked_v1",
    SAVED: "moonlit_bl_saved_v1",
    THEME: "moonlit_bl_theme_v1",
  };

  const REGIONS = {
    korean: {
      id: "korean",
      name: "Korean BL",
      short: "K-BL",
      pillClass: "pill-korean",
      page: "korean-bl.html",
      banner: "assets/images/korean-bl.svg",
      tagline: "Rain-kissed Seoul nights, poetic slow-burns, and modern webtoon-inspired fantasy.",
      eyebrow: "Seoul Midnight Chronicles",
    },
    thai: {
      id: "thai",
      name: "Thai BL",
      short: "Thai BL",
      pillClass: "pill-thai",
      page: "thai-bl.html",
      banner: "assets/images/thai-bl.svg",
      tagline: "Golden-hour rooftop confessions, campus soulmates, and supernatural fate.",
      eyebrow: "Bangkok Golden Hour",
    },
    chinese: {
      id: "chinese",
      name: "Chinese BL",
      short: "Danmei / C-BL",
      pillClass: "pill-chinese",
      page: "chinese-bl.html",
      banner: "assets/images/chinese-bl.svg",
      tagline: "Ethereal Xianxia realms, lotus pavilions, immortal vows, and destiny across lifetimes.",
      eyebrow: "Danmei & Xianxia Realms",
    },
    taiwanese: {
      id: "taiwanese",
      name: "Taiwanese BL",
      short: "TW-BL",
      pillClass: "pill-taiwanese",
      page: "taiwanese-bl.html",
      banner: "assets/images/taiwanese-bl.svg",
      tagline: "Ocean-breeze nostalgia, poetic cinematography, and tender first-love promises.",
      eyebrow: "Taipei Coastal Twilight",
    },
  };

  const COVER_PRESETS = [
    { label: "Lantern Rooftop", src: "assets/images/hero-banner.svg" },
    { label: "Seoul Rain", src: "assets/images/korean-bl.svg" },
    { label: "Golden Campus", src: "assets/images/thai-bl.svg" },
    { label: "Xianxia Moon", src: "assets/images/chinese-bl.svg" },
    { label: "Ocean Twilight", src: "assets/images/taiwanese-bl.svg" },
    { label: "Soulmate Portal", src: "assets/images/post-soulmate.svg" },
    { label: "Library Sunbeams", src: "assets/images/post-campus.svg" },
    { label: "Crimson Gothic", src: "assets/images/post-vampire.svg" },
    { label: "Bamboo Fireflies", src: "assets/images/post-xianxia.svg" },
  ];

  const SEED_POSTS = [
    /* ---------------- KOREAN BL ---------------- */
    {
      id: "kbl-101",
      region: "korean",
      type: "Fantasy Story",
      drama: "Moonlight Over Hongdae (Original AU)",
      title: "Under One Clear Umbrella: The Memory Keeper of Seoul",
      excerpt:
        "Every time midnight rain falls in Hongdae, Min-jun remembers a lifetime he hasn't lived yet—until Seo-hyun steps under his umbrella with matching silver wrist threads.",
      content: [
        "The neon signs of Hongdae blurred into ribbons of rose and violet against the wet asphalt. Min-jun adjusted the grip on his transparent umbrella, watching raindrops trace slow constellations across the plastic dome.",
        "He had lived twenty-four years believing the faint silver line around his left wrist was nothing more than a pale birthmark. Yet whenever autumn rain arrived, fragments of another era echoed in his chest—a rooftop greenhouse, piano chords in the dark, and someone whispering his name.",
        "Then the bus stop awning sheltered a stranger in a charcoal wool coat. When their eyes met, the silver line on Min-jun's wrist flared with warm starlight. The stranger looked down at his own wrist—glowing identically—and offered a quiet, breathless smile: 'I finally caught up to you in this rain.'",
        "Fans of Semantic Error and The Eighth Sense will adore this slow-burn Seoul fantasy AU where fate refuses to let two souls stay apart across reincarnations."
      ],
      tags: ["Soulmates", "Slow Burn", "Reincarnation", "Rainy Seoul"],
      cover: "assets/images/korean-bl.svg",
      author: "MinhyukDreams",
      date: "2026-12-05",
      likes: 342,
      comments: [
        { author: "Haneul_99", text: "The visual of the glowing silver wrist thread under Hongdae neon gave me instant goosebumps!", date: "2026-12-06" },
        { author: "VelvetSeoul", text: "Please turn this into a multi-chapter series!! Giving huge The Eighth Sense meets fantasy vibes.", date: "2026-12-06" }
      ],
    },
    {
      id: "kbl-102",
      region: "korean",
      type: "Fantasy Story",
      drama: "Crimson Covenant",
      title: "The Silver-Haired Heir Behind the Cathedral Glass",
      excerpt:
        "An art restorer hired to repair a hidden manor's stained glass discovers its nocturnal patron has waited three centuries for the face painted in the mural.",
      content: [
        "No one in Bukchon knew who still owned the walled stone villa above the hill. Ji-hoon only accepted the restoration commission because the pay could save his family's studio.",
        "On the third night, moonlight poured through the crimson rose window he had spent hours cleaning, painting the marble balcony in ruby shadows. That was when Tae-oh stepped out from the archway—silver hair catching the starlight, eyes ancient yet impossibly gentle.",
        "'You always favored that shade of crimson,' Tae-oh murmured, stepping close enough that Ji-hoon could feel the winter chill radiating from his silk lapels. On the cracked mural beside them, the painted knight bore Ji-hoon's exact smile.",
        "A lush gothic K-BL fantasy blending immortal devotion, secret blood oaths, and breathtaking tension."
      ],
      tags: ["Vampire AU", "Gothic Fantasy", "Immortal Love", "Mystery"],
      cover: "assets/images/post-vampire.svg",
      author: "NocturneKBL",
      date: "2026-12-03",
      likes: 289,
      comments: [
        { author: "RoseThorn", text: "Silver-haired vampire + art restorer is literally my favorite BL trope of all time.", date: "2026-12-04" }
      ],
    },
    {
      id: "kbl-103",
      region: "korean",
      type: "Drama Spotlight",
      drama: "Semantic Error & Love for Love's Sake",
      title: "Why Korean BL Cinematics Hit Different: Color, Silence & Gaze",
      excerpt:
        "From razor-sharp frame composition to unspoken tension in university hallways, here is our fan breakdown of the top K-BL fantasy and campus moments.",
      content: [
        "What makes Korean BL feel like pure cinema? It's the mastery of quiet spaces—the five seconds before a confession, the contrast of cool indigo shadows against a single warm streetlamp, and soundtracks that linger long after the credits roll.",
        "In campus classics like Semantic Error or reality-bending gems like Love for Love's Sake, every glance carries narrative weight. Even when a story begins as enemies-to-lovers banter, the emotional payoff feels earned and unforgettable.",
        "Drop your all-time favorite K-BL scene or fantasy re-imagining in the comments below!"
      ],
      tags: ["K-BL Review", "Campus", "Enemies to Lovers", "Cinematography"],
      cover: "assets/images/post-campus.svg",
      author: "SeoulFrame",
      date: "2026-12-01",
      likes: 198,
      comments: [
        { author: "KBLAddict", text: "Love for Love's Sake literally rewired my brain. That ending had me sobbing!", date: "2026-12-02" }
      ],
    },

    /* ---------------- THAI BL ---------------- */
    {
      id: "tbl-201",
      region: "thai",
      type: "Fantasy Story",
      drama: "Sunset on Rooftop 7 (Fan Fiction)",
      title: "Seven Sunsets Before the Time Loop Resets",
      excerpt:
        "Every Friday at sunset on the architecture faculty rooftop, Korn loses his memories of Phum—leaving Phum seven days to make him fall in love all over again.",
      content: [
        "Warm fairy lights swayed above the Bangkok skyline as the sky melted into tangerine and rose-gold. Phum tuned the sixth string of his acoustic guitar, glancing sideways at Korn, who was sketching the horizon with charcoal-smudged fingers.",
        "Only Phum knew this was their fourteenth Friday together. A cursed antique pocket watch from the night market had trapped Korn in a seven-day loop, erasing every confession the moment the seventh sunset faded.",
        "'Why do you look at me like you already know my favorite song?' Korn asked softly, leaning back on his palms.",
        "Phum smiled—half ache, half fierce devotion—and began to play the melody only the two of them had ever written. Even if he had to win Korn's heart a hundred times, he would never stop climbing to this rooftop."
      ],
      tags: ["Time Loop", "Campus", "Music", "Golden Hour"],
      cover: "assets/images/thai-bl.svg",
      author: "SkylinePhum",
      date: "2026-12-06",
      likes: 415,
      comments: [
        { author: "BangkokStars", text: "The acoustic guitar + time loop combo is pure Thai BL perfection!", date: "2026-12-06" },
        { author: "MoonTea", text: "I could literally hear a Thai OST playing in my head while reading this.", date: "2026-12-07" }
      ],
    },
    {
      id: "tbl-202",
      region: "thai",
      type: "Fantasy Story",
      drama: "Lanterns of Chiang Mai (Original AU)",
      title: "The Wish That Pulled Us Across the Starlight Mirror",
      excerpt:
        "During Yi Peng lantern festival, a lonely university swimmer whispers a wish to the sky—and meets his parallel-world soulmate through an antique mirror.",
      content: [
        "Thousands of glowing lanterns rose like captured stars above the river. Win stood alone on his apartment balcony, resting his fingertips against an heirloom mirror whose glass rippled like dark water.",
        "On the other side stood a boy wearing the exact same university jacket—except in that world, the city outside was bathed in violet aurora.",
        "When both pressed their palms to the glass, threads of rose-gold light braided around their wrists, pulling the barrier open just enough for a whisper: 'Don't let go before midnight.'",
        "Inspired by Thai fantasy BLs like Vice Versa and 2gether—pure magic for fans who love parallel universes and fated encounters."
      ],
      tags: ["Parallel World", "Soulmates", "Lantern Festival", "Fantasy"],
      cover: "assets/images/post-soulmate.svg",
      author: "LanternWish",
      date: "2026-12-02",
      likes: 276,
      comments: [
        { author: "ViceVersaFan", text: "Giving major Vice Versa parallel universe vibes!! Love the rose-gold light imagery.", date: "2026-12-03" }
      ],
    },
    {
      id: "tbl-203",
      region: "thai",
      type: "Fan Theory",
      drama: "KinnPorsche / Last Twilight / Bad Buddy",
      title: "Top 5 Thai BL Tropes That Never Fail to Make Us Swoon",
      excerpt:
        "From protective bodyguard tension and rival engineering faculties to poetic rooftop confessions—why Thai BL owns our entire weekend watchlist.",
      content: [
        "Thai BL creators know the secret alchemy of chemistry: playful teasing that shifts into breathtaking vulnerability within a single heartbeat.",
        "Whether it's the fierce loyalty of bodyguard romance, the sun-drenched angst of Last Twilight, or the iconic rooftop kiss of Bad Buddy, Thai BL builds worlds where love feels larger than life.",
        "Which Thai BL couple holds the #1 spot in your heart? Share your comfort rewatch below!"
      ],
      tags: ["Thai BL Guide", "Chemistry", "Comfort Watch", "Soulmates"],
      cover: "assets/images/hero-banner.svg",
      author: "SiamShipper",
      date: "2026-11-29",
      likes: 311,
      comments: [
        { author: "PatPran4Ever", text: "Bad Buddy rooftop scene still lives rent-free in my soul.", date: "2026-11-30" }
      ],
    },

    /* ---------------- CHINESE BL ---------------- */
    {
      id: "cbl-301",
      region: "chinese",
      type: "Fantasy Story",
      drama: "Jade Lotus Pavilion (Danmei AU)",
      title: "Ten Thousand Years Under the Moonlit Lotus Bridge",
      excerpt:
        "A banished sword immortal returns to the misty peaks of Cloud Lotus Sect, only to find his rival cultivator still waiting with a unbroken jade pendant.",
      content: [
        "Silver mist curled around the jade pillars of the lotus pond, where luminescent petals drifted across water as still as black glass. Shen Qingyu paused midway across the arched stone bridge, white sleeves stirring in the mountain wind.",
        "At the opposite end stood Xie Yan in crimson-trimmed obsidian robes—the very Demon Lord the mortal realm claimed had perished three centuries ago.",
        "Between them hovered a single flute note, followed by the soft clink of half a jade pendant. Xie Yan held up the matching half against the full moon.",
        "'You told the heavens you had forgotten me,' Xie Yan whispered, his dark eyes burning with three hundred winters of longing. 'Then why is the lotus pond still blooming in winter for me?'"
      ],
      tags: ["Xianxia", "Danmei", "Enemies to Lovers", "Immortal Vow"],
      cover: "assets/images/chinese-bl.svg",
      author: "LotusSword",
      date: "2026-12-06",
      likes: 488,
      comments: [
        { author: "LanZhanFlute", text: "If you love MDZS and TGCF, this short story hits EVERY emotional chord!!", date: "2026-12-06" },
        { author: "JadeCloud", text: "The line about the lotus pond blooming in winter destroyed me in the best way.", date: "2026-12-07" }
      ],
    },
    {
      id: "cbl-302",
      region: "chinese",
      type: "Fantasy Story",
      drama: "Song of Bamboo & Fireflies",
      title: "Blue Fireflies & The Spirit Flute of Gusu",
      excerpt:
        "Guided by glowing spirit fireflies in a forbidden bamboo grove, a young healer tends to a wounded shadow-sect prince hiding a deadly secret.",
      content: [
        "At midnight, the bamboo forest glowed with thousands of azure fireflies—souls of ancient prayers guarding the hidden spring. Lin Yue knelt beside the stone lantern, wrapping silk bandages around the stranger's sword-scarred wrist.",
        "Rather than flinch, the stranger raised a carved jade flute to his lips and played three notes that calmed the raging spirit energy in the valley.",
        "That night, neither asked which sect the other belonged to. Under the drifting fireflies, two sworn enemies made an unspoken pact to meet again beneath the next full moon."
      ],
      tags: ["Wuxia", "Healer x Prince", "Secret Pact", "Danmei"],
      cover: "assets/images/post-xianxia.svg",
      author: "BambooWhisper",
      date: "2026-12-04",
      likes: 356,
      comments: [
        { author: "DanmeiKeeper", text: "Blue fireflies + jade flute = instant heaven. More chapters please!", date: "2026-12-05" }
      ],
    },
    {
      id: "cbl-303",
      region: "chinese",
      type: "Drama Spotlight",
      drama: "The Untamed & Word of Honor",
      title: "Danmei Devotion: Why 'One Lifetime Is Never Enough' Defines C-BL",
      excerpt:
        "Exploring the poetic symbolism, matching hairpins, roof-tile wine, and epic soulmate bonds that make Chinese BL fantasies timeless.",
      content: [
        "Chinese Danmei and historical BL dramas turn subtle gestures into monumental declarations of love. A ribbon tied around a wrist, a tune composed in secret, or standing against the entire martial world for one person.",
        "Even through poetic censorship, the glances between Wei Wuxian & Lan Wangji or Zhou Zishu & Wen Kexing speak louder than a thousand words.",
        "Drop your favorite Danmei novel or Xianxia ship below so fellow fans can add it to their reading list!"
      ],
      tags: ["Danmei Guide", "Soulmates", "Historical", "Xianxia"],
      cover: "assets/images/chinese-bl.svg",
      author: "CloudRecessFan",
      date: "2026-11-30",
      likes: 394,
      comments: [
        { author: "YilingPatriarch", text: "Forever loyal to Cloud Recesses and Tian Ya Ke!", date: "2026-12-01" }
      ],
    },

    /* ---------------- TAIWANESE BL ---------------- */
    {
      id: "tw-401",
      region: "taiwanese",
      type: "Fantasy Story",
      drama: "Last Train to Tamsui (Original AU)",
      title: "The Station That Only Appears at Coastal Twilight",
      excerpt:
        "Every evening at 6:17 PM, a ghost train stops by the Tamsui sea wall—where Yu-chen meets a boy who vanished from his high school yearbook five years ago.",
      content: [
        "The Pacific Ocean turned molten coral and lavender as the vintage coastal train hummed softly along the cliffside tracks. Yu-chen leaned against the iron railing, camera strap slung over his shoulder, waiting for the exact minute twilight touched the waves.",
        "Just like every Tuesday, Cheng-han stood beside him, wind tangling his dark hair, smiling as if five years hadn't separated their timelines.",
        "'You brought the film camera again,' Cheng-han teased, bumping Yu-chen's shoulder. When Yu-chen raised the lens, Cheng-han didn't fade from the frame—instead, he reached out and interlaced their fingers.",
        "'Stay until the last bell rings,' Yu-chen whispered. In this coastal limbo between memory and dream, Taiwanese romance always finds a way home."
      ],
      tags: ["Coastal Twilight", "Time Slip", "First Love", "Poetic"],
      cover: "assets/images/taiwanese-bl.svg",
      author: "TamsuiBreeze",
      date: "2026-12-05",
      likes: 267,
      comments: [
        { author: "HIStoryLover", text: "Taiwanese BL always captures that bittersweet sea-breeze nostalgia like nowhere else.", date: "2026-12-06" }
      ],
    },
    {
      id: "tw-402",
      region: "taiwanese",
      type: "Fantasy Story",
      drama: "Shared Headphones in Room 304",
      title: "Afternoon Sunbeams & Secret Cassette Tapes",
      excerpt:
        "Two rival debate captains trapped inside the old university library during a typhoon discover their voices are recorded on the same enchanted cassette.",
      content: [
        "Rain drummed rhythmically against the tall library windows while warm amber sunbeams somehow broke through the storm clouds across their desk.",
        "Bo-han slid one side of his wired headphones into Wei-ting's ear. Instead of static, the old cassette played their own unspoken thoughts from every rainy afternoon they had spent secretly watching each other across campus.",
        "Wei-ting froze, cheeks flushing crimson as his own recorded voice whispered: 'I only joined the debate club to sit across from him.'"
      ],
      tags: ["Campus", "Rivals to Lovers", "Magical Realism", "Slow Burn"],
      cover: "assets/images/post-campus.svg",
      author: "TaipeiRain",
      date: "2026-12-02",
      likes: 224,
      comments: [
        { author: "WeBestLoveFan", text: "Wait—this rivals-to-lovers cassette premise is SO cute! Giving We Best Love energy!", date: "2026-12-03" }
      ],
    },
    {
      id: "tw-403",
      region: "taiwanese",
      type: "Drama Spotlight",
      drama: "We Best Love / Unknown / HIStory3: Trapped",
      title: "From HIStory to Unknown: Why Taiwanese BL Melts Every Heart",
      excerpt:
        "Unmatched emotional realism, iconic bridge scenes, and fearless storytelling that made Taiwan the pioneer of Asian BL dramas.",
      content: [
        "Taiwanese BL holds a special crown in fandom history. Whether it's the explosive angst of We Best Love, the fiercely protective love in Unknown, or the unforgettable detective-gangster spark of HIStory3: Trapped, TW-BL never shies away from raw passion.",
        "Add poetic cinematography and indie-rock OSTs, and you get stories you'll rewatch every rainy night.",
        "Tell us which Taiwanese BL drama made you fall in love with the genre!"
      ],
      tags: ["TW-BL Classics", "Drama Guide", "Emotional", "Must Watch"],
      cover: "assets/images/taiwanese-bl.svg",
      author: "FormosaBL",
      date: "2026-11-28",
      likes: 251,
      comments: [
        { author: "TrappedForever", text: "HIStory3: Trapped and Unknown are absolute masterpieces!", date: "2026-11-29" }
      ],
    }
  ];

  let db = null;
  let auth = null;
  let firebaseInitialized = false;

  function isFirebaseConfigured() {
    const cfg = global.FIREBASE_CONFIG;
    return Boolean(
      typeof firebase !== "undefined" &&
      cfg &&
      cfg.apiKey &&
      !String(cfg.apiKey).startsWith("YOUR_") &&
      cfg.projectId &&
      !String(cfg.projectId).startsWith("YOUR_")
    );
  }

  function ensureFirebase() {
    if (!isFirebaseConfigured()) return false;
    if (!firebaseInitialized) {
      if (!firebase.apps.length) {
        firebase.initializeApp(global.FIREBASE_CONFIG);
      }
      db = firebase.firestore();
      auth = firebase.auth();
      firebaseInitialized = true;
    }
    return true;
  }

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function getLocalPosts() {
    const stored = safeParse(localStorage.getItem(STORAGE_KEYS.POSTS), null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(SEED_POSTS));
      return [...SEED_POSTS];
    }
    return stored;
  }

  function saveLocalPosts(posts) {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }

  function isAdminUser(user) {
    if (!user) return false;
    const allowedEmail = (global.MOONLIT_ADMIN_EMAIL || "").trim().toLowerCase();
    if (!allowedEmail) return true;
    return (user.email || "").toLowerCase() === allowedEmail;
  }

  function onAuthChange(callback) {
    if (!ensureFirebase()) {
      callback(null);
      return () => {};
    }
    return auth.onAuthStateChanged((user) => {
      callback(isAdminUser(user) ? user : null);
    });
  }

  function getCurrentAdminUser() {
    if (!ensureFirebase()) return null;
    const user = auth.currentUser;
    return isAdminUser(user) ? user : null;
  }

  async function signInAdmin(email, password) {
    if (!ensureFirebase()) {
      throw new Error("Firebase is not configured yet in js/firebase-config.js");
    }
    const cred = await auth.signInWithEmailAndPassword(email.trim(), password);
    if (!isAdminUser(cred.user)) {
      await auth.signOut();
      throw new Error("This account is not authorized as Admin.");
    }
    return cred.user;
  }

  async function signOutAdmin() {
    if (ensureFirebase()) {
      await auth.signOut();
    }
  }

  async function seedCloudStarterPosts() {
    if (!ensureFirebase()) return false;
    const metaRef = db.collection("meta").doc("seed");
    const metaSnap = await metaRef.get();
    if (metaSnap.exists) return false;

    const existingSnap = await db.collection("posts").limit(1).get();
    if (!existingSnap.empty) {
      await metaRef.set({ seeded: true, seededAt: firebase.firestore.FieldValue.serverTimestamp() });
      return false;
    }

    const batch = db.batch();
    const now = Date.now();
    SEED_POSTS.forEach((post, index) => {
      const ref = db.collection("posts").doc(post.id);
      batch.set(ref, {
        ...post,
        createdAtMs: now - index * 60000,
        createdAt: firebase.firestore.Timestamp.fromMillis(now - index * 60000),
      });
    });
    batch.set(metaRef, { seeded: true, seededAt: firebase.firestore.FieldValue.serverTimestamp() });
    await batch.commit();
    return true;
  }

  async function getPosts() {
    if (!ensureFirebase()) {
      return getLocalPosts();
    }

    try {
      const snap = await db.collection("posts").orderBy("createdAtMs", "desc").get();
      if (snap.empty) {
        const metaSnap = await db.collection("meta").doc("seed").get();
        if (!metaSnap.exists) {
          return [...SEED_POSTS];
        }
        return [];
      }
      return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (err) {
      console.warn("Firestore read failed, falling back to local starter posts:", err);
      return getLocalPosts();
    }
  }

  async function getPostById(id) {
    if (!ensureFirebase()) {
      return getLocalPosts().find((p) => p.id === id) || null;
    }

    try {
      const doc = await db.collection("posts").doc(id).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() };
      }
      return SEED_POSTS.find((p) => p.id === id) || null;
    } catch (err) {
      console.warn("Firestore doc read failed:", err);
      return getLocalPosts().find((p) => p.id === id) || null;
    }
  }

  async function addPost(newPost) {
    const nowMs = Date.now();
    const postPayload = {
      region: newPost.region || "korean",
      type: newPost.type || "Fantasy Story",
      drama: (newPost.drama || "Original BL Fantasy").trim(),
      title: newPost.title.trim(),
      excerpt:
        newPost.excerpt?.trim() ||
        newPost.content[0].slice(0, 155) + (newPost.content[0].length > 155 ? "..." : ""),
      content: Array.isArray(newPost.content) ? newPost.content : [String(newPost.content)],
      tags: newPost.tags && newPost.tags.length ? newPost.tags : ["BL Fantasy"],
      cover: newPost.cover || REGIONS[newPost.region]?.banner || "assets/images/hero-banner.svg",
      author: newPost.author?.trim() || "Moonlit Admin",
      date: new Date().toISOString().slice(0, 10),
      likes: 1,
      comments: [],
      createdAtMs: nowMs,
    };

    if (!ensureFirebase()) {
      const posts = getLocalPosts();
      const localPost = { id: "user-" + nowMs, isUserPost: true, ...postPayload };
      posts.unshift(localPost);
      saveLocalPosts(posts);
      return localPost;
    }

    const ref = await db.collection("posts").add({
      ...postPayload,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    });
    return { id: ref.id, ...postPayload };
  }

  async function deletePost(id) {
    if (!ensureFirebase()) {
      const posts = getLocalPosts().filter((p) => p.id !== id);
      saveLocalPosts(posts);
      return;
    }

    await db.collection("posts").doc(id).delete();
  }

  function getLikedIds() {
    return safeParse(localStorage.getItem(STORAGE_KEYS.LIKED), []);
  }

  async function toggleLike(id) {
    const liked = new Set(getLikedIds());
    let isNowLiked = false;
    let delta = 0;

    if (liked.has(id)) {
      liked.delete(id);
      isNowLiked = false;
      delta = -1;
    } else {
      liked.add(id);
      isNowLiked = true;
      delta = 1;
    }

    localStorage.setItem(STORAGE_KEYS.LIKED, JSON.stringify([...liked]));

    if (!ensureFirebase()) {
      const posts = getLocalPosts();
      const target = posts.find((p) => p.id === id);
      if (target) {
        target.likes = Math.max(0, (target.likes || 0) + delta);
        saveLocalPosts(posts);
      }
      return { isNowLiked, likes: target ? target.likes : 0 };
    }

    try {
      const ref = db.collection("posts").doc(id);
      const snap = await ref.get();
      if (snap.exists) {
        const currentLikes = snap.data().likes || 0;
        const nextLikes = Math.max(0, currentLikes + delta);
        await ref.update({ likes: nextLikes });
        return { isNowLiked, likes: nextLikes };
      }
    } catch (err) {
      console.warn("Cloud like update failed:", err);
    }

    const fallback = SEED_POSTS.find((p) => p.id === id);
    return { isNowLiked, likes: Math.max(0, (fallback?.likes || 0) + (isNowLiked ? 1 : 0)) };
  }

  function getSavedIds() {
    return safeParse(localStorage.getItem(STORAGE_KEYS.SAVED), []);
  }

  function toggleSave(id) {
    const saved = new Set(getSavedIds());
    let isNowSaved = false;
    if (saved.has(id)) {
      saved.delete(id);
      isNowSaved = false;
    } else {
      saved.add(id);
      isNowSaved = true;
    }
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify([...saved]));
    return isNowSaved;
  }

  async function addComment(postId, author, text) {
    const comment = {
      author: author.trim() || "BL Dreamer",
      text: text.trim(),
      date: new Date().toISOString().slice(0, 10),
      createdAtMs: Date.now(),
    };

    if (!ensureFirebase()) {
      const posts = getLocalPosts();
      const target = posts.find((p) => p.id === postId);
      if (!target) return null;
      target.comments = target.comments || [];
      target.comments.unshift(comment);
      saveLocalPosts(posts);
      return comment;
    }

    const ref = db.collection("posts").doc(postId);
    const snap = await ref.get();
    if (!snap.exists) {
      await seedCloudStarterPosts().catch(() => {});
    }
    await ref.update({
      comments: firebase.firestore.FieldValue.arrayUnion(comment),
    });
    return comment;
  }

  function getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  }

  function setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute("data-theme", theme);
  }

  global.BLStore = {
    REGIONS,
    COVER_PRESETS,
    isFirebaseConfigured,
    onAuthChange,
    getCurrentAdminUser,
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
  };
})(window);
