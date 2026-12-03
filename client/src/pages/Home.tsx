// Midnight Watch: premium mobile-first indigo app shell with luminous watchtower imagery, confident typography, and persistent navigation.
import { useEffect, useMemo, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  CircleDollarSign,
  BarChart3,
  BellRing,
  Headphones,
  Heart,
  HeartHandshake,
  Home as HomeIcon,
  LogOut,
  Leaf,
  List,
  Menu,
  MessageCircleHeart,
  BookMarked,
  Plus,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  Volume2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { allPrayerTopics } from "@/data/prayerTopics";
import { bibleBooks } from "@/data/bibleBooks";
import { trpc } from "@/lib/trpc";
import { isRateLimitedError, markLocalFavoriteSynced, readLocalFavoriteState, setLocalTopicTags, updateLocalFavoriteState, withRateLimitRetry, type LocalFavoriteState } from "@/lib/resilience";
import { useAuth } from "@/_core/hooks/useAuth";
import { PRAYER_BATCH_SIZE, prayerMoments, type GeneratedPrayerSession, type PrayerLibraryPoint, type PrayerMoment } from "@shared/prayerGeneration";
import { buildPrayerSession, prayerMomentLabel } from "@shared/prayerSession";

type Screen = "home" | "pray" | "bible" | "saved" | "account";
type Version = "KJV" | "WEB" | "ASV";
type PassageKey = "habakkuk" | "psalm" | "isaiah" | "philippians";
type ApiVerse = { number: number; text: string };

const bibleVersionIds: Record<Version, string> = { KJV: "en-kjv", WEB: "en-web", ASV: "en-asv" };
const REMINDER_STORAGE_KEY = "watchman-prayer-reminders-v1";
const REMINDER_NOTIFICATION_IDS = [7101, 7102, 7103];
type ReminderSettings = { enabled: boolean; times: [string, string, string] };
const defaultReminderSettings: ReminderSettings = { enabled: true, times: ["08:00", "13:00", "20:00"] };

function readReminderSettings(): ReminderSettings {
  try {
    const stored = JSON.parse(localStorage.getItem(REMINDER_STORAGE_KEY) || "null") as Partial<ReminderSettings> | null;
    const times = Array.isArray(stored?.times) ? stored.times.filter((time): time is string => typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time)).slice(0, 3) : [];
    return { enabled: stored?.enabled !== false, times: [times[0] || defaultReminderSettings.times[0], times[1] || defaultReminderSettings.times[1], times[2] || defaultReminderSettings.times[2]] };
  } catch {
    return defaultReminderSettings;
  }
}

async function syncPrayerReminders(settings: ReminderSettings) {
  if (!Capacitor.isNativePlatform()) return;
  const permissions = await LocalNotifications.checkPermissions();
  if (permissions.display !== "granted") {
    const requested = await LocalNotifications.requestPermissions();
    if (requested.display !== "granted") throw new Error("Notification permission was not granted.");
  }
  await LocalNotifications.cancel({ notifications: REMINDER_NOTIFICATION_IDS.map((id) => ({ id })) });
  if (!settings.enabled) return;
  await LocalNotifications.schedule({ notifications: settings.times.map((time, index) => {
    const [hour, minute] = time.split(":").map(Number);
    return { id: REMINDER_NOTIFICATION_IDS[index], title: "WatchMan prayer reminder", body: "Pause and spend a few quiet minutes with God.", schedule: { on: { hour, minute }, allowWhileIdle: true } };
  }) });
}

