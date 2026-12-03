// WatchMan prayer library: topic names follow the user-provided table of contents.
// The imported 40-topic MFM Prayer Battle source is presented first; legacy topic
// identities remain stable after it with their source numbers shifted by 40.
import { attachedMfmPrayerBattleTopics } from "./attachedMfmPrayerBattle1200";
import { attached30DayWatchmanTopics } from "./attached30DayWatchmanGuide";
import { topicScriptureByNumber } from "./attached216TopicScriptures";
import { attachedDocxPrayerTopics } from "./attachedDocxPrayerLibrary";
import { attachedPart1To113 } from "./attachedPart1To113";
import { attachedPart4Topics114To216 } from "./attachedPart4Topics114To216";
import { attachedTopics4To6 } from "./attachedTopics4To6";

export type PrayerTopic = {
  id: string;
  source: "existing_prayer_library";
  sourceNumber: number;
  label: string;
  category: string;
  keywords: string[];
  searchText?: string;
  title: string;
  purpose: string[];
  introduction: string;
  confession: string;
  scripture: string;
  verse: string;
};

type TopicFoundation = {
  category: string;
  scripture: string;
  verse: string;
  purpose: string[];
  introduction: string;
};

const topicTitles = [
  "For Spiritual Growth",
  "Power Against Desert Spirits",
  "For Profitable Sales",
  "Power Against Sexual Perversion",
  "Attacking The Enemy of Your Calling",
  "Uprooting The Tree of Non-achievement",
  "Spiritual Sanitation",
  "Deliverance From Evil Inheritance",
  "Power Against Unrepentant Household Wickedness",
  "Speaking Destruction Unto Evil Growth",
  "Power Against Evil Marital Magnets",
  "Deliverance From Foundational Bondage",
  "Removing Blockages Operating at The Edge of Miracles",
  "Prayer For Protection And Spiritual Sanitation",
  "Defeating Satanic Network",
  "You Shall Be The Head And Not The Tail",
  "Victory in The Human Court",
  "Removing Hindrances to Advancement And Demolishing Stumbling Blocks",
  "Spiritual Checkup",
  "To Know God's Will Concerning Any Issue",
  "Power For a New Beginning",
  "Victory Tablet",
  "Victory Over Financial Handicap",
  "For Rapid Manifestations of Miracles",
  "Defeating Anti-conception Forces",
  "Praying For The Hedge of Thorns",
  "For Multiple Breakthroughs",
  "Dissolving Unprofitable Growth",
  "Come Alive",
  "Ease of Passage",
  "Revoking Evil Decrees",
  "For Stubborn Situations",
  "Unseating The Strongman",
  "New Opening",
  "Against Demon-inspired Sickness",
  "To Revoke Evil Dedication",
  "War Against Marriage Breakers",
  "Deliverance of The Tongue",
  "For Loved Ones Who Hate The Gospel",
  "For Parents Desiring Godly Spouse For Their Children",
  "For Divine Elevation",
  "For Restoration",
  "Power to Obtain Profitable Employment",
  "Using The Blood of Jesus as a Weapon",
  "Release From Collective Captivity",
  "Paralysing The Strongman",
  "Disgracing Satanic Agents",
  "Baptism of Fire",
  "Great Deliverance",
  "Reversing Hidden Curses",
  "Anointing to Excel",
  "Crushing The Head of The Oppressor",
  "Your First Prayer Meeting in The New Year",
  "The Aggressive Prayer of The Psalmist",
  "To Arrest Unprofitable Lateness in Marriage",
  "I Shall Be The Crown of Glory",
  "Disgracing Stubborn And Unrepentant Opposition",
  "Recovery of Glory",
  "Confront And Conquer",
  "Dumbfounding Promotions",
  "Let The God of Suddenly Arise",
  "Treading Upon Serpents And Scorpions",
  "I Know That My Redeemer Liveth",
  "Deliverance From Foundational Pollution",
  "Defeating Satanic Reinforcement",
  "Bringing The Strongman to Open Shame",
  "Open Heavens",
  "Living The Mountain Top Life",
  "Power to Prosper",
  "Enough Is Enough",
  "Honey Out of The Rock",
  "Paralysing Evil Hands",
  "Success in Competition",
  "Power to Retain",
  "I Shall Not Be Moved",
  "Bringing Forth",
  "Cutting Off Evil Linkage",
  "Deliverance From Spirit of Religion",
  "For Supernatural Breakthroughs",
  "Make Your Way Plain Before My Face",
  "Breaking The Evil Flow",
  "Receiving Fresh Fire From Above",
  "Holy Disturbance",
  "Freedom From Inordinate Affections And Soul-ties",
  "War Against Anti-marriage Forces",
  "Safeguarding Your Home",
  "To Dissolve Plans For Separation And Divorce",
  "Deliverance From The Spirit of Marriage Destruction",
  "War Against Conflicts And Hostility In The Home",
  "Deliverance From The Grip of Home Destroyers",
  "Dissolving Deadlock in Marriage Settlement Discussions",
  "To Resuscitate a Dead Marriage",
  "Releasing Children From Bondage",
  "Deliverance For Children",
  "I Refuse to Lose",
  "I Am Sentenced to Victory And Condemned to Win",
  "Death Must Die",
  "Wealth Must Change Hands",
  "I Shall Laugh Last",
  "Let Evil Stones Be Rolled Away",
  "Baptism of Promotions And Testimonies",
  "With Healing in His Wings",
  "My Haman Shall Die in My Place",
  "Power Against Destiny Killers",
  "Defeating Defeat",
  "Releasing Goods From the House of the Strongman",
  "Open Doors",
  "Breaking Anti-marriage Yokes [1]",
  "Breaking Anti-marriage Yokes [2]",
  "Power to Excel in Examination",
  "Power Against Household Witchcraft",
  "Power Against The Spirit of The Snail",
  "Destroying Disease Germs",
  "Release From Destructive Covenants",
  "Power Against Collective Captivity",
  "Power Against Evil Altars",
  "Release From Evil Blood Covenants",
  "The Early Risers’ Cry",
  "Confessing And Praying The Will of God",
  "Breaking Ministerial Curse of Failure",
  "Breaking Ancestral Evil Hold",
  "Power Against Satanic Counter Attack",
  "Power Against Marine Witchcraft",
  "Power Against Evil Names, Praises And Their Attendant Problems",
  "Power Against The Spirit of Fear",
  "Emotional & Mental Well-being",
  "Work, Career & Finances",
  "Breakthrough & Opportunities",
  "Healing & Restoration",
  "Purpose",
  "Ministry",
  "Breaking Persistent Spiritual Battles",
  "Freedom From Repeating Afflictions",
  "Breaking Evil Spiritual Patterns",
  "Freedom From Spiritual Oppression",
  "Victory Over Hidden Battles",
  "Breaking Strongholds of Darkness",
  "Protection From Spiritual Attacks",
  "Breaking Unholy Covenants",
  "Freedom From Evil Foundations",
  "Breaking Cycles of Defeat",
  "Victory Over Persistent Temptation",
  "Destroying Spiritual Obstacles",
  "Prayer Against Spiritual Manipulation",
  "Breaking Invisible Barriers",
  "Divine Protection From Evil Plans",
] as const;