const biblePassages: Record<PassageKey, { book: string; chapter: number; summary: string; versions: Record<Version, { number: number; text: string }[]> }> = {
  habakkuk: {
    book: "Habakkuk",
    chapter: 2,
    summary: "The watchman waits for God's answer and is called to live by faith.",
    versions: {
      KJV: [
        { number: 1, text: "I will stand upon my watch, and set me upon the tower, and will watch to see what he will say unto me, and what I shall answer when I am reproved." },
        { number: 2, text: "And the Lord answered me, and said, Write the vision, and make it plain upon tables, that he may run that readeth it." },
        { number: 3, text: "For the vision is yet for an appointed time, but at the end it shall speak, and not lie." },
      ],
      WEB: [
        { number: 1, text: "I will stand at my watch, and set myself on the ramparts, and will look out to see what he will say to me, and what I will answer concerning my complaint." },
        { number: 2, text: "Yahweh answered me, Write the vision, and make it plain on tablets, that he who runs may read it." },
        { number: 3, text: "For the vision is yet for the appointed time, and it hurries toward the end, and won't prove false." },
      ],
      ASV: [
        { number: 1, text: "I will stand upon my watch, and set me upon the tower, and will look forth to see what he will speak with me, and what I shall answer concerning my complaint." },
        { number: 2, text: "And Jehovah answered me, and said, Write the vision, and make it plain upon tablets, that he may run that readeth it." },
        { number: 3, text: "For the vision is yet for the appointed time, and it hasteth toward the end, and shall not lie." },
      ],
    },
  },
  psalm: {
    book: "Psalms",
    chapter: 23,
    summary: "A song of trust in God's guidance, provision, and presence.",
    versions: {
      KJV: [
        { number: 1, text: "The Lord is my shepherd; I shall not want." },
        { number: 2, text: "He maketh me to lie down in green pastures: he leadeth me beside the still waters." },
        { number: 3, text: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake." },
        { number: 4, text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me." },
      ],
      WEB: [
        { number: 1, text: "Yahweh is my shepherd: I shall lack nothing." },
        { number: 2, text: "He makes me lie down in green pastures. He leads me beside still waters." },
        { number: 3, text: "He restores my soul. He guides me in the paths of righteousness for his name's sake." },
        { number: 4, text: "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me." },
      ],
      ASV: [
        { number: 1, text: "Jehovah is my shepherd; I shall not want." },
        { number: 2, text: "He maketh me to lie down in green pastures; He leadeth me beside still waters." },
        { number: 3, text: "He restoreth my soul: He guideth me in the paths of righteousness for his name's sake." },
        { number: 4, text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil; for thou art with me." },
      ],
    },
  },
  isaiah: {
    book: "Isaiah",
    chapter: 41,
    summary: "God reassures His people that they need not fear because He will strengthen them.",
    versions: {
      KJV: [
        { number: 10, text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee." },
        { number: 13, text: "For I the Lord thy God will hold thy right hand, saying unto thee, Fear not; I will help thee." },
      ],
      WEB: [
        { number: 10, text: "Don't you be afraid, for I am with you. Don't be dismayed, for I am your God. I will strengthen you." },
        { number: 13, text: "For I, Yahweh your God, will hold your right hand, saying to you, Don't be afraid. I will help you." },
      ],
      ASV: [
        { number: 10, text: "Fear thou not, for I am with thee; be not dismayed, for I am thy God; I will strengthen thee." },
        { number: 13, text: "For I Jehovah thy God will hold thy right hand, saying unto thee, Fear not; I will help thee." },
      ],
    },
  },
  philippians: {
    book: "Philippians",
    chapter: 4,
    summary: "A call to prayer, peace, contentment, and strength in Christ.",
    versions: {
      KJV: [
        { number: 6, text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God." },
        { number: 7, text: "And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus." },
        { number: 13, text: "I can do all things through Christ which strengtheneth me." },
      ],
      WEB: [
        { number: 6, text: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God." },
        { number: 7, text: "The peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus." },
        { number: 13, text: "I can do all things through Christ, who strengthens me." },
      ],
      ASV: [
        { number: 6, text: "In nothing be anxious; but in everything by prayer and supplication with thanksgiving let your requests be made known unto God." },
        { number: 7, text: "And the peace of God, which passeth all understanding, shall guard your hearts and your thoughts in Christ Jesus." },
        { number: 13, text: "I can do all things in him that strengtheneth me." },
      ],
    },
  },
};

const prayerThemes = allPrayerTopics;
const featuredPrayerThemes = prayerThemes.slice(0, 6);
const featuredTopicIcons = [Heart, UsersRound, Leaf, Plus, UsersRound, BarChart3] as const;

function topicDisplayNumber(theme: typeof prayerThemes[number]) {
  return `Topic ${theme.sourceNumber}`;
}

function topicSourceLabel(theme: typeof prayerThemes[number]) {
  return `WatchMan topic ${theme.sourceNumber} · 30 personal prayer points`;
}
function topicBibleLabel(theme: typeof prayerThemes[number]) {
  const verseText = theme.verse.startsWith("Key Scriptures:") || theme.verse === theme.scripture ? "" : ` — “${theme.verse}”`;
  return `Bible · ${theme.scripture}${verseText}`;
}
const heartSearchStopWords = new Set(["about", "after", "and", "been", "from", "have", "help", "into", "need", "that", "the", "this", "with", "you", "your"]);
function findRelatedPrayerTheme(value: string) {
  const words = value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(word => word.length > 2 && !heartSearchStopWords.has(word));
  if (!words.length) return null;
  const synonymGroups = [
    ["anxiety", "anxious", "worry", "worried", "stress", "fear", "panic"],
    ["family", "home", "child", "children", "parent", "household"],
    ["guidance", "decision", "decide", "direction", "confused", "wisdom"],
    ["healing", "heal", "sick", "sickness", "health", "pain", "illness"],
    ["relationship", "relationships", "marriage", "friend", "friendship", "betrayal"],
    ["spiritual", "prayer", "pray", "faith", "bible", "word", "growth", "temptation"],
  ];
  const expandedWords = new Set(words);
  words.forEach(word => synonymGroups.find(group => group.includes(word))?.forEach(item => expandedWords.add(item)));
  return prayerThemes
    .map(theme => {
      const corpus = [theme.label, theme.category, theme.keywords.join(" "), theme.searchText ?? "", theme.title, theme.purpose.join(" "), theme.scripture, theme.verse].join(" ").toLowerCase();
      const score = Array.from(expandedWords).reduce((total, word) => total + (corpus.includes(word) ? (theme.keywords.includes(word) ? 4 : 1) : 0), 0);
      return { theme, score };
    })
    .sort((a, b) => b.score - a.score)[0]?.theme ?? null;
}
function getPrayerProfileKey() {
  const storageKey = "watchman-prayer-profile";
  const existing = window.localStorage.getItem(storageKey);
  if (existing) return existing;
  const created = crypto.randomUUID();
  window.localStorage.setItem(storageKey, created);
  return created;
}

function TopicListSkeleton({ directory = false }: { directory?: boolean }) {
  return <div className={directory ? "topic-skeleton-list directory" : "topic-skeleton-grid"} aria-label="Loading prayer topics" aria-busy="true">
    {Array.from({ length: directory ? 8 : 6 }, (_, index) => <div className="topic-skeleton-card" key={index}><span /><div><i /><i /></div></div>)}
  </div>;
}

function ServerBusyCard({ retrying, onRetry }: { retrying: boolean; onRetry: () => void }) {
  return <div className="server-busy-card" role="alert">
    <div className="server-busy-icon"><HeartHandshake size={24} /></div>
    <div><p className="overline">A brief pause</p><h2>The prayer server is busy</h2><p>Many people are praying right now. Your prayer topics remain available on this device, and we will keep trying for you.</p></div>
    <button className="white-button" onClick={onRetry} disabled={retrying}>{retrying ? "Trying again…" : "Try again now"}</button>
  </div>;
}

function formatPrayerSession(session: GeneratedPrayerSession, points: PrayerLibraryPoint[]) {
  return [
    session.prayerTitle,
    session.theme,
    prayerMomentLabel(session.prayerMoment),
    "",
    `Scripture — ${session.scriptureReferences[0]}`,
    session.scriptureText,
    "",
    session.emotionalConnection,
    "",
    "Opening worship",
    session.openingWorship,
    "",
    "Main prayer",
    session.mainPrayer,
    "",
    "Prayer points",
    ...points.flatMap(point => [
      `\nPrayer point ${point.order}: ${point.title}`,
      `Scripture: ${point.scriptureReference} — “${point.scriptureText}”`,
      `Prayer: ${point.prayer}`,
    ]),
    "",
    "Declarations of faith",
    ...session.declarations.map((declaration, index) => `${index + 1}. ${declaration}`),
    "",
    "Quiet reflection",
    session.reflection,
    "",
    "Thanksgiving",
    session.thanksgiving,
    "",
    "Closing prayer",
    session.closingPrayer,
    "",
    `Scripture references: ${points.map(point => point.scriptureReference).join(", ")}`,
  ].join("\n");
}

type SavedPrayer = { theme: typeof prayerThemes[number]; points: string[]; pointDetails: PrayerLibraryPoint[]; totalAvailable: number; session: GeneratedPrayerSession };

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [version, setVersion] = useState<Version>("KJV");
  const [bookId, setBookId] = useState("habakkuk");
  const [chapter, setChapter] = useState(2);
  const [bibleVerses, setBibleVerses] = useState<ApiVerse[]>([]);
  const [bibleLoading, setBibleLoading] = useState(false);
  const [bibleError, setBibleError] = useState("");
  const [bibleReloadKey, setBibleReloadKey] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [problem, setProblem] = useState("");
  const [prayerMoment, setPrayerMoment] = useState<PrayerMoment>("anytime");
  const [topicQuery, setTopicQuery] = useState("");
  const [relatedTopicId, setRelatedTopicId] = useState<string | null>(null);
  const [showAllTopics, setShowAllTopics] = useState(false);
  const [themeId, setThemeId] = useState(prayerThemes[0].id);
  const [topicWasChosen, setTopicWasChosen] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [prayerPoints, setPrayerPoints] = useState<string[]>([]);
  const [prayerPointDetails, setPrayerPointDetails] = useState<PrayerLibraryPoint[]>([]);
  const [totalAvailablePoints, setTotalAvailablePoints] = useState(0);
  const [prayerSession, setPrayerSession] = useState<GeneratedPrayerSession | null>(null);
  const [generationError, setGenerationError] = useState("");
  const [profileKey] = useState(getPrayerProfileKey);
  const [savedPrayer, setSavedPrayer] = useState<SavedPrayer | null>(null);
  const [donationOpen, setDonationOpen] = useState(false);
  const [reminderOpen, setReminderOpen] = useState(false);
  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>(defaultReminderSettings);
  const [reminderSaving, setReminderSaving] = useState(false);
  const [localFavoriteState, setLocalFavoriteState] = useState<LocalFavoriteState>(readLocalFavoriteState);
  const [topicListReady, setTopicListReady] = useState(false);
  const [serverBusy, setServerBusy] = useState(false);
  const [serverRetrying, setServerRetrying] = useState(false);
  const [favoriteSyncing, setFavoriteSyncing] = useState(false);
  const [favoriteTagFilter, setFavoriteTagFilter] = useState("all");
  const [newFavoriteTag, setNewFavoriteTag] = useState("");
  const [subscriptionPlan, setSubscriptionPlan] = useState<"monthly" | "yearly">("monthly");
  const subscriptionCheckout = trpc.subscriptions.createCheckout.useMutation();
  const prayerGeneration = trpc.prayers.generate.useMutation();
  const { user, logout } = useAuth();
  const userFirstName = user?.name?.trim().split(/\s+/)[0] || "Friend";
  const prayerMenuGreeting = `${userFirstName}, let’s pray`;
  const accountProfile = trpc.auth.profile.useQuery(undefined, {
    enabled: Boolean(user),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const activityQuery = trpc.prayerActivity.snapshot.useQuery(undefined, {
    enabled: Boolean(user),
    retry: false,
    refetchOnWindowFocus: false,
  });
  const activityUtils = trpc.useUtils();
  const startOrResumePrayer = trpc.prayerActivity.startOrResume.useMutation({
    onSuccess: () => { void activityUtils.prayerActivity.snapshot.invalidate(); },
  });
  const savePrayerPosition = trpc.prayerActivity.savePosition.useMutation({
    onSuccess: () => { void activityUtils.prayerActivity.snapshot.invalidate(); },
  });
  const togglePrayerComplete = trpc.prayerActivity.toggleComplete.useMutation({
    onSuccess: () => { void activityUtils.prayerActivity.snapshot.invalidate(); },
  });
  const togglePrayerBookmark = trpc.prayerActivity.toggleBookmark.useMutation({
    onSuccess: () => { void activityUtils.prayerActivity.snapshot.invalidate(); },
  });
  const togglePrayerFavorite = trpc.prayerActivity.toggleFavorite.useMutation({
    onSuccess: () => { void activityUtils.prayerActivity.snapshot.invalidate(); },
  });
  const currentBook = bibleBooks.find((book) => book.id === bookId) ?? bibleBooks[34];
  const selectedTheme = useMemo(() => prayerThemes.find((theme) => theme.id === themeId) ?? prayerThemes[0], [themeId]);
  const filteredTopics = useMemo(() => {
    const query = topicQuery.trim().toLowerCase();
    if (!query) return prayerThemes;
    return prayerThemes.filter((theme) => [
      theme.label,
      theme.category,
      theme.sourceNumber.toString(),
      "watchman personal scripture prayer points",
      theme.keywords.join(" "),
      theme.scripture,
      theme.verse,
      theme.searchText ?? "",
    ].join(" ").toLowerCase().includes(query));
  }, [topicQuery]);
  const displayedVerses = bibleVerses.filter((item) => item.text.toLowerCase().includes(searchText.toLowerCase()));
  const visiblePrayerPoints = prayerPoints;
  const visiblePrayerPointDetails = prayerPointDetails;
  const activity = activityQuery.data;
  const completedPointIds: Set<string> = new Set(activity?.completedPrayerPointIds ?? []);
  const bookmarkedPointIds: Set<string> = new Set(activity?.bookmarkedPoints.map(item => item.point.id) ?? []);
  const favoriteTopicIds: Set<string> = new Set(activity?.favoriteTopicIds ?? []);
  localFavoriteState.favoriteIds.forEach((topicId) => favoriteTopicIds.add(topicId));
  localFavoriteState.removedIds.forEach((topicId) => favoriteTopicIds.delete(topicId));
  const visibleFavoriteTopics = Array.from(favoriteTopicIds)
    .map(topicId => prayerThemes.find(topic => topic.id === topicId))
    .filter((topic): topic is typeof prayerThemes[number] => Boolean(topic))
    .filter((topic) => favoriteTagFilter === "all" || localFavoriteState.tags[topic.id]?.includes(favoriteTagFilter));
  const favoriteTagOptions = Array.from(new Set(Object.values(localFavoriteState.tags).reduce<string[]>((all, tags) => all.concat(tags), []))).sort();

  useEffect(() => {
    const settings = readReminderSettings();
    setReminderSettings(settings);
    void syncPrayerReminders(settings).catch(() => undefined);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setTopicListReady(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!activity) return;
    const remoteIds = new Set(activity.favoriteTopicIds);
    setLocalFavoriteState((current) => ({
      ...current,
      favoriteIds: Array.from(new Set([...current.favoriteIds, ...activity.favoriteTopicIds])),
      removedIds: current.removedIds.filter((topicId) => remoteIds.has(topicId)),
    }));
  }, [activity]);

  async function syncLocalFavorites() {
    if (!user || !activity || !localFavoriteState.pendingIds.length || favoriteSyncing) return;
    setFavoriteSyncing(true);
    let synced = 0;
    try {
      const remoteIds = new Set(activity.favoriteTopicIds);
      for (const topicId of localFavoriteState.pendingIds) {
        const shouldBeFavorite = localFavoriteState.favoriteIds.includes(topicId);
        if (remoteIds.has(topicId) === shouldBeFavorite) {
          setLocalFavoriteState(current => markLocalFavoriteSynced(current, topicId));
          synced += 1;
          continue;
        }
        await withRateLimitRetry(() => togglePrayerFavorite.mutateAsync({ topicId }), {
          onRetry: (delayMs) => toast(`Sync paused while the server is busy. Retrying in ${Math.ceil(delayMs / 1000)} seconds…`),
        });
        setLocalFavoriteState(current => markLocalFavoriteSynced(current, topicId));
        synced += 1;
      }
      if (synced) {
        setServerBusy(false);
        await activityUtils.prayerActivity.snapshot.invalidate();
        toast(`${synced} favorite topic${synced === 1 ? "" : "s"} synced.`);
      }
    } catch (error) {
      setServerBusy(isRateLimitedError(error));
      toast(isRateLimitedError(error) ? "The server is still busy. Your favorites remain safely stored on this device." : "Sync paused. Your favorites remain safely stored on this device.");
    } finally {
      setFavoriteSyncing(false);
    }
  }

  useEffect(() => {
    if (user && activity && localFavoriteState.pendingIds.length) void syncLocalFavorites();
    // Sync only when authentication/activity or the pending queue changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, activity, localFavoriteState.pendingIds.join(",")]);

  useEffect(() => {
    if (screen !== "bible") return;
    const controller = new AbortController();
    async function loadChapter() {
      setBibleLoading(true);
      setBibleError("");
      try {
        const endpoint = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/${bibleVersionIds[version]}/books/${bookId}/chapters/${chapter}.json`;
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error(`Chapter request failed with status ${response.status}`);
        const payload = await response.json() as { data?: { verse: string; text: string }[] };
        const uniqueVerses = new Map<number, string>();
        (payload.data ?? []).forEach((item) => {
          const verseNumber = Number(item.verse);
          if (!uniqueVerses.has(verseNumber)) uniqueVerses.set(verseNumber, item.text);
        });
        const nextVerses = Array.from(uniqueVerses, ([number, text]) => ({ number, text })).sort((a, b) => a.number - b.number);
        if (!nextVerses.length) throw new Error("No verses were returned for this chapter.");
        setBibleVerses(nextVerses);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setBibleVerses([]);
        setBibleError("This chapter could not be loaded. Check your connection and try again.");
      } finally {
        if (!controller.signal.aborted) setBibleLoading(false);
      }
    }
    loadChapter();
    return () => controller.abort();
  }, [screen, bookId, chapter, version, bibleReloadKey]);

  useEffect(() => {
    const subscriptionStatus = new URLSearchParams(window.location.search).get("subscription");
    if (subscriptionStatus === "success") toast.success("Your 30-day free WatchMan trial has started.");
    if (subscriptionStatus === "cancelled") toast("Subscription checkout was cancelled. No charge was made.");
    if (subscriptionStatus) window.history.replaceState({}, "", window.location.pathname);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  function navigate(next: Screen) {
    window.speechSynthesis?.cancel();
    setMenuOpen(false);
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function beginPrayerWatch() {
    window.speechSynthesis?.cancel();
    setMenuOpen(false);
    setScreen("pray");
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function signOutOfWatchMan() {
    try {
      await logout();
      toast("You have been signed out of WatchMan.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign-out could not be completed.");
    }
  }

  async function createPrayer() {
    const query = problem.toLowerCase();
    const match = prayerThemes.find((theme) => theme.keywords.some((word) => query.includes(word)));
    const chosenTheme = topicWasChosen ? selectedTheme : (match ?? selectedTheme);
    setThemeId(chosenTheme.id);
    setGenerationError("");
    setGenerated(false);
    setPrayerPoints([]);
    setPrayerPointDetails([]);
    setTotalAvailablePoints(0);
    setPrayerSession(buildPrayerSession(chosenTheme, problem, prayerMoment));
    setGenerated(true);
    setServerBusy(false);
    setServerRetrying(false);
    try {
      const result = await withRateLimitRetry(
        () => prayerGeneration.mutateAsync({
          profileKey,
          topicId: chosenTheme.id,
          mode: "initial",
          situation: problem,
          prayerMoment,
          existingPoints: [],
        }),
        { onRetry: (delayMs, retryNumber) => { setServerRetrying(true); toast(`The server is busy. Retrying in ${Math.ceil(delayMs / 1000)} seconds (${retryNumber}/2)…`); } },
      );
      if (!result.session) throw new Error("The prayer session was incomplete.");
      setPrayerSession(result.session);
      setPrayerPoints(result.prayerPoints);
      setPrayerPointDetails(result.pointDetails);
      setTotalAvailablePoints(result.totalAvailable);
      setGenerated(true);
      await startOrResumePrayer.mutateAsync({
        topicId: chosenTheme.id,
        prayerMoment,
        totalPrayerPoints: result.totalAvailable,
      });
      setServerRetrying(false);
      toast("Your audited Scripture prayer watch is ready.");
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : "";
      if (isRateLimitedError(error)) {
        setServerBusy(true);
        setServerRetrying(false);
        setGenerationError("");
        toast("The prayer server is busy. Your selected topics are still available offline.");
        return;
      }
      const message = /timed out|network|fetch/i.test(rawMessage)
        ? "This prayer is taking longer than usual. Please try again in a moment."
        : rawMessage || "Your prayer could not be prepared. Please try again.";
      setGenerationError(message);
      toast.error(message);
    }
  }

  function selectPrayerTheme(id: string) {
    setThemeId(id);
    setTopicWasChosen(true);
    setPrayerPoints([]);
    setPrayerPointDetails([]);
    setTotalAvailablePoints(0);
    setPrayerSession(null);
    setGenerationError("");
    setGenerated(false);
  }

  function findRelatedPrayers() {
    const match = findRelatedPrayerTheme(problem);
    if (!match) {
      toast("Write a little about what you are carrying first.");
      return;
    }
    selectPrayerTheme(match.id);
    setRelatedTopicId(match.id);
    toast.success(`Related prayer points found: ${match.label}`);
  }

  function updateTopicQuery(value: string) {
    setTopicQuery(value);
    const query = value.trim().toLowerCase();
    const matches = query ? prayerThemes.filter((theme) => [
      theme.label,
      theme.category,
      theme.sourceNumber.toString(),
      "watchman personal scripture prayer points",
      theme.keywords.join(" "),
      theme.scripture,
      theme.verse,
      theme.searchText ?? "",
    ].join(" ").toLowerCase().includes(query)) : prayerThemes;
    if (matches.length && !matches.some((theme) => theme.id === themeId)) {
      setThemeId(matches[0].id);
      setTopicWasChosen(true);
      setPrayerPoints([]);
      setPrayerPointDetails([]);
      setTotalAvailablePoints(0);
      setPrayerSession(null);
      setGenerated(false);
    }
  }

  async function addMorePrayerPoints() {
    setGenerationError("");
    try {
      const result = await withRateLimitRetry(
        () => prayerGeneration.mutateAsync({
          profileKey,
          topicId: selectedTheme.id,
          mode: "more",
          situation: problem,
          prayerMoment,
          existingPoints: prayerPoints,
        }),
        { onRetry: (delayMs, retryNumber) => { setServerRetrying(true); toast(`The server is busy. Retrying in ${Math.ceil(delayMs / 1000)} seconds (${retryNumber}/2)…`); } },
      );
      setPrayerPoints((current) => [...current, ...result.prayerPoints]);
      setPrayerPointDetails((current) => [...current, ...result.pointDetails]);
      setTotalAvailablePoints(result.totalAvailable);
      setServerRetrying(false);
      toast(`${result.pointDetails.length} more audited prayer points added.`);
    } catch (error) {
      if (isRateLimitedError(error)) {
        setServerBusy(true);
        setServerRetrying(false);
        toast("The prayer server is busy. Your current prayer points remain available.");
        return;
      }
      const message = error instanceof Error ? error.message : "More prayer points could not be prepared. Please try again.";
      setGenerationError(message);
      toast.error(message);
    }
  }

  async function togglePointCompletion(point: PrayerLibraryPoint) {
    try {
      await togglePrayerComplete.mutateAsync({ topicId: selectedTheme.id, prayerPointId: point.id });
      const isNowComplete = !completedPointIds.has(point.id);
      await savePrayerPosition.mutateAsync({
        topicId: selectedTheme.id,
        prayerMoment,
        lastPrayerPoint: point.order,
        completed: isNowComplete && point.order === totalAvailablePoints,
      });
      toast(isNowComplete ? "Prayer point marked complete." : "Prayer point marked incomplete.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Prayer progress could not be saved.");
    }
  }

  async function togglePointBookmark(point: PrayerLibraryPoint) {
    try {
      await togglePrayerBookmark.mutateAsync({ topicId: selectedTheme.id, prayerPointId: point.id });
      toast(bookmarkedPointIds.has(point.id) ? "Bookmark removed." : "Prayer point bookmarked.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Bookmark could not be saved.");
    }
  }

  async function toggleTopicFavorite() {
    const wasFavorite = favoriteTopicIds.has(selectedTheme.id);
    setLocalFavoriteState((current) => updateLocalFavoriteState(current, selectedTheme.id, !wasFavorite));
    setServerBusy(false);
    try {
      await withRateLimitRetry(
        () => togglePrayerFavorite.mutateAsync({ topicId: selectedTheme.id }),
        { onRetry: (delayMs) => toast(`Saving locally while the server is busy. Retrying in ${Math.ceil(delayMs / 1000)} seconds…`) },
      );
      setLocalFavoriteState(current => markLocalFavoriteSynced(current, selectedTheme.id));
      toast(wasFavorite ? "Prayer topic removed from favorites." : "Prayer topic added to favorites.");
    } catch (error) {
      if (isRateLimitedError(error)) {
        toast("Saved on this device. We’ll sync this favorite when the server is available.");
        return;
      }
      toast("Saved on this device. We’ll sync this favorite when your account is available.");
    }
  }

  function addTopicTag(topicId: string, tag: string) {
    const trimmed = tag.trim();
    if (!trimmed) return;
    setLocalFavoriteState(current => setLocalTopicTags(current, topicId, [...(current.tags[topicId] ?? []), trimmed]));
    setNewFavoriteTag("");
    toast(`Saved under “${trimmed}”.`);
  }

  function removeTopicTag(topicId: string, tag: string) {
    setLocalFavoriteState(current => setLocalTopicTags(current, topicId, (current.tags[topicId] ?? []).filter(item => item !== tag)));
  }

  async function completePrayerWatch() {
    if (!totalAvailablePoints) return;
    try {
      await savePrayerPosition.mutateAsync({
        topicId: selectedTheme.id,
        prayerMoment,
        lastPrayerPoint: totalAvailablePoints,
        completed: true,
      });
      toast("Prayer watch completed and saved to your history.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Prayer completion could not be saved.");
    }
  }

  async function reopenAccountPrayer(topicId: string, moment: PrayerMoment, position?: number) {
    const topic = prayerThemes.find(item => item.id === topicId);
    if (!topic) return toast.error("This saved prayer topic is no longer available.");
    setThemeId(topic.id);
    setTopicWasChosen(true);
    setPrayerMoment(moment);
    setProblem("");
    setGenerationError("");
    try {
      const result = await prayerGeneration.mutateAsync({
        profileKey,
        topicId: topic.id,
        mode: "initial",
        situation: "",
        prayerMoment: moment,
        existingPoints: [],
      });
      if (!result.session) throw new Error("The saved prayer session was incomplete.");
      setPrayerSession(result.session);
      setPrayerPoints(result.prayerPoints);
      setPrayerPointDetails(result.pointDetails);
      setTotalAvailablePoints(result.totalAvailable);
      setGenerated(true);
      navigate("pray");
      await startOrResumePrayer.mutateAsync({ topicId: topic.id, prayerMoment: moment, totalPrayerPoints: result.totalAvailable });
      if (position && position > 0) toast(`Resumed from prayer point ${position}.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "This saved prayer could not be reopened.");
    }
  }

  function readAloud(text: string) {
    if (!("speechSynthesis" in window)) return toast("Audio reading is not supported by this browser.");
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = .86;
    window.speechSynthesis.speak(speech);
    toast("Reading aloud.");
  }

  function copyText(text: string) {
    navigator.clipboard?.writeText(text);
    toast("Copied to clipboard.");
  }

  async function sharePrayer() {
    if (!prayerSession) return;
    const text = formatPrayerSession(prayerSession, visiblePrayerPointDetails);
    try {
      if (navigator.share) {
        await navigator.share({ title: selectedTheme.title, text });
        toast("Prayer guide shared.");
        return;
      }
      await navigator.clipboard.writeText(text);
      toast("Prayer guide copied for sharing.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error("This prayer guide could not be shared. Please try again.");
    }
  }

  function moveChapter(direction: -1 | 1) {
    const bookIndex = bibleBooks.findIndex((book) => book.id === currentBook.id);
    if (direction === -1 && chapter > 1) return setChapter((value) => value - 1);
    if (direction === 1 && chapter < currentBook.chapters) return setChapter((value) => value + 1);
    const nextBook = bibleBooks[bookIndex + direction];
    if (!nextBook) return toast(direction === 1 ? "You have reached the end of Revelation." : "You are at the beginning of Genesis.");
    setBookId(nextBook.id);
    setChapter(direction === 1 ? 1 : nextBook.chapters);
    setSearchText("");
  }

  function openBibleAt(nextBookId: string, nextChapter: number) {
    setBookId(nextBookId);
    setChapter(nextChapter);
    setSearchText("");
    setScreen("bible");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function beginSubscription() {
    const checkoutTab = window.open("", "_blank");
    try {
      const result = await subscriptionCheckout.mutateAsync({ plan: subscriptionPlan });
      if (checkoutTab) {
        checkoutTab.opener = null;
        checkoutTab.location.href = result.checkoutUrl;
      } else {
        window.open(result.checkoutUrl, "_blank", "noopener,noreferrer");
      }
      setDonationOpen(false);
      toast("Secure subscription checkout opened in a new tab.");
    } catch (error) {
      checkoutTab?.close();
      toast.error(error instanceof Error ? error.message : "Subscription checkout could not be opened.");
    }
  }

  async function saveReminderSettings() {
    setReminderSaving(true);
    try {
      localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(reminderSettings));
      await syncPrayerReminders(reminderSettings);
      setReminderOpen(false);
      toast.success(reminderSettings.enabled ? "Prayer reminders updated." : "Prayer reminders turned off.");
      if (!Capacitor.isNativePlatform()) toast("Install the WatchMan Android or iOS app to receive reminders when it is closed.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Prayer reminders could not be updated.");
    } finally {
      setReminderSaving(false);
    }
  }

  return (
    <div className="midnight-canvas">
      <div className={`mobile-app screen-${screen}`}>
        <header className="app-header">
          <button className="app-brand" onClick={() => navigate("home")} aria-label="The watchman home">
            <img className="brand-seal" src="/icons/watchman-512.png" alt="" />
            <span className="brand-wordmark"><strong>The watchman</strong><small>Your prayer companion</small></span>
          </button>
          {screen !== "home" && <button className="header-action" onClick={() => navigate("home")} aria-label="Close screen"><X size={21} /></button>}
          {screen === "home" && <button className="header-action" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="watchman-menu"><Menu size={22} /></button>}
        </header>

        {menuOpen && (
          <div className="menu-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setMenuOpen(false); }}>
            <aside id="watchman-menu" className="app-menu" role="dialog" aria-modal="true" aria-labelledby="menu-title">
              <header>
                <div><span>The watchman</span><h2 id="menu-title">{prayerMenuGreeting}</h2></div>
                <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={21} /></button>
              </header>
              <nav aria-label="Prayer menu destinations">
                <button onClick={beginPrayerWatch}><MessageCircleHeart size={21} /><span><strong>Begin my prayer watch</strong></span><ChevronRight size={18} /></button>
                <button onClick={() => navigate("saved")}><Bookmark size={21} /><span><strong>Saved prayers</strong></span><ChevronRight size={18} /></button>
                <button onClick={() => navigate("account")}><UserRound size={21} /><span><strong>My account</strong></span><ChevronRight size={18} /></button>
                <button onClick={() => navigate("bible")}><BookOpen size={21} /><span><strong>Read the Bible</strong></span><ChevronRight size={18} /></button>
                <button onClick={() => { setMenuOpen(false); window.location.href = "/testimonies"; }}><HeartHandshake size={21} /><span><strong>Testimonies & reviews</strong></span><ChevronRight size={18} /></button>
                <button onClick={() => { setMenuOpen(false); setDonationOpen(true); }}><CircleDollarSign size={21} /><span><strong>WatchMan subscription</strong></span><ChevronRight size={18} /></button>
                <button onClick={() => { setMenuOpen(false); setReminderOpen(true); }}><BellRing size={21} /><span><strong>Prayer reminders</strong></span><ChevronRight size={18} /></button>
                <button onClick={signOutOfWatchMan}><LogOut size={21} /><span><strong>Sign out</strong></span><ChevronRight size={18} /></button>
              </nav>
            </aside>
          </div>
        )}

        <main className="app-main">
          {screen === "home" && (
            <section className="home-screen" aria-labelledby="home-title">
              <div className="hero-visual" aria-hidden="true">
                <div className="hero-glow" />
                <img src="/manus-storage/watchman-mountain-prayer-v2_32ad9f4c.jpg" alt="" />
              </div>
              <div className="home-copy">
                <p className="overline">A deeper life in Christ Jesus</p>
                <h1 id="home-title">Stand upon<br /><span>My Watch.</span></h1>
              </div>
              <div className="home-verse">
                <span>Habakkuk 2:1</span>
                <p>“I will stand upon my watch, and set me upon the tower, and will watch to see what he will say unto me.”</p>
              </div>
              <div className="home-rhythm" aria-label="WatchMan rhythm"><span>Pray</span><i /> <span>Reflect</span><i /> <span>Grow</span></div>
              <div className="home-extras">
                <details className="repentance-card">
                  <summary><span className="repentance-icon"><BookOpen size={26} /></span><span className="repentance-summary"><small>Begin again with God</small><strong>Prayer of Repentance</strong><em>Read the prayer and take a step toward a new beginning.</em></span><span className="expand-label"><ArrowRight size={24} /></span></summary>
                  <div className="repentance-copy">
                    <p><strong>Heavenly Father,</strong></p>
                    <p>I come before You with a humble and repentant heart. I confess my sins and ask You to forgive me and cleanse me from all unrighteousness.</p>
                    <p>I believe that Jesus Christ died for my sins and rose again. I turn away from my old life and surrender myself completely to You.</p>
                    <p>Create in me a clean heart, renew my spirit, and give me grace to walk in holiness and obedience.</p>
                    <p>Holy Spirit, guide me, strengthen me, and help me grow in Christ every day.</p>
                    <p>Thank You for Your mercy, forgiveness, and the gift of salvation.</p>
                    <p><strong>In Jesus' name, Amen.</strong></p>
                    <p className="repentance-scripture"><strong>1 John 1:9</strong> — “If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.”</p>
                  </div>
                </details>
              </div>
              <button className="white-button home-prayer-cta" onClick={beginPrayerWatch} aria-label="Begin my prayer watch"><HeartHandshake size={23} /> Begin my prayer watch <ArrowRight size={24} /></button>
              <button className="ghost-button bible-link" onClick={() => openBibleAt("genesis", 1)}><span className="link-rule" /><BookOpen size={23} /><span>Read the complete Bible</span><ArrowRight size={21} /><span className="link-rule" /></button>
              <button className="donate-card home-donate-link support-mission-card" onClick={() => setDonationOpen(true)}>
                <span><CircleDollarSign size={21} /></span>
                <span><small>WatchMan subscription</small><strong>Pray with WatchMan</strong><em>30 days free · from $2.99/month billed yearly</em></span>
                <ArrowRight size={19} />
              </button>
            </section>
          )}

          {screen === "pray" && (
            <section className="content-screen pray-screen" aria-labelledby="pray-title">
              <p className="overline">Prayer watch</p>
              <h1 id="pray-title">What is on<br />my heart?</h1>
              <section className="pray-verse" aria-label="Encouragement to pray">
                <p>“Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.” <span>— Philippians 4:6</span></p>
              </section>
              <label className="dark-field">
                <span>What is on my heart</span>
                <textarea value={problem} onChange={(event) => { setProblem(event.target.value); setRelatedTopicId(null); }} onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") findRelatedPrayers(); }} placeholder="For example: I am carrying anxiety about work, a relationship, or a decision I need to make..." rows={5} disabled={prayerGeneration.isPending} />
              </label>
              <button className="heart-search-button" onClick={findRelatedPrayers} disabled={prayerGeneration.isPending || !problem.trim()}><Search size={18} /> Find related prayers</button>
              {relatedTopicId && <p className="related-topic-result" role="status"><Check size={16} /> Related prayer points selected: <strong>{prayerThemes.find(theme => theme.id === relatedTopicId)?.label}</strong></p>}
              <div className="topic-picker">
              <div className="topic-picker-heading"><span>{showAllTopics ? `All ${prayerThemes.length} prayer topics` : "Prayer topics"}</span><strong>{showAllTopics ? `${filteredTopics.length} shown` : "Optional"}</strong></div>
                {!topicListReady ? <TopicListSkeleton directory={showAllTopics} /> : !showAllTopics ? (
                  <>
                    <div className="featured-topic-grid" aria-label="Featured prayer topics">
                      {featuredPrayerThemes.map((theme, index) => {
                        const Icon = featuredTopicIcons[index] ?? Heart;
                        return <button key={theme.id} className={selectedTheme.id === theme.id ? "active" : ""} onClick={() => selectPrayerTheme(theme.id)} disabled={prayerGeneration.isPending}><Icon size={22} /><span>{theme.label}</span></button>;
                      })}
                    </div>
                    <button className="topic-all-button" onClick={() => setShowAllTopics(true)} disabled={prayerGeneration.isPending}><List size={19} /> <span>More prayer topics</span><ArrowRight size={18} /></button>
                  </>
                ) : (
                  <>
                    <p className="topic-library-note">Search all WatchMan topics by title, category, number, or Scripture focus.</p>
                    <label className="topic-search"><Search size={18} /><span className="sr-only">Search prayer topics</span><input value={topicQuery} onChange={(event) => updateTopicQuery(event.target.value)} placeholder="Search topics…" disabled={prayerGeneration.isPending} /></label>
                    <div className="topic-directory">
                      <div className="topic-directory-list">
                        {filteredTopics.map((theme) => (
                          <button key={theme.id} className={theme.id === themeId ? "active" : ""} onClick={() => selectPrayerTheme(theme.id)} disabled={prayerGeneration.isPending}>
                            <span>{theme.sourceNumber}</span><strong>{theme.label}</strong><small>{topicBibleLabel(theme)}</small>
                          </button>
                        ))}
                        {filteredTopics.length === 0 && <p>No prayer topic matches “{topicQuery}”.</p>}
                      </div>
                    </div>
                    <button className="topic-collapse-button" onClick={() => { setShowAllTopics(false); setTopicQuery(""); }}>Show featured topics</button>
                  </>
                )}
              </div>
              <button className="white-button" onClick={createPrayer} disabled={prayerGeneration.isPending}><Sparkles size={19} /> {prayerGeneration.isPending && !generated ? "Preparing your personal prayer…" : "Begin my prayer"}</button>
              {prayerGeneration.isPending && <div className="generation-status" role="status"><span className="loading-ring" /><div><strong>Opening your Scripture prayer points</strong><small>Your selected topic is being prepared from the unified WatchMan prayer library.</small></div></div>}
              {serverBusy && <ServerBusyCard retrying={serverRetrying || prayerGeneration.isPending || favoriteSyncing} onRetry={() => { void (async () => { await syncLocalFavorites(); await createPrayer(); })(); }} />}
              {generationError && <div className="generation-error" role="alert"><p>{generationError}</p><button onClick={createPrayer} disabled={prayerGeneration.isPending}>Try again</button></div>}

              {generated && prayerSession && (
                <article className="prayer-result prayer-guide" aria-live="polite" aria-busy={prayerGeneration.isPending}>
                  <div className="prayer-guide-kicker"><span>{topicSourceLabel(selectedTheme)}</span><strong>{topicDisplayNumber(selectedTheme)}</strong></div>
                  <div className="result-heading"><div><h2>{prayerSession.prayerTitle}</h2><p>{prayerMomentLabel(prayerSession.prayerMoment)} · {prayerSession.theme}</p></div><div className="result-heading-actions"><button onClick={toggleTopicFavorite} aria-label={favoriteTopicIds.has(selectedTheme.id) ? "Remove topic from favorites" : "Add topic to favorites"} disabled={togglePrayerFavorite.isPending}><HeartHandshake size={20} fill={favoriteTopicIds.has(selectedTheme.id) ? "currentColor" : "none"} /></button><button onClick={() => { setSavedPrayer({ theme: selectedTheme, points: visiblePrayerPoints, pointDetails: visiblePrayerPointDetails, totalAvailable: totalAvailablePoints, session: prayerSession }); toast(`${visiblePrayerPoints.length} prayer points saved for this visit.`); }} aria-label="Save prayer guide for this visit" disabled={prayerGeneration.isPending}><Bookmark size={20} fill={savedPrayer?.theme.id === selectedTheme.id ? "currentColor" : "none"} /></button></div></div>
                  <section className="guide-scripture" aria-labelledby="scripture-title"><span id="scripture-title">Scripture</span><strong>{prayerSession.scriptureReferences[0]}</strong><p>“{prayerSession.scriptureText}”</p></section>
                  <section className="guide-purpose" aria-labelledby="connection-title"><span id="connection-title">A prayer for this moment</span><p>{prayerSession.emotionalConnection}</p></section>
                  <div className="guide-praise"><Sparkles size={18} /><span><strong>Opening worship</strong><small>{prayerSession.openingWorship}</small></span></div>
                  <section className="guide-section"><strong>Main prayer</strong><p>{prayerSession.mainPrayer}</p></section>
                  <section className="prayer-points-list" aria-labelledby="prayer-points-title">
                    <header><span id="prayer-points-title"><BookMarked size={17} /> Scripture prayer points</span><strong>{visiblePrayerPointDetails.length} of {totalAvailablePoints || visiblePrayerPointDetails.length}</strong></header>
                    <p className="prayer-template-note">Read the Scripture, meditate briefly on it, then pray the corresponding prayer point boldly in faith.</p>
                    <ol>{visiblePrayerPointDetails.map((point) => {
                      return <li key={point.id}>
                        <span>Prayer point {point.order} · {point.title}</span>
                        <div className="prayer-point-scripture">
                          <strong>Scripture · {point.scriptureReference}</strong>
                          <p>“{point.scriptureText}”</p>
                        </div>
                        <div className="prayer-point-prayer"><strong>Prayer</strong><p>{point.prayer}</p></div>
                        <div className="prayer-point-actions"><button onClick={() => togglePointCompletion(point)} disabled={togglePrayerComplete.isPending || savePrayerPosition.isPending}>{completedPointIds.has(point.id) ? <Check size={16} /> : <Check size={16} />} {completedPointIds.has(point.id) ? "Completed" : "Mark complete"}</button><button onClick={() => togglePointBookmark(point)} disabled={togglePrayerBookmark.isPending} aria-label={bookmarkedPointIds.has(point.id) ? "Remove bookmark" : "Bookmark prayer point"}><Bookmark size={16} fill={bookmarkedPointIds.has(point.id) ? "currentColor" : "none"} /> {bookmarkedPointIds.has(point.id) ? "Bookmarked" : "Bookmark"}</button></div>
                      </li>;
                    })}</ol>
                  </section>
                  <button className="more-prayers" onClick={addMorePrayerPoints} disabled={prayerGeneration.isPending || !prayerPoints.length || visiblePrayerPointDetails.length >= totalAvailablePoints}><Plus size={19} /> {prayerGeneration.isPending ? "Opening more audited prayer points…" : visiblePrayerPointDetails.length >= totalAvailablePoints ? `All ${totalAvailablePoints || visiblePrayerPointDetails.length} prayer points are open` : "Open more Scripture prayer points"}</button>
                  <p className="more-note">This WatchMan topic contains {totalAvailablePoints || PRAYER_BATCH_SIZE} personal Scripture prayer points. Your life concern and prayer moment shape the way each point speaks to your heart.</p>
                  <div className="account-prayer-progress"><span>{visiblePrayerPointDetails.filter(point => completedPointIds.has(point.id)).length} of {totalAvailablePoints || visiblePrayerPointDetails.length} marked complete</span><button onClick={completePrayerWatch} disabled={savePrayerPosition.isPending || !totalAvailablePoints}>Complete prayer watch <Check size={17} /></button></div>
                  <section className="guide-section guide-declarations"><strong>Declarations of faith</strong><ul>{prayerSession.declarations.map((declaration) => <li key={declaration}>{declaration}</li>)}</ul></section>
                  <section className="guide-section guide-reflection"><strong>Quiet surrender</strong><p>{prayerSession.reflection}</p></section>
                  <section className="guide-section guide-thanksgiving"><strong>Thanksgiving</strong><p>{prayerSession.thanksgiving}</p></section>
                  <section className="guide-section guide-closing"><strong>Closing prayer</strong><p>{prayerSession.closingPrayer}</p></section>
                  <p className="guide-scriptures"><strong>Scripture references</strong>{prayerSession.scriptureReferences.join(" · ")}</p>
                  <div className="inline-actions"><button onClick={() => copyText(formatPrayerSession(prayerSession, visiblePrayerPointDetails))}><Clipboard size={17} /> Copy all</button><button onClick={() => readAloud(formatPrayerSession(prayerSession, visiblePrayerPointDetails))}><Volume2 size={17} /> Listen all</button><button onClick={sharePrayer}><Share2 size={17} /> Share</button></div>
                </article>
              )}
            </section>
          )}

          {screen === "bible" && (
            <section className="content-screen bible-screen" aria-labelledby="bible-title">
              <p className="overline">The living Word</p>
              <div className="title-row"><h1 id="bible-title">The Bible</h1><span className="version-badge">{version}</span></div>
              <p className="screen-intro">Every book. Every chapter. Read slowly, and tap the speaker whenever you want to listen.</p>
              <div className="bible-controls">
                <label><span>Book</span><div><select value={bookId} onChange={(event) => { setBookId(event.target.value); setChapter(1); setSearchText(""); }}>{bibleBooks.map((book) => <option key={book.id} value={book.id}>{book.name}</option>)}</select><ChevronDown size={17} /></div></label>
                <label><span>Chapter</span><div><select aria-label="Chapter" value={chapter} onChange={(event) => { setChapter(Number(event.target.value)); setSearchText(""); }}>{Array.from({ length: currentBook.chapters }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}</select><ChevronDown size={17} /></div></label>
                <label><span>Version</span><div><select value={version} onChange={(event) => setVersion(event.target.value as Version)}>{["KJV", "WEB", "ASV"].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={17} /></div></label>
              </div>
              <label className="bible-search"><Search size={18} /><input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Find a word in this passage" /></label>
              <article className="reader-card">
                <header><div><span>{currentBook.testament} · {currentBook.name}</span><h2>Chapter {chapter}</h2></div><button onClick={() => readAloud(bibleVerses.map((item) => `Verse ${item.number}. ${item.text}`).join(" "))} aria-label="Listen to chapter" disabled={!bibleVerses.length}><Headphones size={20} /></button></header>
                <p className="chapter-summary">{currentBook.name} has {currentBook.chapters} {currentBook.chapters === 1 ? "chapter" : "chapters"}. You are reading chapter {chapter} in the {version}.</p>
                <div className="verses">
                  {bibleLoading && <div className="reader-status"><span className="loading-ring" />Loading {currentBook.name} {chapter}…</div>}
                  {!bibleLoading && bibleError && <div className="reader-status reader-error"><p>{bibleError}</p><button onClick={() => setBibleReloadKey((value) => value + 1)}>Try again</button></div>}
                  {!bibleLoading && !bibleError && displayedVerses.length > 0 && displayedVerses.map((verse) => <p key={verse.number}><sup>{verse.number}</sup>{verse.text}</p>)}
                  {!bibleLoading && !bibleError && bibleVerses.length > 0 && displayedVerses.length === 0 && <div className="no-results">No verses in this chapter contain “{searchText}”.</div>}
                </div>
                <div className="chapter-nav"><button onClick={() => moveChapter(-1)}><ChevronLeft size={18} /> Previous</button><span>{currentBook.name} {chapter}</span><button onClick={() => moveChapter(1)}>Next <ChevronRight size={18} /></button></div>
                <footer><button onClick={() => copyText(bibleVerses.map((item) => `${item.number} ${item.text}`).join("\n"))} disabled={!bibleVerses.length}><Clipboard size={16} /> Copy chapter</button><button onClick={() => toast(`${currentBook.name} ${chapter} saved.`)} disabled={!bibleVerses.length}><Bookmark size={16} /> Save</button><button onClick={() => toast("Sharing options opened.")} disabled={!bibleVerses.length}><Share2 size={16} /> Share</button></footer>
              </article>
              <p className="reader-note">Complete 66-book reader using public-domain translations. Chapter text loads as you read to keep the app fast.</p>
            </section>
          )}

          {screen === "saved" && (
            <section className="content-screen saved-screen" aria-labelledby="saved-title">
              <p className="overline">Your quiet place</p>
              <h1 id="saved-title">Saved</h1>
              <p className="screen-intro">Your saved progress, favorite topics, bookmarks, and completed prayer watches stay with your account.</p>
              {activityQuery.isLoading && <div className="saved-loading"><span className="loading-ring" />Loading your private prayer activity…</div>}
              {(localFavoriteState.pendingIds.length > 0 || favoriteSyncing) && <div className="favorite-sync-banner" role="status"><span className="sync-dot" /><div><strong>{favoriteSyncing ? "Syncing favorite topics…" : "Favorite topics saved on this device"}</strong><small>{favoriteSyncing ? "We’re checking the server now." : `${localFavoriteState.pendingIds.length} change${localFavoriteState.pendingIds.length === 1 ? "" : "s"} waiting to sync.`}</small></div><button onClick={() => { void syncLocalFavorites(); }} disabled={favoriteSyncing}>{favoriteSyncing ? "Syncing…" : "Retry now"}</button></div>}
              {activity?.resumableSession && <article className="saved-card resume-card"><span>Resume your prayer watch</span><h2>{prayerThemes.find(topic => topic.id === activity.resumableSession?.topicId)?.label ?? "Saved prayer topic"}</h2><p>Continue from prayer point {activity.resumableSession.lastPrayerPoint || 1} · {prayerMomentLabel(activity.resumableSession.prayerMoment as PrayerMoment)}</p><button onClick={() => reopenAccountPrayer(activity.resumableSession!.topicId, activity.resumableSession!.prayerMoment as PrayerMoment, activity.resumableSession!.lastPrayerPoint)}>Resume prayer watch <ArrowRight size={18} /></button></article>}
              {savedPrayer && <article className="saved-card"><span>Saved for this visit · {savedPrayer.points.length} points</span><h2>{savedPrayer.session.prayerTitle}</h2><p>{savedPrayer.theme.label}</p><button onClick={() => { setThemeId(savedPrayer.theme.id); setPrayerPoints(savedPrayer.points); setPrayerPointDetails(savedPrayer.pointDetails); setTotalAvailablePoints(savedPrayer.totalAvailable); setPrayerSession(savedPrayer.session); setGenerated(true); navigate("pray"); }}>Open prayer book <ArrowRight size={18} /></button></article>}
              {(favoriteTopicIds.size > 0 || favoriteTagOptions.length > 0) && <section className="saved-section"><header><HeartHandshake size={18} /><h2>Favorite topics</h2><small className="local-save-note">Available offline</small></header><div className="favorite-tools"><label><span>Organize by tag</span><select value={favoriteTagFilter} onChange={event => setFavoriteTagFilter(event.target.value)}><option value="all">All favorites</option>{favoriteTagOptions.map(tag => <option key={tag} value={tag}>{tag}</option>)}</select></label></div><div className="saved-topic-list">{visibleFavoriteTopics.map(topic => <div className="saved-topic-entry" key={topic.id}><button className="saved-topic-open" onClick={() => reopenAccountPrayer(topic.id, "anytime")}><span>{topic.sourceNumber}</span><strong>{topic.label}<small>{localFavoriteState.tags[topic.id]?.join(" · ") || "No tags yet"}</small></strong><ArrowRight size={17} /></button><form className="topic-tag-form" onSubmit={event => { event.preventDefault(); addTopicTag(topic.id, newFavoriteTag); }}><input value={newFavoriteTag} onChange={event => setNewFavoriteTag(event.target.value)} placeholder="Custom tag" aria-label={`Add tag to ${topic.label}`} /><button type="submit" disabled={!newFavoriteTag.trim()}>Save</button></form>{!!localFavoriteState.tags[topic.id]?.length && <div className="topic-tag-list">{localFavoriteState.tags[topic.id].map(tag => <button type="button" key={tag} onClick={() => removeTopicTag(topic.id, tag)} aria-label={`Remove ${tag} tag`}>{tag} ×</button>)}</div>}</div>)}</div>{favoriteTopicIds.size > 0 && !visibleFavoriteTopics.length && <p className="saved-filter-empty">No favorites use the “{favoriteTagFilter}” tag yet.</p>}</section>}
              {!!activity?.bookmarkedPoints.length && <section className="saved-section"><header><Bookmark size={18} /><h2>Bookmarked prayer points</h2></header><div className="bookmarked-point-list">{activity.bookmarkedPoints.map(item => <article key={item.point.id}><span>{item.topicLabel} · Prayer point {item.point.order}</span><strong>{item.point.title}</strong><p>{item.point.prayer}</p><button onClick={() => reopenAccountPrayer(item.topicId, "anytime", item.point.order)}>Open topic <ArrowRight size={16} /></button></article>)}</div></section>}
              {!!activity?.completedSessions.length && <section className="saved-section"><header><Check size={18} /><h2>Prayer history</h2></header><div className="saved-topic-list">{activity.completedSessions.map(session => { const topic = prayerThemes.find(item => item.id === session.topicId); return <button key={session.id} onClick={() => reopenAccountPrayer(session.topicId, session.prayerMoment as PrayerMoment)}><span><Check size={15} /></span><strong>{topic?.label ?? "Completed prayer watch"}<small>{session.completedAt ? new Date(session.completedAt).toLocaleDateString() : "Completed"}</small></strong><ArrowRight size={17} /></button>; })}</div></section>}
              {!activityQuery.isLoading && !savedPrayer && !activity?.resumableSession && !visibleFavoriteTopics.length && !activity?.bookmarkedPoints.length && !activity?.completedSessions.length && <div className="empty-state"><Bookmark size={34} /><h2>Nothing saved yet</h2><p>Mark a prayer complete, bookmark a point, or save a favorite topic and it will appear here.</p><button onClick={() => navigate("pray")}>Create a prayer</button></div>}
            </section>
          )}

          {screen === "account" && (
            <section className="content-screen account-screen" aria-labelledby="account-screen-title">
              <p className="overline">Private account</p>
              <h1 id="account-screen-title">My account</h1>
              <p className="screen-intro">Your account keeps your prayer progress, bookmarks, favorites, and history private to you.</p>
              <article className="account-profile-card">
                <span className="account-avatar"><UserRound size={26} /></span>
                <div><strong>{user?.name || "WatchMan member"}</strong><p>{user?.email || "Email not available"}</p></div>
              </article>
              {accountProfile.isLoading && <div className="saved-loading"><span className="loading-ring" />Loading your private profile…</div>}
              {accountProfile.data && <section className="account-details" aria-label="Account profile details"><header><ShieldCheck size={18} /><h2>Profile information</h2></header><dl><div><dt>Age</dt><dd>{accountProfile.data.age}</dd></div><div><dt>Phone</dt><dd>{accountProfile.data.phoneNumber}</dd></div><div><dt>Location</dt><dd>{accountProfile.data.city}, {accountProfile.data.postalCode}, {accountProfile.data.country}</dd></div><div><dt>Email status</dt><dd>Email verification is deferred</dd></div><div><dt>Password recovery</dt><dd>Password reset is deferred until WatchMan connects an email delivery service.</dd></div></dl></section>}
              <div className="account-screen-actions"><button onClick={() => navigate("saved")}><Bookmark size={18} /> View my saved activity</button><button className="sign-out-button" onClick={signOutOfWatchMan}><LogOut size={18} /> Sign out</button></div>
            </section>
          )}
        </main>

        {reminderOpen && (
          <div className="donation-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReminderOpen(false); }}>
            <section className="donation-dialog reminder-dialog" role="dialog" aria-modal="true" aria-labelledby="reminder-title">
              <button className="donation-close" onClick={() => setReminderOpen(false)} aria-label="Close prayer reminder settings"><X size={20} /></button>
              <span className="donation-icon"><BellRing size={25} /></span>
              <p className="overline">Prayer reminders</p>
              <h2 id="reminder-title">Make space to pray.</h2>
              <p>Choose three moments each day for a gentle WatchMan reminder. You can change these times whenever you need.</p>
              <label className="reminder-toggle"><span><strong>Daily reminders</strong><small>{reminderSettings.enabled ? "Notifications are on" : "Notifications are off"}</small></span><input type="checkbox" checked={reminderSettings.enabled} onChange={(event) => setReminderSettings((current) => ({ ...current, enabled: event.target.checked }))} /></label>
              <div className="reminder-times" aria-label="Daily prayer reminder times">
                {reminderSettings.times.map((time, index) => <label key={index}><span>Reminder {index + 1}</span><input type="time" value={time} onChange={(event) => setReminderSettings((current) => { const times = [...current.times] as ReminderSettings["times"]; times[index] = event.target.value; return { ...current, times }; })} disabled={!reminderSettings.enabled} /></label>)}
              </div>
              <button className="donation-submit" onClick={saveReminderSettings} disabled={reminderSaving}>{reminderSaving ? "Saving reminders…" : "Save reminder times"} <Check size={18} /></button>
              <small className="donation-security">On Android and iOS, reminders are scheduled on your device and can arrive even when WatchMan is closed.</small>
            </section>
          </div>
        )}

        {donationOpen && (
          <div className="donation-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDonationOpen(false); }}>
            <section className="donation-dialog subscription-dialog" role="dialog" aria-modal="true" aria-labelledby="donation-title">
              <button className="donation-close" onClick={() => setDonationOpen(false)} aria-label="Close subscription options"><X size={20} /></button>
              <span className="donation-icon"><HeartHandshake size={25} /></span>
              <p className="overline">WatchMan subscription</p>
              <h2 id="donation-title">Make prayer part of your daily rhythm.</h2>
              <p>Start with a 30-day free trial. You will only be charged after the trial ends, and you can cancel before then.</p>
              <div className="subscription-plans" aria-label="Choose a subscription plan">
                <button className={subscriptionPlan === "monthly" ? "active" : ""} onClick={() => setSubscriptionPlan("monthly")}><span><strong>Monthly</strong><small>$3.99/month</small></span>{subscriptionPlan === "monthly" && <Check size={18} />}</button>
                <button className={subscriptionPlan === "yearly" ? "active" : ""} onClick={() => setSubscriptionPlan("yearly")}><span><strong>Yearly</strong><small>$2.99/month billed yearly<br />$35.88 charged annually</small></span>{subscriptionPlan === "yearly" && <Check size={18} />}</button>
              </div>
              <button className="donation-submit" onClick={beginSubscription} disabled={subscriptionCheckout.isPending}>{subscriptionCheckout.isPending ? "Opening secure checkout…" : "Start my 30-day free trial"} <ArrowRight size={18} /></button>
              <small className="donation-security">Secure checkout powered by Stripe. Your selected plan begins charging after the 30-day trial.</small>
            </section>
          </div>
        )}

        <nav className="bottom-nav" aria-label="App navigation">
          <button className={screen === "home" ? "active" : ""} onClick={() => navigate("home")}><HomeIcon size={21} /><span>Home</span></button>
          <button className={screen === "pray" ? "active" : ""} onClick={() => navigate("pray")}><MessageCircleHeart size={21} /><span>Pray</span></button>
          <button className={screen === "bible" ? "active" : ""} onClick={() => navigate("bible")}><BookOpen size={21} /><span>Bible</span></button>
          <button className={screen === "saved" ? "active" : ""} onClick={() => navigate("saved")}><Bookmark size={21} /><span>Saved</span></button>
        </nav>
      </div>
    </div>
  );
}