const foundations: Record<string, TopicFoundation> = {
  growth: {
    category: "Spiritual growth",
    scripture: "Colossians 1:10",
    verse: "Walk worthy of the Lord unto all pleasing, being fruitful in every good work, and increasing in the knowledge of God.",
    purpose: ["You desire a deeper walk with God.", "You need renewed discipline in prayer and Scripture.", "You want your character to reflect Christ."],
    introduction: "God forms steady disciples through truth, obedience, and the daily work of the Holy Spirit. Pray with humility and be ready to follow the next faithful step He shows you.",
  },
  marriage: {
    category: "Marriage & family",
    scripture: "Psalm 127:1",
    verse: "Except the Lord build the house, they labour in vain that build it.",
    purpose: ["Your home needs peace, wisdom, or restoration.", "You are praying for godly relationships and healthy boundaries.", "You want Christ to govern your words and decisions."],
    introduction: "The Lord cares about truth, safety, faithfulness, and peace in the home. Pray without manipulating another person, and seek wise pastoral or professional support where harm is present.",
  },
  healing: {
    category: "Healing & wholeness",
    scripture: "Psalm 147:3",
    verse: "He healeth the broken in heart, and bindeth up their wounds.",
    purpose: ["You need strength while facing illness or recovery.", "You are asking God for healing and wise care.", "You want hope to overcome fear and discouragement."],
    introduction: "Bring your whole need to the God who heals and sustains. Pray in faith while continuing to seek appropriate medical care, wise counsel, rest, and practical support.",
  },
  provision: {
    category: "Work & provision",
    scripture: "Psalm 90:17",
    verse: "Establish thou the work of our hands upon us; yea, the work of our hands establish thou it.",
    purpose: ["You need honest work, provision, or progress.", "You want wisdom for money, study, or responsibility.", "You are asking God to establish diligent effort."],
    introduction: "God calls us to diligent work, wise stewardship, integrity, and trust. Ask Him to open right doors and to give you courage for the practical actions that accompany prayer.",
  },
  direction: {
    category: "Purpose & direction",
    scripture: "Proverbs 3:5–6",
    verse: "Trust in the Lord with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.",
    purpose: ["You need clarity about a decision or calling.", "Delay or confusion has weakened your focus.", "You want courage to obey God's direction."],
    introduction: "The Lord leads through Scripture, prayer, wisdom, and faithful action. Lay down panic, test every direction by God's Word, and ask for a clear next step.",
  },
  protection: {
    category: "Protection & deliverance",
    scripture: "Psalm 121:7–8",
    verse: "The Lord shall preserve thee from all evil: he shall preserve thy soul. The Lord shall preserve thy going out and thy coming in.",
    purpose: ["You are seeking God's protection over life and home.", "Fear, oppression, or repeated trouble has disturbed your peace.", "You want to stand in Christ with wisdom and courage."],
    introduction: "Jesus Christ is greater than every power of darkness. Pray from a place of faith rather than panic, reject retaliation against people, and take wise steps toward safety and accountability.",
  },
  breakthrough: {
    category: "Breakthrough & restoration",
    scripture: "Isaiah 43:19",
    verse: "Behold, I will do a new thing; now it shall spring forth; shall ye not know it?",
    purpose: ["A stubborn obstacle has resisted faithful effort.", "You need restoration, progress, or a new beginning.", "You are ready to combine prayer with obedient action."],
    introduction: "God can make a way where none is visible. Bring Him the delay, release bitterness and despair, and receive wisdom to recognize and walk through the doors He opens.",
  },
  consecration: {
    category: "Consecration & freedom",
    scripture: "Psalm 51:10",
    verse: "Create in me a clean heart, O God; and renew a right spirit within me.",
    purpose: ["You want freedom from sin, bondage, or destructive patterns.", "You need a clean heart and renewed spiritual alertness.", "You desire to submit every area of life to Christ."],
    introduction: "God's grace leads us into repentance, truth, and freedom. Confess what is yours to confess, reject shame, and invite the Holy Spirit to renew your desires and habits.",
  },
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function stableTopicId(label: string, sourceNumber: number) {
  const base = slugify(label);
  return base === "preparing-me-for-the-coming-of-the-lord" ? `${base}-${sourceNumber}` : base;
}
function guideCategory(label: string, theme: string): PrayerTopic["category"] {
  const value = `${label} ${theme}`.toLowerCase();
  if (/healing|deliverance|health|restore|lost/.test(value)) return "Healing & wholeness";
  if (/marriage|family|anger|bitterness|unforgiveness|relationship/.test(value)) return "Marriage & family";
  if (/opportunit|provision|financial|wealth|career|work|favour/.test(value)) return "Work & provision";
  if (/purpose|calling|ministry|instrument|testimony|direction/.test(value)) return "Purpose & direction";
  if (/break|battle|victory|overcome|flesh|temptation|spiritual warfare/.test(value)) return "Protection & deliverance";
  if (/coming of the lord|secret place|holiness|consecration|repent|prayer altar|faith/.test(value)) return "Consecration & freedom";
  return "Spiritual growth";
}

function chooseFoundation(label: string): TopicFoundation {
  const value = label.toLowerCase();
  if (/marriage|home|children|parents|loved ones|soul-ties/.test(value)) return foundations.marriage;
  if (/sick|disease|healing|conception|bringing forth|passage/.test(value)) return foundations.healing;
  if (/sales|financial|employment|prosper|wealth|promotion|excel|competition|retain/.test(value)) return foundations.provision;
  if (/calling|will|ministerial|way plain|new year|tongue|gospel/.test(value)) return foundations.direction;
  if (/growth|sanitation|checkup|religion|fire|psalmist|early risers|blood of jesus/.test(value)) return foundations.growth;
  if (/new beginning|restoration|breakthrough|miracle|opening|open doors|glory|suddenly|come alive|defeat|lose|laugh last|rolled away|honey|head and not the tail|hindrance|blockage|non-achievement/.test(value)) return foundations.breakthrough;
  if (/sexual|affections|dedication|covenant|inheritance|pollution|evil names/.test(value)) return foundations.consecration;
  return foundations.protection;
}

function buildPrayerTopic(label: string, index: number): PrayerTopic {
  const foundation = chooseFoundation(label);
  return {
    id: slugify(label),
    source: "existing_prayer_library",
    sourceNumber: index + 1,
    label,
    title: label,
    category: foundation.category,
    keywords: `${label} ${foundation.category}`.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2),
    purpose: foundation.purpose,
    introduction: foundation.introduction,
    confession: `I stand on ${foundation.scripture}. God's truth is greater than fear, delay, accusation, and every contrary report.`,
    scripture: foundation.scripture,
    verse: foundation.verse,
  };
}

export const existingPrayerTopics: PrayerTopic[] = topicTitles.slice(0, 125).map(buildPrayerTopic);

export const mfmPrayerBattleTopics: PrayerTopic[] = attachedMfmPrayerBattleTopics.map((topic, index) => buildPrayerTopic(topic.sourceLabel, index));

const shiftedExistingPrayerTopics = existingPrayerTopics.map((topic) => ({
  ...topic,
  sourceNumber: topic.sourceNumber + mfmPrayerBattleTopics.length,
}));

const shiftedAdditionalPrayerTopics = topicTitles.slice(125).map((label, index) => buildPrayerTopic(label, index + 125 + mfmPrayerBattleTopics.length));
const thirtyDayWatchmanTopics: PrayerTopic[] = attached30DayWatchmanTopics.map((topic, index) => {
  const label = topic.sourceLabel.toLowerCase().replace(/\b([a-z])/g, (_, letter: string) => letter.toUpperCase());
  const topicId = `30-day-watchman-${slugify(topic.sourceLabel)}`;
  return {
    id: topicId,
    source: "existing_prayer_library",
    sourceNumber: 186 + index + 1,
    label,
    title: label,
    category: guideCategory(topic.sourceLabel, topic.theme),
    keywords: `${label} ${topic.theme} ${topic.scriptures}`.toLowerCase().split(/[^a-z0-9]+/).filter(word => word.length > 2),
    purpose: [topic.theme, `Meditate on ${topic.scriptures}.`, "Pray each point faithfully and practically."],
    introduction: `This 30-day Watchman guide focuses on ${topic.theme.toLowerCase()} through the prayer theme ${label.toLowerCase()}.`,
    confession: `I stand on ${topic.scriptures}. God's truth guides me as I pray with faith and obedience.`,
    scripture: topic.scriptures,
    verse: `Key Scriptures: ${topic.scriptures}`,
  };
});

function applyAttachedTopicScripture(topic: PrayerTopic): PrayerTopic {
  const attached = topicScriptureByNumber[topic.sourceNumber];
  if (!attached) return topic;
  return {
    ...topic,
    scripture: attached.scripture,
    verse: attached.verse,
    confession: `I stand on ${attached.scripture}. God's truth guides me as I pray with faith and obedience.`,
  };
}

// The DOCX prayer points are consolidated into these original topic identities;
// no duplicate topic catalog is exposed to the prayer picker.
export const allPrayerTopics: PrayerTopic[] = attachedDocxPrayerTopics.map((topic) => {
  const imported = attachedPart1To113.find((candidate) => candidate.sourceNumber === topic.sourceNumber);
  const attachedPart4 = attachedPart4Topics114To216.find((candidate) => candidate.sourceNumber === topic.sourceNumber);
  const attachedTopics4To6Source = attachedTopics4To6.find((candidate) => candidate.sourceNumber === topic.sourceNumber);
  const source = attachedPart4 ?? attachedTopics4To6Source ?? imported ?? topic;
  const firstPoint = source.points[0]!;
  const category = guideCategory(topic.topicLabel, topic.topicLabel);
  return {
    id: stableTopicId(source.topicLabel, source.sourceNumber),
    source: "existing_prayer_library",
    sourceNumber: source.sourceNumber,
    label: source.topicLabel,
    title: source.topicLabel,
    category,
    keywords: `${source.topicLabel} ${category}`.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2),
    purpose: ["You are bringing this prayer topic honestly before God.", "You desire faith, help, and direction in this area.", "You are ready to pray with sincerity and trust in Jesus Christ."],
    introduction: `Bring the topic “${source.topicLabel}” to God with an honest heart and expectant faith.`,
    confession: `I stand on ${firstPoint.scriptureReference}. God's truth guides me as I pray in faith and obedience.`,
    scripture: firstPoint.scriptureReference,
    verse: firstPoint.scriptureText,
  };
});

// Kept for compatibility with older imports.
export const additionalPrayerThemes = allPrayerTopics;
