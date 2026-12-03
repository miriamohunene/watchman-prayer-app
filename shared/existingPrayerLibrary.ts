// Original WatchMan fixed prayer library preserved before the additive DOCX import.
// Source Scripture: public-domain KJV corpus (MIT-licensed aruljohn/Bible-kjv).
import type { PrayerLibraryPoint } from "./prayerGeneration";

export type PrayerLibraryTopic = { topicId: string; topicNumber: number; topicLabel: string; category: string; points: PrayerLibraryPoint[] };

export const existingPrayerLibrary = {
  "maxPrayersPerTopic": 7,
  "topics": [
    {
      "topicId": "for-spiritual-growth",
      "topicNumber": 1,
      "topicLabel": "For Spiritual Growth",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "for-spiritual-growth-1",
          "order": 1,
          "title": "Rooted in the Word",
          "scriptureReference": "Colossians 3:16",
          "scriptureText": "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
          "prayer": "Lord, help your word to dwell richly in me so I listen, sing, teach, and grow in you, in Jesus’ name. Amen."
        },
        {
          "id": "for-spiritual-growth-2",
          "order": 2,
          "title": "Seek His Will",
          "scriptureReference": "Colossians 1:9",
          "scriptureText": "For this cause we also, since the day we heard it, do not cease to pray for you, and to desire that ye might be filled with the knowledge of his will in all wisdom and spiritual understanding;",
          "prayer": "Father, fill me with knowledge of your will and give wisdom to live it out with steady devotion, in Jesus’ name. Amen."
        },
        {
          "id": "for-spiritual-growth-3",
          "order": 3,
          "title": "Spirit of Revelation",
          "scriptureReference": "Ephesians 1:17",
          "scriptureText": "That the God of our Lord Jesus Christ, the Father of glory, may give unto you the spirit of wisdom and revelation in the knowledge of him:",
          "prayer": "Give me the spirit of wisdom and revelation to know you more clearly and act with holy insight, in Jesus’ name. Amen."
        },
        {
          "id": "for-spiritual-growth-4",
          "order": 4,
          "title": "Heart-Searching Word",
          "scriptureReference": "Hebrews 4:12",
          "scriptureText": "For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit, and of the joints and marrow, and is a discerner of the thoughts and intents of the heart.",
          "prayer": "Use your living word to search my heart, show hidden motives, and guide me toward honest change, in Jesus’ name. Amen."
        },
        {
          "id": "for-spiritual-growth-5",
          "order": 5,
          "title": "Responsive to Correction",
          "scriptureReference": "Proverbs 1:23",
          "scriptureText": "Turn you at my reproof: behold, I will pour out my spirit unto you, I will make known my words unto you.",
          "prayer": "Turn my heart at your reproof; pour out your Spirit to teach and make your words known to me, in Jesus’ name. Amen."
        },
        {
          "id": "for-spiritual-growth-6",
          "order": 6,
          "title": "Humble Revival",
          "scriptureReference": "Isaiah 57:15",
          "scriptureText": "For thus saith the high and lofty One that inhabiteth eternity, whose name is Holy; I dwell in the high and holy place, with him also that is of a contrite and humble spirit, to revive the spirit of the humble, and to revive the heart of the contrite ones.",
          "prayer": "Father, breathe revival into my contrite and humble spirit so I may be renewed and attentive to you, in Jesus’ name. Amen."
        },
        {
          "id": "for-spiritual-growth-7",
          "order": 7,
          "title": "Fruitful Grace",
          "scriptureReference": "Colossians 1:6",
          "scriptureText": "Which is come unto you, as it is in all the world; and bringeth forth fruit, as it doth also in you, since the day ye heard of it, and knew the grace of God in truth:",
          "prayer": "Let the gospel in me bear visible fruit of Christlike character, growing in grace from the day I first believed, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-desert-spirits",
      "topicNumber": 2,
      "topicLabel": "Power Against Desert Spirits",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-desert-spirits-1",
          "order": 1,
          "title": "Quiet Courage",
          "scriptureReference": "Isaiah 41:10",
          "scriptureText": "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
          "prayer": "Lord, when I feel overwhelmed, strengthen and uphold me with your steady hand so I can stand with courage, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-desert-spirits-2",
          "order": 2,
          "title": "Trust and Shield",
          "scriptureReference": "Psalms 115:11",
          "scriptureText": "Ye that fear the LORD, trust in the LORD: he is their help and their shield.",
          "prayer": "Father, help me to trust you daily, knowing you are my help and shield protecting home and heart, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-desert-spirits-3",
          "order": 3,
          "title": "Encircling Presence",
          "scriptureReference": "Psalms 34:7",
          "scriptureText": "The angel of the LORD encampeth round about them that fear him, and delivereth them.",
          "prayer": "God, surround our household with your protecting care and deliver us from hidden fears so peace can settle, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-desert-spirits-4",
          "order": 4,
          "title": "Safe Refuge",
          "scriptureReference": "Proverbs 14:26",
          "scriptureText": "In the fear of the LORD is strong confidence: and his children shall have a place of refuge.",
          "prayer": "Lord, root my confidence in you so our home becomes a safe place of refuge and steady peace, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-desert-spirits-5",
          "order": 5,
          "title": "Strength and Praise",
          "scriptureReference": "Psalms 28:7",
          "scriptureText": "The LORD is my strength and my shield; my heart trusted in him, and I am helped: therefore my heart greatly rejoiceth; and with my song will I praise him.",
          "prayer": "Thank you, God, for being my strength and shield; fill my heart with trust and songs of praise tonight, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-desert-spirits-6",
          "order": 6,
          "title": "Refuge for Oppressed",
          "scriptureReference": "Psalms 9:9",
          "scriptureText": "The LORD also will be a refuge for the oppressed, a refuge in times of trouble.",
          "prayer": "Merciful God, be a firm refuge for us in times of trouble, sheltering our minds and restoring calm, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-desert-spirits-7",
          "order": 7,
          "title": "Guarded Speech",
          "scriptureReference": "Proverbs 21:23",
          "scriptureText": "Whoso keepeth his mouth and his tongue keepeth his soul from troubles.",
          "prayer": "Holy Spirit, guide my words and silence when needed so I protect my soul and preserve peace in our home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-profitable-sales",
      "topicNumber": 3,
      "topicLabel": "For Profitable Sales",
      "category": "Work & provision",
      "points": [
        {
          "id": "for-profitable-sales-1",
          "order": 1,
          "title": "Gather by Labor",
          "scriptureReference": "Proverbs 13:11",
          "scriptureText": "Wealth gotten by vanity shall be diminished: but he that gathereth by labour shall increase.",
          "prayer": "Lord, help me earn honestly through consistent work, growing provision slowly and steadily that I may bless others, in Jesus’ name. Amen."
        },
        {
          "id": "for-profitable-sales-2",
          "order": 2,
          "title": "Hands That Give",
          "scriptureReference": "Ephesians 4:28",
          "scriptureText": "Let him that stole steal no more: but rather let him labour, working with his hands the thing which is good, that he may have to give to him that needeth.",
          "prayer": "Father, teach my hands to work for good so I have to share with those in need, in Jesus’ name. Amen."
        },
        {
          "id": "for-profitable-sales-3",
          "order": 3,
          "title": "Honor With Increase",
          "scriptureReference": "Proverbs 3:9",
          "scriptureText": "Honour the LORD with thy substance, and with the firstfruits of all thine increase:",
          "prayer": "Lord, help me honor you with my resources and give you the firstfruits of any increase I receive, in Jesus’ name. Amen."
        },
        {
          "id": "for-profitable-sales-4",
          "order": 4,
          "title": "Remembered Work",
          "scriptureReference": "Hebrews 6:10",
          "scriptureText": "For God is not unrighteous to forget your work and labour of love, which ye have shewed toward his name, in that ye have ministered to the saints, and do minister.",
          "prayer": "Gracious God, remind me that my faithful labor and love are seen by you and never forgotten, in Jesus’ name. Amen."
        },
        {
          "id": "for-profitable-sales-5",
          "order": 5,
          "title": "Established Endeavors",
          "scriptureReference": "Psalms 138:8",
          "scriptureText": "The LORD will perfect that which concerneth me: thy mercy, O LORD, endureth for ever: forsake not the works of thine own hands.",
          "prayer": "Sovereign Lord, perfect the projects that concern me and bless the work of my hands for your mercy, in Jesus’ name. Amen."
        },
        {
          "id": "for-profitable-sales-6",
          "order": 6,
          "title": "Fruit Of Labor",
          "scriptureReference": "Isaiah 62:8",
          "scriptureText": "The LORD hath sworn by his right hand, and by the arm of his strength, Surely I will no more give thy corn to be meat for thine enemies; and the sons of the stranger shall not drink thy wine, for the which thou hast laboured:",
          "prayer": "Lord, keep my harvest for me and protect the fruit of my labor from loss or wasted effort, in Jesus’ name. Amen."
        },
        {
          "id": "for-profitable-sales-7",
          "order": 7,
          "title": "Not In Vain",
          "scriptureReference": "Isaiah 65:23",
          "scriptureText": "They shall not labour in vain, nor bring forth for trouble; for they are the seed of the blessed of the LORD, and their offspring with them.",
          "prayer": "Heavenly Father, let my work not be in vain but yield steady fruit for my family and your blessing, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-sexual-perversion",
      "topicNumber": 4,
      "topicLabel": "Power Against Sexual Perversion",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "power-against-sexual-perversion-1",
          "order": 1,
          "title": "Nearness and Purity",
          "scriptureReference": "James 4:8",
          "scriptureText": "Draw nigh to God, and he will draw nigh to you. Cleanse your hands, ye sinners; and purify your hearts, ye double minded.",
          "prayer": "Lord, help me draw near to you, cleanse my hands and purify my heart so I stay alert and holy, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-sexual-perversion-2",
          "order": 2,
          "title": "Assured Cleansing",
          "scriptureReference": "Hebrews 10:22",
          "scriptureText": "Let us draw near with a true heart in full assurance of faith, having our hearts sprinkled from an evil conscience, and our bodies washed with pure water.",
          "prayer": "Jesus, let me draw near with a true heart, assured your cleansing removes my guilt and renews my spirit, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-sexual-perversion-3",
          "order": 3,
          "title": "Pure Heart",
          "scriptureReference": "Psalms 24:4",
          "scriptureText": "He that hath clean hands, and a pure heart; who hath not lifted up his soul unto vanity, nor sworn deceitfully.",
          "prayer": "Father, create clean hands and a pure heart in me, free me from vanity and deceitful ways, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-sexual-perversion-4",
          "order": 4,
          "title": "Redemption's Freedom",
          "scriptureReference": "Ephesians 1:7",
          "scriptureText": "In whom we have redemption through his blood, the forgiveness of sins, according to the riches of his grace;",
          "prayer": "Thank you, Lord, for redemption through Christ’s blood and the forgiveness that lets me walk free from past chains, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-sexual-perversion-5",
          "order": 5,
          "title": "Mercy and Truth",
          "scriptureReference": "Proverbs 16:6",
          "scriptureText": "By mercy and truth iniquity is purged: and by the fear of the LORD men depart from evil.",
          "prayer": "Father, teach me mercy and truth so my wrongs are purged and I turn from destructive paths with sober heart, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-sexual-perversion-6",
          "order": 6,
          "title": "Healing Cleansing Power",
          "scriptureReference": "Matthew 10:8",
          "scriptureText": "Heal the sick, cleanse the lepers, raise the dead, cast out devils: freely ye have received, freely give.",
          "prayer": "Lord Jesus, heal what is broken, cleanse me of uncleanness, and set me free from inner darkness, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-sexual-perversion-7",
          "order": 7,
          "title": "Pureness Wins Favor",
          "scriptureReference": "Proverbs 22:11",
          "scriptureText": "He that loveth pureness of heart, for the grace of his lips the king shall be his friend.",
          "prayer": "Help me love a pure heart, speak with gracious lips, and find favor in your sight rather than the world’s, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "attacking-the-enemy-of-your-calling",
      "topicNumber": 5,
      "topicLabel": "Attacking The Enemy of Your Calling",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "attacking-the-enemy-of-your-calling-1",
          "order": 1,
          "title": "Assured Purpose",
          "scriptureReference": "Isaiah 46:11",
          "scriptureText": "Calling a ravenous bird from the east, the man that executeth my counsel from a far country: yea, I have spoken it, I will also bring it to pass; I have purposed it, I will also do it.",
          "prayer": "Lord, confirm Your chosen purpose for my life and strengthen me to press toward it despite opposition, in Jesus’ name. Amen."
        },
        {
          "id": "attacking-the-enemy-of-your-calling-2",
          "order": 2,
          "title": "Eyes of Understanding in Prayer",
          "scriptureReference": "Ephesians 1:18",
          "scriptureText": "The eyes of your understanding being enlightened; that ye may know what is the hope of his calling, and what the riches of the glory of his inheritance in the saints,",
          "prayer": "Father, enlighten my understanding so I clearly see Your hope for my calling and discern opposition to it, in Jesus’ name. Amen."
        },
        {
          "id": "attacking-the-enemy-of-your-calling-3",
          "order": 3,
          "title": "Seek Wise Counsel",
          "scriptureReference": "Romans 9:11",
          "scriptureText": "(For the children being not yet born, neither having done any good or evil, that the purpose of God according to election might stand, not of works, but of him that calleth;)",
          "prayer": "God, give me humble hearts to seek and receive wise counsel that exposes hindrances and guides decisive obedience, in Jesus’ name. Amen."
        },
        {
          "id": "attacking-the-enemy-of-your-calling-4",
          "order": 4,
          "title": "Draw Out Wisdom",
          "scriptureReference": "Proverbs 1:5",
          "scriptureText": "A wise man will hear, and will increase learning; and a man of understanding shall attain unto wise counsels:",
          "prayer": "Lord, help me and my advisers to draw out hidden counsel and discern strategies that overcome barriers to Your call, in Jesus’ name. Amen."
        },
        {
          "id": "attacking-the-enemy-of-your-calling-5",
          "order": 5,
          "title": "Courage in Conflict",
          "scriptureReference": "Proverbs 20:5",
          "scriptureText": "Counsel in the heart of man is like deep water; but a man of understanding will draw it out.",
          "prayer": "Sustain my courage when forces oppose my calling, that I may stand firm and follow You without fear, in Jesus’ name. Amen."
        },
        {
          "id": "attacking-the-enemy-of-your-calling-6",
          "order": 6,
          "title": "Deliverance from Plots",
          "scriptureReference": "Ephesians 1:11",
          "scriptureText": "In whom also we have obtained an inheritance, being predestinated according to the purpose of him who worketh all things after the counsel of his own will:",
          "prayer": "Father, protect me from secret schemes and discouraging plans hatched against my walk, preserving my focus and faithfulness, in Jesus’ name. Amen."
        },
        {
          "id": "attacking-the-enemy-of-your-calling-7",
          "order": 7,
          "title": "God My Refuge",
          "scriptureReference": "Isaiah 40:14",
          "scriptureText": "With whom took he counsel, and who instructed him, and taught him in the path of judgment, and taught him knowledge, and shewed to him the way of understanding?",
          "prayer": "Lord, be my rock and fortress so I may persevere faithfully and fulfill Your purpose amid trials and attacks, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "uprooting-the-tree-of-non-achievement",
      "topicNumber": 6,
      "topicLabel": "Uprooting The Tree of Non-achievement",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "uprooting-the-tree-of-non-achievement-1",
          "order": 1,
          "title": "Steadfast Courage",
          "scriptureReference": "Psalms 31:24",
          "scriptureText": "Be of good courage, and he shall strengthen your heart, all ye that hope in the LORD.",
          "prayer": "Lord, give us steady courage to keep working patiently and strengthen our hearts as we hope in you, in Jesus’ name. Amen."
        },
        {
          "id": "uprooting-the-tree-of-non-achievement-2",
          "order": 2,
          "title": "Open Door for Effort",
          "scriptureReference": "Revelation 3:8",
          "scriptureText": "I know thy works: behold, I have set before thee an open door, and no man can shut it: for thou hast a little strength, and hast kept my word, and hast not denied my name.",
          "prayer": "Father, thank you for the open doors you provide; help me walk through them with faithful effort and perseverance, in Jesus’ name. Amen."
        },
        {
          "id": "uprooting-the-tree-of-non-achievement-3",
          "order": 3,
          "title": "Fruitful Habits",
          "scriptureReference": "Colossians 1:10",
          "scriptureText": "That ye might walk worthy of the Lord unto all pleasing, being fruitful in every good work, and increasing in the knowledge of God;",
          "prayer": "Teach me daily habits that produce fruit in every good work, increasing my love and knowledge of you, in Jesus’ name. Amen."
        },
        {
          "id": "uprooting-the-tree-of-non-achievement-4",
          "order": 4,
          "title": "Nurturing Provision",
          "scriptureReference": "Psalms 104:13",
          "scriptureText": "He watereth the hills from his chambers: the earth is satisfied with the fruit of thy works.",
          "prayer": "Lord, water my efforts and satisfy the ground of my life so steady growth and fruitfulness follow, in Jesus’ name. Amen."
        },
        {
          "id": "uprooting-the-tree-of-non-achievement-5",
          "order": 5,
          "title": "Hope and Mercy",
          "scriptureReference": "Psalms 130:7",
          "scriptureText": "Let Israel hope in the LORD: for with the LORD there is mercy, and with him is plenteous redemption.",
          "prayer": "Help me place my hope in your mercy, trusting your redeeming patience as I persist in faithful, humble work, in Jesus’ name. Amen."
        },
        {
          "id": "uprooting-the-tree-of-non-achievement-6",
          "order": 6,
          "title": "Soul Encouragement",
          "scriptureReference": "Psalms 42:5",
          "scriptureText": "Why art thou cast down, O my soul? and why art thou disquieted in me? hope thou in God: for I shall yet praise him for the help of his countenance.",
          "prayer": "When discouragement rises, renew my hope in you so my soul praises you and continues diligent work, in Jesus’ name. Amen."
        },
        {
          "id": "uprooting-the-tree-of-non-achievement-7",
          "order": 7,
          "title": "Strength for the Way",
          "scriptureReference": "Psalms 84:5",
          "scriptureText": "Blessed is the man whose strength is in thee; in whose heart are the ways of them.",
          "prayer": "Strengthen me so my heart keeps your ways, helping me cultivate wise routines and courage for steady progress, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "spiritual-sanitation",
      "topicNumber": 7,
      "topicLabel": "Spiritual Sanitation",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "spiritual-sanitation-1",
          "order": 1,
          "title": "Seek Wisdom Daily",
          "scriptureReference": "Proverbs 4:5",
          "scriptureText": "Get wisdom, get understanding: forget it not; neither decline from the words of my mouth.",
          "prayer": "Lord, help me get wisdom and understanding, keep your words before me and steady my heart in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-sanitation-2",
          "order": 2,
          "title": "Apply Heart to Instruction",
          "scriptureReference": "Proverbs 23:12",
          "scriptureText": "Apply thine heart unto instruction, and thine ears to the words of knowledge.",
          "prayer": "Father, train my heart to attend instruction and open my ears to your words of knowledge each day in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-sanitation-3",
          "order": 3,
          "title": "Night Song Reflection",
          "scriptureReference": "Psalms 77:6",
          "scriptureText": "I call to remembrance my song in the night: I commune with mine own heart: and my spirit made diligent search.",
          "prayer": "Lord, when doubts come I will call my song and commune with my heart, searching for you anew in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-sanitation-4",
          "order": 4,
          "title": "Comfort for the Broken",
          "scriptureReference": "Psalms 34:18",
          "scriptureText": "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
          "prayer": "God, draw near to my broken places, heal my contrite spirit and remind me of your saving presence in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-sanitation-5",
          "order": 5,
          "title": "Broken Heart Offering",
          "scriptureReference": "Psalms 51:17",
          "scriptureText": "The sacrifices of God are a broken spirit: a broken and a contrite heart, O God, thou wilt not despise.",
          "prayer": "Heavenly Father, give me a humble, broken and contrite heart as my offering, knowing you will not despise it in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-sanitation-6",
          "order": 6,
          "title": "Persevering Prayer Life",
          "scriptureReference": "Ephesians 6:18",
          "scriptureText": "Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints;",
          "prayer": "Sustain me to pray always in the Spirit, watching with perseverance and interceding for others with steady devotion in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-sanitation-7",
          "order": 7,
          "title": "Early Seeking Spirit",
          "scriptureReference": "Isaiah 26:9",
          "scriptureText": "With my soul have I desired thee in the night; yea, with my spirit within me will I seek thee early: for when thy judgments are in the earth, the inhabitants of the world will learn righteousness.",
          "prayer": "With my soul I desire you, Lord; help me seek you early and pursue righteousness through your guidance each day in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-from-evil-inheritance",
      "topicNumber": 8,
      "topicLabel": "Deliverance From Evil Inheritance",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "deliverance-from-evil-inheritance-1",
          "order": 1,
          "title": "Cleanse My Guilt",
          "scriptureReference": "Psalms 51:14",
          "scriptureText": "Deliver me from bloodguiltiness, O God, thou God of my salvation: and my tongue shall sing aloud of thy righteousness.",
          "prayer": "Lord, cleanse me from the guilt and shame that cling to my heart; set my tongue to praise you, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-evil-inheritance-2",
          "order": 2,
          "title": "Freedom From Worldliness",
          "scriptureReference": "Psalms 108:1",
          "scriptureText": "O God, my heart is fixed; I will sing and give praise, even with my glory.",
          "prayer": "Jesus, deliver me from worldly patterns that pull me away, and show me freedom to live for you, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-evil-inheritance-3",
          "order": 3,
          "title": "Purify My Hands",
          "scriptureReference": "Psalms 18:20",
          "scriptureText": "The LORD rewarded me according to my righteousness; according to the cleanness of my hands hath he recompensed me.",
          "prayer": "Father, refine my actions and reward, cleanse my hands and motives that I may walk in honest ways, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-evil-inheritance-4",
          "order": 4,
          "title": "Teach My Way",
          "scriptureReference": "Psalms 86:11",
          "scriptureText": "Teach me thy way, O LORD; I will walk in thy truth: unite my heart to fear thy name.",
          "prayer": "Lord, teach me your way and unite my heart to fear your name so I walk faithfully each day, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-evil-inheritance-5",
          "order": 5,
          "title": "Enlighten My Eyes",
          "scriptureReference": "Psalms 19:8",
          "scriptureText": "The statutes of the LORD are right, rejoicing the heart: the commandment of the LORD is pure, enlightening the eyes.",
          "prayer": "Holy Spirit, let God’s pure truth enlighten my eyes and bring clear guidance to decisions, keeping my heart alert, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-evil-inheritance-6",
          "order": 6,
          "title": "Receive Your Righteousness",
          "scriptureReference": "Psalms 24:5",
          "scriptureText": "He shall receive the blessing from the LORD, and righteousness from the God of his salvation.",
          "prayer": "Sovereign Lord, grant me your blessing and clothe me with righteousness as I trust you with every part of my life, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-evil-inheritance-7",
          "order": 7,
          "title": "Rejoice in Trust",
          "scriptureReference": "Psalms 64:10",
          "scriptureText": "The righteous shall be glad in the LORD, and shall trust in him; and all the upright in heart shall glory.",
          "prayer": "Gracious God, help me rejoice and trust you despite past patterns, that uprightness will grow in my heart and life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-unrepentant-household-wickedness",
      "topicNumber": 9,
      "topicLabel": "Power Against Unrepentant Household Wickedness",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-unrepentant-household-wickedness-1",
          "order": 1,
          "title": "Shield Me Today",
          "scriptureReference": "Psalms 140:4",
          "scriptureText": "Keep me, O LORD, from the hands of the wicked; preserve me from the violent man; who have purposed to overthrow my goings.",
          "prayer": "Lord, keep me and my household safe from those who would harm our peace, surround our steps with Your protection in Jesus’ name. Amen."
        },
        {
          "id": "power-against-unrepentant-household-wickedness-2",
          "order": 2,
          "title": "Hidden in You",
          "scriptureReference": "Psalms 32:7",
          "scriptureText": "Thou art my hiding place; thou shalt preserve me from trouble; thou shalt compass me about with songs of deliverance. Selah.",
          "prayer": "Father, be our hiding place and preserve us from trouble, filling our home with songs of deliverance and hope in Jesus’ name. Amen."
        },
        {
          "id": "power-against-unrepentant-household-wickedness-3",
          "order": 3,
          "title": "Rock for the House",
          "scriptureReference": "Psalms 31:2",
          "scriptureText": "Bow down thine ear to me; deliver me speedily: be thou my strong rock, for an house of defence to save me.",
          "prayer": "God, incline Your ear to us, be our strong rock and house of defense as we trust You for rescue and peace in Jesus’ name. Amen."
        },
        {
          "id": "power-against-unrepentant-household-wickedness-4",
          "order": 4,
          "title": "My Fortress and Trust",
          "scriptureReference": "Psalms 144:2",
          "scriptureText": "My goodness, and my fortress; my high tower, and my deliverer; my shield, and he in whom I trust; who subdueth my people under me.",
          "prayer": "Lord, be our fortress, high tower, and shield; help us trust You as our deliverer when we face pressure at home in Jesus’ name. Amen."
        },
        {
          "id": "power-against-unrepentant-household-wickedness-5",
          "order": 5,
          "title": "He Hears Our Cry",
          "scriptureReference": "Psalms 145:19",
          "scriptureText": "He will fulfil the desire of them that fear him: he also will hear their cry, and will save them.",
          "prayer": "Heavenly Father, hear our cry and fulfill our longing for peace as we reverently trust You to answer and save us in Jesus’ name. Amen."
        },
        {
          "id": "power-against-unrepentant-household-wickedness-6",
          "order": 6,
          "title": "Arise, Protect Us",
          "scriptureReference": "Psalms 17:13",
          "scriptureText": "Arise, O LORD, disappoint him, cast him down: deliver my soul from the wicked, which is thy sword:",
          "prayer": "Lord, arise and disappoint the plans that threaten our family’s peace; deliver our souls from harm and guard us, I pray in Jesus’ name. Amen."
        },
        {
          "id": "power-against-unrepentant-household-wickedness-7",
          "order": 7,
          "title": "Wait and Inherit",
          "scriptureReference": "Psalms 37:34",
          "scriptureText": "Wait on the LORD, and keep his way, and he shall exalt thee to inherit the land: when the wicked are cut off, thou shalt see it.",
          "prayer": "Teach us to wait on You, keep our ways, and give us courage and hope to inherit your peace for our home in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "speaking-destruction-unto-evil-growth",
      "topicNumber": 10,
      "topicLabel": "Speaking Destruction Unto Evil Growth",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "speaking-destruction-unto-evil-growth-1",
          "order": 1,
          "title": "Trusting God's Wisdom",
          "scriptureReference": "Psalms 40:10",
          "scriptureText": "I have not hid thy righteousness within my heart; I have declared thy faithfulness and thy salvation: I have not concealed thy lovingkindness and thy truth from the great congregation.",
          "prayer": "Lord, help me trust You completely and stop leaning on my understanding, choosing Your wisdom over old harmful patterns, in Jesus’ name. Amen."
        },
        {
          "id": "speaking-destruction-unto-evil-growth-2",
          "order": 2,
          "title": "Confession and Faith",
          "scriptureReference": "Psalms 15:2",
          "scriptureText": "He that walketh uprightly, and worketh righteousness, and speaketh the truth in his heart.",
          "prayer": "Give me faith in my heart and courage to confess Your truth aloud, turning from sin toward salvation and obedient living, in Jesus’ name. Amen."
        },
        {
          "id": "speaking-destruction-unto-evil-growth-3",
          "order": 3,
          "title": "Clothed in Truth",
          "scriptureReference": "Psalms 32:11",
          "scriptureText": "Be glad in the LORD, and rejoice, ye righteous: and shout for joy, all ye that are upright in heart.",
          "prayer": "Clothe me with truth and righteousness today so my thoughts and words reflect Christ and resist old destructive habits, in Jesus’ name. Amen."
        },
        {
          "id": "speaking-destruction-unto-evil-growth-4",
          "order": 4,
          "title": "Rooted in Christ",
          "scriptureReference": "Psalms 7:9",
          "scriptureText": "Oh let the wickedness of the wicked come to an end; but establish the just: for the righteous God trieth the hearts and reins.",
          "prayer": "Root Christ deeply in my heart so I grow in love, steady in Scripture, and form new patterns of life, in Jesus’ name. Amen."
        },
        {
          "id": "speaking-destruction-unto-evil-growth-5",
          "order": 5,
          "title": "Lead Me in Truth",
          "scriptureReference": "Psalms 96:13",
          "scriptureText": "Before the LORD: for he cometh, for he cometh to judge the earth: he shall judge the world with righteousness, and the people with his truth.",
          "prayer": "Send out Your light and truth to lead me daily to Your presence, transforming my motives and habits toward holiness, in Jesus’ name. Amen."
        },
        {
          "id": "speaking-destruction-unto-evil-growth-6",
          "order": 6,
          "title": "Fruitful, Wise Witness",
          "scriptureReference": "Ephesians 4:18",
          "scriptureText": "Having the understanding darkened, being alienated from the life of God through the ignorance that is in them, because of the blindness of their heart:",
          "prayer": "Help my life bear godly fruit and wisdom so others see life in You and harmful cycles give way to restoration, in Jesus’ name. Amen."
        },
        {
          "id": "speaking-destruction-unto-evil-growth-7",
          "order": 7,
          "title": "Mercy Meets Truth",
          "scriptureReference": "Isaiah 48:1",
          "scriptureText": "Hear ye this, O house of Jacob, which are called by the name of Israel, and are come forth out of the waters of Judah, which swear by the name of the LORD, and make mention of the God of Israel, but not in truth, nor in righteousness.",
          "prayer": "May mercy and truth meet in my heart, producing righteousness and peace that replace shame and selfish ways with healthy growth, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-evil-marital-magnets",
      "topicNumber": 11,
      "topicLabel": "Power Against Evil Marital Magnets",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-evil-marital-magnets-1",
          "order": 1,
          "title": "Answered in Trouble",
          "scriptureReference": "Psalms 91:15",
          "scriptureText": "He shall call upon me, and I will answer him: I will be with him in trouble; I will deliver him, and honour him.",
          "prayer": "Lord, when I call in trouble, meet me, deliver and honor me with your presence and help, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-marital-magnets-2",
          "order": 2,
          "title": "Help for the Needy",
          "scriptureReference": "Psalms 72:12",
          "scriptureText": "For he shall deliver the needy when he crieth; the poor also, and him that hath no helper.",
          "prayer": "Father, deliver the needy and the helpless in our home, make us channels of your aid and justice, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-marital-magnets-3",
          "order": 3,
          "title": "Serve Without Fear",
          "scriptureReference": "Luke 1:74",
          "scriptureText": "That he would grant unto us, that we being delivered out of the hand of our enemies might serve him without fear,",
          "prayer": "Lord, grant that being delivered from enemies we may serve you without fear, standing firm in your strength, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-marital-magnets-4",
          "order": 4,
          "title": "Secure Footing",
          "scriptureReference": "Proverbs 3:26",
          "scriptureText": "For the LORD shall be thy confidence, and shall keep thy foot from being taken.",
          "prayer": "God, be my confidence and keep my foot from being taken; steady our steps and protect our home, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-marital-magnets-5",
          "order": 5,
          "title": "Patient Justice",
          "scriptureReference": "Proverbs 20:22",
          "scriptureText": "Say not thou, I will recompense evil; but wait on the LORD, and he shall save thee.",
          "prayer": "Father, help me not to repay evil but to wait on you, trusting that you will save and vindicate us, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-marital-magnets-6",
          "order": 6,
          "title": "Trust, Not Fear",
          "scriptureReference": "Proverbs 29:25",
          "scriptureText": "The fear of man bringeth a snare: but whoso putteth his trust in the LORD shall be safe.",
          "prayer": "Lord, deliver us from the snare of fearing people; teach us to trust you fully and walk safely, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-marital-magnets-7",
          "order": 7,
          "title": "Life-Giving Reverence",
          "scriptureReference": "Proverbs 14:27",
          "scriptureText": "The fear of the LORD is a fountain of life, to depart from the snares of death.",
          "prayer": "Father, give us reverent fear of you as a fountain of life so we may turn from snares and live, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-from-foundational-bondage",
      "topicNumber": 12,
      "topicLabel": "Deliverance From Foundational Bondage",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "deliverance-from-foundational-bondage-1",
          "order": 1,
          "title": "Guard Against Deceit",
          "scriptureReference": "Psalms 120:2",
          "scriptureText": "Deliver my soul, O LORD, from lying lips, and from a deceitful tongue.",
          "prayer": "Lord, keep my ears and home free from lying words and deceitful tongues, and help me respond with truth and grace, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-bondage-2",
          "order": 2,
          "title": "Shelter in Trouble",
          "scriptureReference": "Psalms 143:9",
          "scriptureText": "Deliver me, O LORD, from mine enemies: I flee unto thee to hide me.",
          "prayer": "Father, when trouble comes, I run to you as my hiding place; surround our household with your care and peace, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-bondage-3",
          "order": 3,
          "title": "Steadfast Steps",
          "scriptureReference": "Psalms 56:13",
          "scriptureText": "For thou hast delivered my soul from death: wilt not thou deliver my feet from falling, that I may walk before God in the light of the living?",
          "prayer": "Thank you, Lord, for rescuing my soul; steady my feet so I may walk before you faithfully in your light, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-bondage-4",
          "order": 4,
          "title": "Love and Hatred of Evil",
          "scriptureReference": "Psalms 97:10",
          "scriptureText": "Ye that love the LORD, hate evil: he preserveth the souls of his saints; he delivereth them out of the hand of the wicked.",
          "prayer": "Loving God, teach my heart to hate evil and protect our family, preserving us from the power of wickedness, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-bondage-5",
          "order": 5,
          "title": "Freedom Into Liberty",
          "scriptureReference": "Romans 8:21",
          "scriptureText": "Because the creature itself also shall be delivered from the bondage of corruption into the glorious liberty of the children of God.",
          "prayer": "Spirit, lead us from old patterns into the freedom promised to God’s children, that our home may reflect your glorious liberty, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-bondage-6",
          "order": 6,
          "title": "Courage to Stand",
          "scriptureReference": "Jeremiah 1:8",
          "scriptureText": "Be not afraid of their faces: for I am with thee to deliver thee, saith the LORD.",
          "prayer": "Lord, banish my fear of others’ faces; remind me you are with me and deliver me to stand firm in your strength, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-bondage-7",
          "order": 7,
          "title": "Trust in Deliverance",
          "scriptureReference": "Jeremiah 39:18",
          "scriptureText": "For I will surely deliver thee, and thou shalt not fall by the sword, but thy life shall be for a prey unto thee: because thou hast put thy trust in me, saith the LORD.",
          "prayer": "Father, I trust your promise to rescue those who rely on you; keep my life safe and steady as I follow you, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "removing-blockages-operating-at-the-edge-of-miracles",
      "topicNumber": 13,
      "topicLabel": "Removing Blockages Operating at The Edge of Miracles",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-1",
          "order": 1,
          "title": "Send Help and Strength",
          "scriptureReference": "Psalms 20:2",
          "scriptureText": "Send thee help from the sanctuary, and strengthen thee out of Zion;",
          "prayer": "Lord, send help from your sanctuary and strengthen my hands to act against this stubborn obstacle, in Jesus’ name. Amen."
        },
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-2",
          "order": 2,
          "title": "Strengthened in Power",
          "scriptureReference": "Colossians 1:11",
          "scriptureText": "Strengthened with all might, according to his glorious power, unto all patience and longsuffering with joyfulness;",
          "prayer": "Strengthen me with your glorious power to endure patiently and work faithfully until restoration begins, in Jesus’ name. Amen."
        },
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-3",
          "order": 3,
          "title": "Bold Approach for Mercy",
          "scriptureReference": "Hebrews 4:16",
          "scriptureText": "Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.",
          "prayer": "I come boldly to your throne for mercy and practical help to remove this barrier as I obey, in Jesus’ name. Amen."
        },
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-4",
          "order": 4,
          "title": "Renewed Strength to Move",
          "scriptureReference": "Isaiah 40:29",
          "scriptureText": "He giveth power to the faint; and to them that have no might he increaseth strength.",
          "prayer": "You give power to the faint; renew my strength so I can take the next faithful step forward, in Jesus’ name. Amen."
        },
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-5",
          "order": 5,
          "title": "Turn and Give Strength",
          "scriptureReference": "Psalms 86:16",
          "scriptureText": "O turn unto me, and have mercy upon me; give thy strength unto thy servant, and save the son of thine handmaid.",
          "prayer": "Turn to me, Lord, have mercy and give strength to serve faithfully as I act toward recovery, in Jesus’ name. Amen."
        },
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-6",
          "order": 6,
          "title": "Faith for New Beginning",
          "scriptureReference": "Hebrews 11:11",
          "scriptureText": "Through faith also Sara herself received strength to conceive seed, and was delivered of a child when she was past age, because she judged him faithful who had promised.",
          "prayer": "Help my faith trust your promise for a new beginning beyond what seems possible, and guide my steps, in Jesus’ name. Amen."
        },
        {
          "id": "removing-blockages-operating-at-the-edge-of-miracles-7",
          "order": 7,
          "title": "Prudence and Wise Action",
          "scriptureReference": "Proverbs 13:16",
          "scriptureText": "Every prudent man dealeth with knowledge: but a fool layeth open his folly.",
          "prayer": "Grant me prudence and wise judgment to choose obedient actions that break this pattern and restore fruitfulness, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "prayer-for-protection-and-spiritual-sanitation",
      "topicNumber": 14,
      "topicLabel": "Prayer For Protection And Spiritual Sanitation",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-1",
          "order": 1,
          "title": "Pour Out Your Spirit",
          "scriptureReference": "Isaiah 32:15",
          "scriptureText": "Until the spirit be poured upon us from on high, and the wilderness be a fruitful field, and the fruitful field be counted for a forest.",
          "prayer": "Lord, pour out your Spirit on me, renewing my heart and turning my dry places into fruitful ground, in Jesus’ name. Amen."
        },
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-2",
          "order": 2,
          "title": "Anoint to Serve",
          "scriptureReference": "Isaiah 61:1",
          "scriptureText": "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;",
          "prayer": "Anoint me with your Spirit so I can proclaim good news, bind wounds, and offer freedom to others, in Jesus’ name. Amen."
        },
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-3",
          "order": 3,
          "title": "Beauty for Ashes",
          "scriptureReference": "Isaiah 61:3",
          "scriptureText": "To appoint unto them that mourn in Zion, to give unto them beauty for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness; that they might be called trees of righteousness, the planting of the LORD, that he might be glorified.",
          "prayer": "Transform my sorrow into praise, clothe me with joy and righteousness so my life reflects your glory, in Jesus’ name. Amen."
        },
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-4",
          "order": 4,
          "title": "Spirit Within",
          "scriptureReference": "John 14:17",
          "scriptureText": "Even the Spirit of truth; whom the world cannot receive, because it seeth him not, neither knoweth him: but ye know him; for he dwelleth with you, and shall be in you.",
          "prayer": "Thank you for the Spirit who dwells with me; help me live honestly with him guiding my daily choices, in Jesus’ name. Amen."
        },
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-5",
          "order": 5,
          "title": "Guide Into Truth",
          "scriptureReference": "John 16:13",
          "scriptureText": "Howbeit when he, the Spirit of truth, is come, he will guide you into all truth: for he shall not speak of himself; but whatsoever he shall hear, that shall he speak: and he will shew you things to come.",
          "prayer": "Holy Spirit, guide me into truth and speak to my heart so I follow your voice and grow in wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-6",
          "order": 6,
          "title": "Ask and Receive",
          "scriptureReference": "Luke 11:13",
          "scriptureText": "If ye then, being evil, know how to give good gifts unto your children: how much more shall your heavenly Father give the Holy Spirit to them that ask him?",
          "prayer": "Father, I ask you for the Holy Spirit; fill me when I pray so I may love and serve more faithfully, in Jesus’ name. Amen."
        },
        {
          "id": "prayer-for-protection-and-spiritual-sanitation-7",
          "order": 7,
          "title": "Walk by the Spirit",
          "scriptureReference": "Romans 8:4",
          "scriptureText": "That the righteousness of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit.",
          "prayer": "Help me walk by the Spirit, not the flesh, so your righteousness shapes my actions and character each day, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "defeating-satanic-network",
      "topicNumber": 15,
      "topicLabel": "Defeating Satanic Network",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "defeating-satanic-network-1",
          "order": 1,
          "title": "Renew our ground",
          "scriptureReference": "Psalms 104:30",
          "scriptureText": "Thou sendest forth thy spirit, they are created: and thou renewest the face of the earth.",
          "prayer": "Lord, send your Spirit and renew the face of my life, bringing fresh strength and clear direction, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-network-2",
          "order": 2,
          "title": "Thankful trust",
          "scriptureReference": "Psalms 106:1",
          "scriptureText": "Praise ye the LORD. O give thanks unto the LORD; for he is good: for his mercy endureth for ever.",
          "prayer": "Father, I give thanks for your enduring mercy and ask for courage to act faithfully toward restoration, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-network-3",
          "order": 3,
          "title": "Strength to Rule",
          "scriptureReference": "Psalms 110:2",
          "scriptureText": "The LORD shall send the rod of thy strength out of Zion: rule thou in the midst of thine enemies.",
          "prayer": "Lord, send out the rod of your strength so I can stand firm and advance despite opposition, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-network-4",
          "order": 4,
          "title": "God Remembers Us",
          "scriptureReference": "Psalms 115:12",
          "scriptureText": "The LORD hath been mindful of us: he will bless us; he will bless the house of Israel; he will bless the house of Aaron.",
          "prayer": "Heavenly Father, be mindful of us and bless our efforts to rebuild, guiding each obedient step toward restoration, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-network-5",
          "order": 5,
          "title": "Help in Pressure",
          "scriptureReference": "Psalms 118:13",
          "scriptureText": "Thou hast thrust sore at me that I might fall: but the LORD helped me.",
          "prayer": "When the obstacle pushed hard, Lord, you helped me; now empower my next actions to break through, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-network-6",
          "order": 6,
          "title": "Open the Gates",
          "scriptureReference": "Psalms 118:19",
          "scriptureText": "Open to me the gates of righteousness: I will go into them, and I will praise the LORD:",
          "prayer": "Open for me the gates of righteousness so I may step into new opportunities and restore what was lost, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-network-7",
          "order": 7,
          "title": "Help for the Faithful",
          "scriptureReference": "Psalms 12:1",
          "scriptureText": "Help, LORD; for the godly man ceaseth; for the faithful fail from among the children of men.",
          "prayer": "Help, Lord, when faithful ones grow weary; renew our strength so obedient work brings breakthrough and restoration, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "you-shall-be-the-head-and-not-the-tail",
      "topicNumber": 16,
      "topicLabel": "You Shall Be The Head And Not The Tail",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "you-shall-be-the-head-and-not-the-tail-1",
          "order": 1,
          "title": "Strength in Battle",
          "scriptureReference": "Psalms 140:7",
          "scriptureText": "O GOD the Lord, the strength of my salvation, thou hast covered my head in the day of battle.",
          "prayer": "Lord, be my strength and cover as I face this stubborn obstacle; give wisdom and courage for faithful action, in Jesus’ name. Amen."
        },
        {
          "id": "you-shall-be-the-head-and-not-the-tail-2",
          "order": 2,
          "title": "Crowned With Grace",
          "scriptureReference": "Proverbs 4:9",
          "scriptureText": "She shall give to thine head an ornament of grace: a crown of glory shall she deliver to thee.",
          "prayer": "Father, restore dignity and grant a fresh crown of grace as I step forward in obedient effort and humility, in Jesus’ name. Amen."
        },
        {
          "id": "you-shall-be-the-head-and-not-the-tail-3",
          "order": 3,
          "title": "Help from the Lord",
          "scriptureReference": "Psalms 121:2",
          "scriptureText": "My help cometh from the LORD, which made heaven and earth.",
          "prayer": "Help comes from you, Lord; guide my plans, open doors, and lead me to practical steps toward breakthrough, in Jesus’ name. Amen."
        },
        {
          "id": "you-shall-be-the-head-and-not-the-tail-4",
          "order": 4,
          "title": "Mercy for Restoration",
          "scriptureReference": "Psalms 123:3",
          "scriptureText": "Have mercy upon us, O LORD, have mercy upon us: for we are exceedingly filled with contempt.",
          "prayer": "Have mercy on us, Lord; remove contempt, renew respect, and restore what has been hindered as I obey, in Jesus’ name. Amen."
        },
        {
          "id": "you-shall-be-the-head-and-not-the-tail-5",
          "order": 5,
          "title": "Eyes Opened",
          "scriptureReference": "Psalms 146:8",
          "scriptureText": "The LORD openeth the eyes of the blind: the LORD raiseth them that are bowed down: the LORD loveth the righteous:",
          "prayer": "Lord, open my eyes and lift my bowed heart so I can see the way forward and take faithful steps, in Jesus’ name. Amen."
        },
        {
          "id": "you-shall-be-the-head-and-not-the-tail-6",
          "order": 6,
          "title": "Blessing Out of Zion",
          "scriptureReference": "Psalms 128:5",
          "scriptureText": "The LORD shall bless thee out of Zion: and thou shalt see the good of Jerusalem all the days of thy life.",
          "prayer": "Lord, send your blessing from Zion; let me witness renewed favor and steady progress all the days I work and pray, in Jesus’ name. Amen."
        },
        {
          "id": "you-shall-be-the-head-and-not-the-tail-7",
          "order": 7,
          "title": "Thankful Mercy",
          "scriptureReference": "Psalms 136:1",
          "scriptureText": "O give thanks unto the LORD; for he is good: for his mercy endureth for ever.",
          "prayer": "I give thanks for your enduring mercy; help me press on with grateful obedience as you restore what seemed lost, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "victory-in-the-human-court",
      "topicNumber": 17,
      "topicLabel": "Victory in The Human Court",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "victory-in-the-human-court-1",
          "order": 1,
          "title": "Faithful Counsel Praised",
          "scriptureReference": "Proverbs 23:24",
          "scriptureText": "The father of the righteous shall greatly rejoice: and he that begetteth a wise child shall have joy of him.",
          "prayer": "Father, we exalt you for your faithful counsels and truth; guide those in dispute toward integrity and honor, in Jesus’ name. Amen."
        },
        {
          "id": "victory-in-the-human-court-2",
          "order": 2,
          "title": "Receive Wise Counsel",
          "scriptureReference": "Psalms 7:8",
          "scriptureText": "The LORD shall judge the people: judge me, O LORD, according to my righteousness, and according to mine integrity that is in me.",
          "prayer": "Lord, give us teachable hearts to hear counsel and receive instruction so our choices in court reflect wisdom and integrity, in Jesus’ name. Amen."
        },
        {
          "id": "victory-in-the-human-court-3",
          "order": 3,
          "title": "Humble Listening",
          "scriptureReference": "Psalms 96:10",
          "scriptureText": "Say among the heathen that the LORD reigneth: the world also shall be established that it shall not be moved: he shall judge the people righteously.",
          "prayer": "Help us resist thinking our way is always right, and enable us to heed good counsel with humility and discernment, in Jesus’ name. Amen."
        },
        {
          "id": "victory-in-the-human-court-4",
          "order": 4,
          "title": "True Witnesses",
          "scriptureReference": "Psalms 98:9",
          "scriptureText": "Before the LORD; for he cometh to judge the earth: with righteousness shall he judge the world, and the people with equity.",
          "prayer": "We pray for truth-telling witnesses and for those testifying to speak honestly, protecting lives and promoting justice, in Jesus’ name. Amen."
        },
        {
          "id": "victory-in-the-human-court-5",
          "order": 5,
          "title": "Righteous Judgment",
          "scriptureReference": "Hebrews 11:4",
          "scriptureText": "By faith Abel offered unto God a more excellent sacrifice than Cain, by which he obtained witness that he was righteous, God testifying of his gifts: and by it he being dead yet speaketh.",
          "prayer": "Grant judges, advocates, and jurors wisdom and courage to judge righteously and defend the poor and needy faithfully, in Jesus’ name. Amen."
        },
        {
          "id": "victory-in-the-human-court-6",
          "order": 6,
          "title": "God Our Judge",
          "scriptureReference": "Isaiah 25:1",
          "scriptureText": "O Lord, thou art my God; I will exalt thee, I will praise thy name; for thou hast done wonderful things; thy counsels of old are faithfulness and truth.",
          "prayer": "Remind us that the LORD is judge, lawgiver, and king, and let his presence steady hearts in legal struggles, in Jesus’ name. Amen."
        },
        {
          "id": "victory-in-the-human-court-7",
          "order": 7,
          "title": "Guard Against Falsehood",
          "scriptureReference": "Isaiah 9:7",
          "scriptureText": "Of the increase of his government and peace there shall be no end, upon the throne of David, and upon his kingdom, to order it, and to establish it with judgment and with justice from henceforth even for ever. The zeal of the LORD of hosts will perform this.",
          "prayer": "Hear our plea to not be handed over to ungodly tactics; uphold truth and protect us from deceitful testimony, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks",
      "topicNumber": 18,
      "topicLabel": "Removing Hindrances to Advancement And Demolishing Stumbling Blocks",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-1",
          "order": 1,
          "title": "Steadfast Trust",
          "scriptureReference": "Psalms 21:7",
          "scriptureText": "For the king trusteth in the LORD, and through the mercy of the most High he shall not be moved.",
          "prayer": "Lord, help me trust You so I am not moved by this stubborn obstacle, and give steady faith to act, in Jesus’ name. Amen."
        },
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-2",
          "order": 2,
          "title": "Patient Strength",
          "scriptureReference": "Psalms 27:14",
          "scriptureText": "Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD.",
          "prayer": "Teach me to wait on You with courage as I take obedient steps; strengthen my heart for forward movement, in Jesus’ name. Amen."
        },
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-3",
          "order": 3,
          "title": "Guided Paths",
          "scriptureReference": "Psalms 25:10",
          "scriptureText": "All the paths of the LORD are mercy and truth unto such as keep his covenant and his testimonies.",
          "prayer": "Father, show Your merciful and true paths so my choices remove barriers and align with Your covenant, I will walk boldly, in Jesus’ name. Amen."
        },
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-4",
          "order": 4,
          "title": "Answered Cry",
          "scriptureReference": "Psalms 27:7",
          "scriptureText": "Hear, O LORD, when I cry with my voice: have mercy also upon me, and answer me.",
          "prayer": "Hear my cry, O Lord; have mercy and answer me promptly so I can dismantle what hinders and move forward, in Jesus’ name. Amen."
        },
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-5",
          "order": 5,
          "title": "Restoration Promise",
          "scriptureReference": "Psalms 23:6",
          "scriptureText": "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
          "prayer": "I receive goodness and mercy following me as I pursue restoration; renew my steps and open doors for progress, in Jesus’ name. Amen."
        },
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-6",
          "order": 6,
          "title": "Sheltering Kindness",
          "scriptureReference": "Psalms 31:21",
          "scriptureText": "Blessed be the LORD: for he hath shewed me his marvellous kindness in a strong city.",
          "prayer": "Blessed be You who show marvelous kindness; be my strong city and shelter as I rebuild and advance with integrity, in Jesus’ name. Amen."
        },
        {
          "id": "removing-hindrances-to-advancement-and-demolishing-stumbling-blocks-7",
          "order": 7,
          "title": "Mercy Encirclement",
          "scriptureReference": "Psalms 32:10",
          "scriptureText": "Many sorrows shall be to the wicked: but he that trusteth in the LORD, mercy shall compass him about.",
          "prayer": "Surround me with Your mercy so sorrows do not define me; empower my trust and practical steps toward breakthrough, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "spiritual-checkup",
      "topicNumber": 19,
      "topicLabel": "Spiritual Checkup",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "spiritual-checkup-1",
          "order": 1,
          "title": "Search My Heart",
          "scriptureReference": "Jeremiah 17:10",
          "scriptureText": "I the LORD search the heart, I try the reins, even to give every man according to his ways, and according to the fruit of his doings.",
          "prayer": "Lord, search my heart and show me hidden sin so I may repent and live rightly before you, in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-checkup-2",
          "order": 2,
          "title": "Seek Your Mercy",
          "scriptureReference": "Psalms 119:58",
          "scriptureText": "I intreated thy favour with my whole heart: be merciful unto me according to thy word.",
          "prayer": "Father, I entreat your favour with my whole heart; grant mercy when I confess failures and help me walk in your truth, in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-checkup-3",
          "order": 3,
          "title": "Hunger for Wisdom",
          "scriptureReference": "Proverbs 15:14",
          "scriptureText": "The heart of him that hath understanding seeketh knowledge: but the mouth of fools feedeth on foolishness.",
          "prayer": "Holy Spirit, give my understanding a hunger for true knowledge so my heart seeks godly wisdom, not foolishness, in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-checkup-4",
          "order": 4,
          "title": "Welcome Wisdom In",
          "scriptureReference": "Proverbs 2:10",
          "scriptureText": "When wisdom entereth into thine heart, and knowledge is pleasant unto thy soul;",
          "prayer": "Lord, let wisdom enter my heart and make knowledge pleasant to my soul so I delight in your ways, in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-checkup-5",
          "order": 5,
          "title": "Christ Dwelling Within",
          "scriptureReference": "Ephesians 3:17",
          "scriptureText": "That Christ may dwell in your hearts by faith; that ye, being rooted and grounded in love,",
          "prayer": "May Christ dwell in my heart by faith, root me in love, and strengthen my trust to grow steadily in you, in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-checkup-6",
          "order": 6,
          "title": "United in Assurance",
          "scriptureReference": "Colossians 2:2",
          "scriptureText": "That their hearts might be comforted, being knit together in love, and unto all riches of the full assurance of understanding, to the acknowledgement of the mystery of God, and of the Father, and of Christ;",
          "prayer": "Father, knit my heart to other believers in love and grant full assurance of understanding in the mystery of Christ, in Jesus’ name. Amen."
        },
        {
          "id": "spiritual-checkup-7",
          "order": 7,
          "title": "Healing Joy",
          "scriptureReference": "Proverbs 17:22",
          "scriptureText": "A merry heart doeth good like a medicine: but a broken spirit drieth the bones.",
          "prayer": "God, restore a merry heart that heals and encourages steady spiritual growth, helping me reflect Christ’s character in daily life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "to-know-god-s-will-concerning-any-issue",
      "topicNumber": 20,
      "topicLabel": "To Know God's Will Concerning Any Issue",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "to-know-god-s-will-concerning-any-issue-1",
          "order": 1,
          "title": "Teach My Will",
          "scriptureReference": "Psalms 143:10",
          "scriptureText": "Teach me to do thy will; for thou art my God: thy spirit is good; lead me into the land of uprightness.",
          "prayer": "Lord, teach me to do Your will and lead me into upright paths, help me obey, in Jesus’ name. Amen."
        },
        {
          "id": "to-know-god-s-will-concerning-any-issue-2",
          "order": 2,
          "title": "Light My Way",
          "scriptureReference": "Psalms 18:28",
          "scriptureText": "For thou wilt light my candle: the LORD my God will enlighten my darkness.",
          "prayer": "Father, enlighten my darkness and shine clarity on this choice so I can move forward in faith, in Jesus’ name. Amen."
        },
        {
          "id": "to-know-god-s-will-concerning-any-issue-3",
          "order": 3,
          "title": "Reveal Your Purpose",
          "scriptureReference": "Ephesians 1:9",
          "scriptureText": "Having made known unto us the mystery of his will, according to his good pleasure which he hath purposed in himself:",
          "prayer": "God, make known to me your will and purpose for this decision so I may follow with confidence, in Jesus’ name. Amen."
        },
        {
          "id": "to-know-god-s-will-concerning-any-issue-4",
          "order": 4,
          "title": "Prayed Into Standing",
          "scriptureReference": "Colossians 4:12",
          "scriptureText": "Epaphras, who is one of you, a servant of Christ, saluteth you, always labouring fervently for you in prayers, that ye may stand perfect and complete in all the will of God.",
          "prayer": "Lord, as Epaphras prayed, work in me through prayer so I stand complete in Your will and act, in Jesus’ name. Amen."
        },
        {
          "id": "to-know-god-s-will-concerning-any-issue-5",
          "order": 5,
          "title": "Direct My Steps",
          "scriptureReference": "Isaiah 45:13",
          "scriptureText": "I have raised him up in righteousness, and I will direct all his ways: he shall build my city, and he shall let go my captives, not for price nor reward, saith the LORD of hosts.",
          "prayer": "Sovereign Lord, direct all my ways today and help me build what honors You, giving boldness to obey, in Jesus’ name. Amen."
        },
        {
          "id": "to-know-god-s-will-concerning-any-issue-6",
          "order": 6,
          "title": "He Goes Before",
          "scriptureReference": "Isaiah 52:12",
          "scriptureText": "For ye shall not go out with haste, nor go by flight: for the LORD will go before you; and the God of Israel will be your rereward.",
          "prayer": "Lord, go before me without haste and prepare the path so I can step forward with courage and trust, in Jesus’ name. Amen."
        },
        {
          "id": "to-know-god-s-will-concerning-any-issue-7",
          "order": 7,
          "title": "Guide Forever",
          "scriptureReference": "Psalms 48:14",
          "scriptureText": "For this God is our God for ever and ever: he will be our guide even unto death.",
          "prayer": "God, be my guide forever even in difficult choices; steady my heart to follow Your voice and peace, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-for-a-new-beginning",
      "topicNumber": 21,
      "topicLabel": "Power For a New Beginning",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "power-for-a-new-beginning-1",
          "order": 1,
          "title": "Continual Praise",
          "scriptureReference": "Psalms 34:1",
          "scriptureText": "I will bless the LORD at all times: his praise shall continually be in my mouth.",
          "prayer": "Lord, I choose to keep praise on my lips even now, opening my heart for a fresh start, in Jesus’ name. Amen."
        },
        {
          "id": "power-for-a-new-beginning-2",
          "order": 2,
          "title": "Mercy for Renewal",
          "scriptureReference": "Psalms 51:1",
          "scriptureText": "Have mercy upon me, O God, according to thy lovingkindness: according unto the multitude of thy tender mercies blot out my transgressions.",
          "prayer": "Have mercy on me, Lord; cleanse my heart and make me ready to take obedient steps toward restoration, in Jesus’ name. Amen."
        },
        {
          "id": "power-for-a-new-beginning-3",
          "order": 3,
          "title": "Trust Rather Than Pride",
          "scriptureReference": "Psalms 40:4",
          "scriptureText": "Blessed is that man that maketh the LORD his trust, and respecteth not the proud, nor such as turn aside to lies.",
          "prayer": "Help me trust you, rejecting proud shortcuts, and give me courage to act faithfully toward breakthrough, in Jesus’ name. Amen."
        },
        {
          "id": "power-for-a-new-beginning-4",
          "order": 4,
          "title": "Secure Presence",
          "scriptureReference": "Psalms 46:5",
          "scriptureText": "God is in the midst of her; she shall not be moved: God shall help her, and that right early.",
          "prayer": "Thank you, God, for being in my midst; steady me so I will not be moved as I step forward, in Jesus’ name. Amen."
        },
        {
          "id": "power-for-a-new-beginning-5",
          "order": 5,
          "title": "Hopeful Expectation",
          "scriptureReference": "Psalms 42:11",
          "scriptureText": "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God.",
          "prayer": "When I feel down, remind me to hope in you; restore my praise and give strength to begin again, in Jesus’ name. Amen."
        },
        {
          "id": "power-for-a-new-beginning-6",
          "order": 6,
          "title": "Healing Strength",
          "scriptureReference": "Psalms 41:3",
          "scriptureText": "The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.",
          "prayer": "Lord, strengthen me in seasons of weakness and mend what is broken so I can rise and press on, in Jesus’ name. Amen."
        },
        {
          "id": "power-for-a-new-beginning-7",
          "order": 7,
          "title": "Blessing and Shine",
          "scriptureReference": "Psalms 67:1",
          "scriptureText": "God be merciful unto us, and bless us; and cause his face to shine upon us; Selah.",
          "prayer": "God, be merciful and bless this new season; let your face shine on my plans as I move forward, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "victory-tablet",
      "topicNumber": 22,
      "topicLabel": "Victory Tablet",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "victory-tablet-1",
          "order": 1,
          "title": "Day of Help",
          "scriptureReference": "Psalms 20:1",
          "scriptureText": "The LORD hear thee in the day of trouble; the name of the God of Jacob defend thee;",
          "prayer": "Lord, hear me in my day of trouble and defend my family under Your name; steady our hearts and home in Jesus’ name. Amen."
        },
        {
          "id": "victory-tablet-2",
          "order": 2,
          "title": "Peaceful Rest",
          "scriptureReference": "Psalms 4:8",
          "scriptureText": "I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.",
          "prayer": "I rest and sleep in peace because you alone make me dwell in safety; guard our home through the night in Jesus’ name. Amen."
        },
        {
          "id": "victory-tablet-3",
          "order": 3,
          "title": "Steadfast Trust in Prayer",
          "scriptureReference": "Psalms 56:4",
          "scriptureText": "In God I will praise his word, in God I have put my trust; I will not fear what flesh can do unto me.",
          "prayer": "I will praise your word and trust you, God; give me courage not to fear what others do in Jesus’ name. Amen."
        },
        {
          "id": "victory-tablet-4",
          "order": 4,
          "title": "Refuge Under Wings",
          "scriptureReference": "Psalms 57:1",
          "scriptureText": "Be merciful unto me, O God, be merciful unto me: for my soul trusteth in thee: yea, in the shadow of thy wings will I make my refuge, until these calamities be overpast.",
          "prayer": "Have mercy on us, O God; we take refuge in the shadow of your wings until these trials pass in Jesus’ name. Amen."
        },
        {
          "id": "victory-tablet-5",
          "order": 5,
          "title": "Covenant Guidance",
          "scriptureReference": "Psalms 25:14",
          "scriptureText": "The secret of the LORD is with them that fear him; and he will shew them his covenant.",
          "prayer": "Reveal your covenant to those who fear you; teach us your wise way so we walk with confidence and insight in Jesus’ name. Amen."
        },
        {
          "id": "victory-tablet-6",
          "order": 6,
          "title": "Chosen Path",
          "scriptureReference": "Psalms 25:12",
          "scriptureText": "What man is he that feareth the LORD? him shall he teach in the way that he shall choose.",
          "prayer": "Teach me your chosen way, Lord; help me follow your counsel with humble heart and steady steps in Jesus’ name. Amen."
        },
        {
          "id": "victory-tablet-7",
          "order": 7,
          "title": "Constant Refuge",
          "scriptureReference": "Psalms 62:8",
          "scriptureText": "Trust in him at all times; ye people, pour out your heart before him: God is a refuge for us. Selah.",
          "prayer": "I will trust you always and pour out my heart before you; be my refuge and strength every day in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "victory-over-financial-handicap",
      "topicNumber": 23,
      "topicLabel": "Victory Over Financial Handicap",
      "category": "Work & provision",
      "points": [
        {
          "id": "victory-over-financial-handicap-1",
          "order": 1,
          "title": "Steady Diligence",
          "scriptureReference": "Proverbs 10:4",
          "scriptureText": "He becometh poor that dealeth with a slack hand: but the hand of the diligent maketh rich.",
          "prayer": "Lord, help me work with steady hands and honest effort so I may avoid poverty and grow in provision, in Jesus’ name. Amen."
        },
        {
          "id": "victory-over-financial-handicap-2",
          "order": 2,
          "title": "Leadership Through Diligence",
          "scriptureReference": "Proverbs 12:24",
          "scriptureText": "The hand of the diligent shall bear rule: but the slothful shall be under tribute.",
          "prayer": "Father, give me diligence to lead in my work and earn respect through faithful effort and wise decisions, in Jesus’ name. Amen."
        },
        {
          "id": "victory-over-financial-handicap-3",
          "order": 3,
          "title": "Practical Provision",
          "scriptureReference": "Proverbs 31:16",
          "scriptureText": "She considereth a field, and buyeth it: with the fruit of her hands she planteth a vineyard.",
          "prayer": "God, grant me wisdom to consider wise investments and plant good work that bears fruit for my household, in Jesus’ name. Amen."
        },
        {
          "id": "victory-over-financial-handicap-4",
          "order": 4,
          "title": "Eat Your Labor",
          "scriptureReference": "Psalms 128:2",
          "scriptureText": "For thou shalt eat the labour of thine hands: happy shalt thou be, and it shall be well with thee.",
          "prayer": "Lord, let me rightly enjoy the fruit of my hands, find satisfaction in honest gain, and live well before you, in Jesus’ name. Amen."
        },
        {
          "id": "victory-over-financial-handicap-5",
          "order": 5,
          "title": "Send Laborers",
          "scriptureReference": "Matthew 9:38",
          "scriptureText": "Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.",
          "prayer": "Heavenly Father, please send laborers and opportunities into fields of need, and guide my work to fruitful service, in Jesus’ name. Amen."
        },
        {
          "id": "victory-over-financial-handicap-6",
          "order": 6,
          "title": "Blessed Generosity",
          "scriptureReference": "Proverbs 12:14",
          "scriptureText": "A man shall be satisfied with good by the fruit of his mouth: and the recompence of a man’s hands shall be rendered unto him.",
          "prayer": "Lord, shape my words and hands so my work yields good, that I may bless others and receive just reward, in Jesus’ name. Amen."
        },
        {
          "id": "victory-over-financial-handicap-7",
          "order": 7,
          "title": "Wise Stewardship",
          "scriptureReference": "Proverbs 5:10",
          "scriptureText": "Lest strangers be filled with thy wealth; and thy labours be in the house of a stranger;",
          "prayer": "Father, help me steward my earnings wisely so outsiders do not take what I worked for, and strengthen my responsible planning, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-rapid-manifestations-of-miracles",
      "topicNumber": 24,
      "topicLabel": "For Rapid Manifestations of Miracles",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "for-rapid-manifestations-of-miracles-1",
          "order": 1,
          "title": "Seeking Comfort",
          "scriptureReference": "Psalms 77:2",
          "scriptureText": "In the day of my trouble I sought the Lord: my sore ran in the night, and ceased not: my soul refused to be comforted.",
          "prayer": "Lord, I sought you in my night of trouble; bring calm and clear our next faithful step, in Jesus’ name. Amen."
        },
        {
          "id": "for-rapid-manifestations-of-miracles-2",
          "order": 2,
          "title": "Answered Help",
          "scriptureReference": "Psalms 94:17",
          "scriptureText": "Unless the LORD had been my help, my soul had almost dwelt in silence.",
          "prayer": "Father, be my help so discouragement gives way to obedient action and renewed hope today, in Jesus’ name. Amen."
        },
        {
          "id": "for-rapid-manifestations-of-miracles-3",
          "order": 3,
          "title": "Visible Goodness",
          "scriptureReference": "Psalms 86:17",
          "scriptureText": "Shew me a token for good; that they which hate me may see it, and be ashamed: because thou, LORD, hast holpen me, and comforted me.",
          "prayer": "Show a clear token of your good work so skeptics see and I step forward in faith, in Jesus’ name. Amen."
        },
        {
          "id": "for-rapid-manifestations-of-miracles-4",
          "order": 4,
          "title": "Restored Increase",
          "scriptureReference": "Psalms 85:12",
          "scriptureText": "Yea, the LORD shall give that which is good; and our land shall yield her increase.",
          "prayer": "Lord, bring the good you promise and restore increase to what has failed, enabling steady progress, in Jesus’ name. Amen."
        },
        {
          "id": "for-rapid-manifestations-of-miracles-5",
          "order": 5,
          "title": "Filled Provision",
          "scriptureReference": "Psalms 81:10",
          "scriptureText": "I am the LORD thy God, which brought thee out of the land of Egypt: open thy mouth wide, and I will fill it.",
          "prayer": "Open my mouth wide to receive your filling, then give me courage to act with humble obedience, in Jesus’ name. Amen."
        },
        {
          "id": "for-rapid-manifestations-of-miracles-6",
          "order": 6,
          "title": "Strengthening Work",
          "scriptureReference": "Psalms 68:28",
          "scriptureText": "Thy God hath commanded thy strength: strengthen, O God, that which thou hast wrought for us.",
          "prayer": "Strengthen what you have begun in me, Lord, so I can finish tasks with diligence and faith, in Jesus’ name. Amen."
        },
        {
          "id": "for-rapid-manifestations-of-miracles-7",
          "order": 7,
          "title": "Progressing Strength",
          "scriptureReference": "Psalms 84:7",
          "scriptureText": "They go from strength to strength, every one of them in Zion appeareth before God.",
          "prayer": "Let me move from strength to strength, receiving each new step with trust and steady obedience, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "defeating-anti-conception-forces",
      "topicNumber": 25,
      "topicLabel": "Defeating Anti-conception Forces",
      "category": "Healing & wholeness",
      "points": [
        {
          "id": "defeating-anti-conception-forces-1",
          "order": 1,
          "title": "Lament and healing",
          "scriptureReference": "Psalms 6:2",
          "scriptureText": "Have mercy upon me, O LORD; for I am weak: O LORD, heal me; for my bones are vexed.",
          "prayer": "Lord, I am weak and ask your mercy and healing for body and spirit, giving strength to trust your care, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-anti-conception-forces-2",
          "order": 2,
          "title": "Restore health",
          "scriptureReference": "Jeremiah 30:17",
          "scriptureText": "For I will restore health unto thee, and I will heal thee of thy wounds, saith the LORD; because they called thee an Outcast, saying, This is Zion, whom no man seeketh after.",
          "prayer": "Gracious God, please restore health and tend the wounds of body and heart with wise caregivers and steady hope, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-anti-conception-forces-3",
          "order": 3,
          "title": "Comfort and mercy",
          "scriptureReference": "Isaiah 49:13",
          "scriptureText": "Sing, O heavens; and be joyful, O earth; and break forth into singing, O mountains: for the LORD hath comforted his people, and will have mercy upon his afflicted.",
          "prayer": "Heaven and earth, sing of God’s comfort as he shows mercy to those bowed by longing, bringing calm and courage, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-anti-conception-forces-4",
          "order": 4,
          "title": "Scripture gives hope",
          "scriptureReference": "Romans 15:4",
          "scriptureText": "For whatsoever things were written aforetime were written for our learning, that we through patience and comfort of the scriptures might have hope.",
          "prayer": "Lord, help us learn patience and receive scripture’s comfort so hope grows steady amid waiting and fear, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-anti-conception-forces-5",
          "order": 5,
          "title": "Fatherly compassion",
          "scriptureReference": "Psalms 103:13",
          "scriptureText": "Like as a father pitieth his children, so the LORD pitieth them that fear him.",
          "prayer": "Father, teach our hearts to trust your pity and tender care as a parent cares for children, easing anxiety and fear, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-anti-conception-forces-6",
          "order": 6,
          "title": "Song of hope",
          "scriptureReference": "Isaiah 54:1",
          "scriptureText": "Sing, O barren, thou that didst not bear; break forth into singing, and cry aloud, thou that didst not travail with child: for more are the children of the desolate than the children of the married wife, saith the LORD.",
          "prayer": "Sing, God, revive joy in those who have felt barren, and fill them with hopeful expectation and peace in the waiting, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-anti-conception-forces-7",
          "order": 7,
          "title": "Joyful mothering",
          "scriptureReference": "Psalms 113:9",
          "scriptureText": "He maketh the barren woman to keep house, and to be a joyful mother of children. Praise ye the LORD.",
          "prayer": "Merciful Lord, we ask you to bless with health and the possibility of joyful parenting, guiding each step with wisdom and peace, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "praying-for-the-hedge-of-thorns",
      "topicNumber": 26,
      "topicLabel": "Praying For The Hedge of Thorns",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "praying-for-the-hedge-of-thorns-1",
          "order": 1,
          "title": "Divine Refuge",
          "scriptureReference": "John 14:27",
          "scriptureText": "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
          "prayer": "Lord, be the refuge and habitation of our home, sheltering us from harm and giving rest to our minds, in Jesus’ name. Amen."
        },
        {
          "id": "praying-for-the-hedge-of-thorns-2",
          "order": 2,
          "title": "Peace for Hearts",
          "scriptureReference": "Jeremiah 23:17",
          "scriptureText": "They say still unto them that despise me, The LORD hath said, Ye shall have peace; and they say unto every one that walketh after the imagination of his own heart, No evil shall come upon you.",
          "prayer": "Father, grant us your calm peace that quiets fear and steadies our hearts against anxiety, in Jesus’ name. Amen."
        },
        {
          "id": "praying-for-the-hedge-of-thorns-3",
          "order": 3,
          "title": "Wise Boundaries in Hope",
          "scriptureReference": "Psalms 28:3",
          "scriptureText": "Draw me not away with the wicked, and with the workers of iniquity, which speak peace to their neighbours, but mischief is in their hearts.",
          "prayer": "Help us to keep our souls by walking away from thorns and snares, and to set wise boundaries in relationships, in Jesus’ name. Amen."
        },
        {
          "id": "praying-for-the-hedge-of-thorns-4",
          "order": 4,
          "title": "Keeper of Souls",
          "scriptureReference": "Jeremiah 4:19",
          "scriptureText": "My bowels, my bowels! I am pained at my very heart; my heart maketh a noise in me; I cannot hold my peace, because thou hast heard, O my soul, the sound of the trumpet, the alarm of war.",
          "prayer": "Sovereign God, you who keepest the soul, guard our minds and guide our choices so we walk safely before you, in Jesus’ name. Amen."
        },
        {
          "id": "praying-for-the-hedge-of-thorns-5",
          "order": 5,
          "title": "Shelter in Storms",
          "scriptureReference": "Jeremiah 9:8",
          "scriptureText": "Their tongue is as an arrow shot out; it speaketh deceit: one speaketh peaceably to his neighbour with his mouth, but in heart he layeth his wait.",
          "prayer": "Lord, be our strength and refuge in times of distress, a shadow and shelter when storms assail our home, in Jesus’ name. Amen."
        },
        {
          "id": "praying-for-the-hedge-of-thorns-6",
          "order": 6,
          "title": "Protect Our Home",
          "scriptureReference": "Psalms 91:9",
          "scriptureText": "Because thou hast made the LORD, which is my refuge, even the most High, thy habitation;",
          "prayer": "Father, deliver our household from strife and folly so our home bears fruit, and make us wise stewards of peace, in Jesus’ name. Amen."
        },
        {
          "id": "praying-for-the-hedge-of-thorns-7",
          "order": 7,
          "title": "Watchful Walls",
          "scriptureReference": "Colossians 3:22",
          "scriptureText": "Servants, obey in all things your masters according to the flesh; not with eyeservice, as menpleasers; but in singleness of heart, fearing God:",
          "prayer": "God, set watchmen over our minds and doorstep, grant vigilance both day and night to guard our family, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-multiple-breakthroughs",
      "topicNumber": 27,
      "topicLabel": "For Multiple Breakthroughs",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "for-multiple-breakthroughs-1",
          "order": 1,
          "title": "Strengthen my spirit",
          "scriptureReference": "Ephesians 3:16",
          "scriptureText": "That he would grant you, according to the riches of his glory, to be strengthened with might by his Spirit in the inner man;",
          "prayer": "Father, by your promise, strengthen my inner man through your Spirit so I may persevere faithfully and act with hope, in Jesus’ name. Amen."
        },
        {
          "id": "for-multiple-breakthroughs-2",
          "order": 2,
          "title": "Open new doors",
          "scriptureReference": "Colossians 4:3",
          "scriptureText": "Withal praying also for us, that God would open unto us a door of utterance, to speak the mystery of Christ, for which I am also in bonds:",
          "prayer": "Lord, open to us a wise door of opportunity to share, work, and step forward when you lead, in Jesus’ name. Amen."
        },
        {
          "id": "for-multiple-breakthroughs-3",
          "order": 3,
          "title": "Unfailing kindness",
          "scriptureReference": "Isaiah 54:10",
          "scriptureText": "For the mountains shall depart, and the hills be removed; but my kindness shall not depart from thee, neither shall the covenant of my peace be removed, saith the LORD that hath mercy on thee.",
          "prayer": "God, let your covenant kindness restore what is broken and bring a patient new beginning as we obey, in Jesus’ name. Amen."
        },
        {
          "id": "for-multiple-breakthroughs-4",
          "order": 4,
          "title": "Steady my courage",
          "scriptureReference": "Isaiah 41:13",
          "scriptureText": "For I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.",
          "prayer": "Father, hold my right hand and banish fear so I may step forward with courage and faithful obedience, in Jesus’ name. Amen."
        },
        {
          "id": "for-multiple-breakthroughs-5",
          "order": 5,
          "title": "Be my helper",
          "scriptureReference": "Psalms 30:10",
          "scriptureText": "Hear, O LORD, and have mercy upon me: LORD, be thou my helper.",
          "prayer": "LORD, be my helper in practical needs and guide my work, providing what is needed as I keep faith, in Jesus’ name. Amen."
        },
        {
          "id": "for-multiple-breakthroughs-6",
          "order": 6,
          "title": "Hear our cry",
          "scriptureReference": "Psalms 34:15",
          "scriptureText": "The eyes of the LORD are upon the righteous, and his ears are open unto their cry.",
          "prayer": "Lord, keep your eyes upon the righteous and incline your ears to our cry for timely help and wise provision, in Jesus’ name. Amen."
        },
        {
          "id": "for-multiple-breakthroughs-7",
          "order": 7,
          "title": "Give thanks always",
          "scriptureReference": "Psalms 107:1",
          "scriptureText": "O give thanks unto the LORD, for he is good: for his mercy endureth for ever.",
          "prayer": "O give thanks to the LORD; help us praise his goodness and trust his enduring mercy as we see gradual progress, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "dissolving-unprofitable-growth",
      "topicNumber": 28,
      "topicLabel": "Dissolving Unprofitable Growth",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "dissolving-unprofitable-growth-1",
          "order": 1,
          "title": "Guarding Word Within",
          "scriptureReference": "Psalms 119:11",
          "scriptureText": "Thy word have I hid in mine heart, that I might not sin against thee.",
          "prayer": "Help me hide your word in my heart so my choices honor you and guide my steps each day, in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-unprofitable-growth-2",
          "order": 2,
          "title": "Wisdom First",
          "scriptureReference": "Proverbs 4:7",
          "scriptureText": "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.",
          "prayer": "Teach me to seek wisdom above my own plans so I learn discernment and grow in Christlike judgment, in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-unprofitable-growth-3",
          "order": 3,
          "title": "Keep His Words",
          "scriptureReference": "Proverbs 4:4",
          "scriptureText": "He taught me also, and said unto me, Let thine heart retain my words: keep my commandments, and live.",
          "prayer": "Give me a disciplined heart to retain your words, keep your commandments, and live with steady obedience today, in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-unprofitable-growth-4",
          "order": 4,
          "title": "Shield of Wisdom",
          "scriptureReference": "Proverbs 2:7",
          "scriptureText": "He layeth up sound wisdom for the righteous: he is a buckler to them that walk uprightly.",
          "prayer": "Grant me sound wisdom and be my shield as I walk uprightly, strengthening my resolve to follow you daily, in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-unprofitable-growth-5",
          "order": 5,
          "title": "Mercy and Truth in Prayer",
          "scriptureReference": "Proverbs 3:3",
          "scriptureText": "Let not mercy and truth forsake thee: bind them about thy neck; write them upon the table of thine heart:",
          "prayer": "Help me bind mercy and truth around my life and write them on my heart so others see Christ, in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-unprofitable-growth-6",
          "order": 6,
          "title": "Eyes of Understanding",
          "scriptureReference": "Proverbs 17:24",
          "scriptureText": "Wisdom is before him that hath understanding; but the eyes of a fool are in the ends of the earth.",
          "prayer": "Open my eyes to understanding so I stay focused on what matters and not wander after empty things, in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-unprofitable-growth-7",
          "order": 7,
          "title": "Light for Doubt",
          "scriptureReference": "Psalms 119:130",
          "scriptureText": "The entrance of thy words giveth light; it giveth understanding unto the simple.",
          "prayer": "Let the entrance of your words give light and bring fresh understanding to my simple doubts and steady my faith, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "come-alive",
      "topicNumber": 29,
      "topicLabel": "Come Alive",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "come-alive-1",
          "order": 1,
          "title": "Immediate Action",
          "scriptureReference": "Proverbs 6:3",
          "scriptureText": "Do this now, my son, and deliver thyself, when thou art come into the hand of thy friend; go, humble thyself, and make sure thy friend.",
          "prayer": "Help me act quickly and humbly to restore what is slipping away, obeying Your guidance for deliverance, in Jesus’ name. Amen."
        },
        {
          "id": "come-alive-2",
          "order": 2,
          "title": "Eyes for Help",
          "scriptureReference": "Psalms 121:1",
          "scriptureText": "I will lift up mine eyes unto the hills, from whence cometh my help.",
          "prayer": "I lift my eyes to you for help and steady strength to move forward through this obstacle, in Jesus’ name. Amen."
        },
        {
          "id": "come-alive-3",
          "order": 3,
          "title": "Time of Mercy",
          "scriptureReference": "Psalms 102:13",
          "scriptureText": "Thou shalt arise, and have mercy upon Zion: for the time to favour her, yea, the set time, is come.",
          "prayer": "Lord, arise with mercy now over my situation; let your appointed favor bring renewed progress and hope, in Jesus’ name. Amen."
        },
        {
          "id": "come-alive-4",
          "order": 4,
          "title": "New Branch",
          "scriptureReference": "Isaiah 4:2",
          "scriptureText": "In that day shall the branch of the LORD be beautiful and glorious, and the fruit of the earth shall be excellent and comely for them that are escaped of Israel.",
          "prayer": "Breathe new life into what seems barren so your goodness produces beauty and fruit in my efforts, in Jesus’ name. Amen."
        },
        {
          "id": "come-alive-5",
          "order": 5,
          "title": "Break the Stronghold",
          "scriptureReference": "Jeremiah 51:53",
          "scriptureText": "Though Babylon should mount up to heaven, and though she should fortify the height of her strength, yet from me shall spoilers come unto her, saith the LORD.",
          "prayer": "Break the strong defenses that block progress, sending unexpected help to overturn what felt insurmountable, in Jesus’ name. Amen."
        },
        {
          "id": "come-alive-6",
          "order": 6,
          "title": "Prepared and Served",
          "scriptureReference": "Luke 12:37",
          "scriptureText": "Blessed are those servants, whom the lord when he cometh shall find watching: verily I say unto you, that he shall gird himself, and make them to sit down to meat, and will come forth and serve them.",
          "prayer": "Keep me faithful and ready to work, so when opportunity comes I will serve and receive your provision, in Jesus’ name. Amen."
        },
        {
          "id": "come-alive-7",
          "order": 7,
          "title": "Wake and Provide",
          "scriptureReference": "Proverbs 20:13",
          "scriptureText": "Love not sleep, lest thou come to poverty; open thine eyes, and thou shalt be satisfied with bread.",
          "prayer": "Give me disciplined wakefulness and steady effort to seize new chances and be satisfied with honest gain, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "ease-of-passage",
      "topicNumber": 30,
      "topicLabel": "Ease of Passage",
      "category": "Healing & wholeness",
      "points": [
        {
          "id": "ease-of-passage-1",
          "order": 1,
          "title": "Quiet Strength",
          "scriptureReference": "Isaiah 30:15",
          "scriptureText": "For thus saith the Lord GOD, the Holy One of Israel; In returning and rest shall ye be saved; in quietness and in confidence shall be your strength: and ye would not.",
          "prayer": "Lord, help me rest and find steady strength in quiet confidence as I face illness and recovery, in Jesus’ name. Amen."
        },
        {
          "id": "ease-of-passage-2",
          "order": 2,
          "title": "Healing Light",
          "scriptureReference": "Isaiah 30:26",
          "scriptureText": "Moreover the light of the moon shall be as the light of the sun, and the light of the sun shall be sevenfold, as the light of seven days, in the day that the LORD bindeth up the breach of his people, and healeth the stroke of their wound.",
          "prayer": "Father, shine your healing light into my body and make the places of weakness whole and renewed, in Jesus’ name. Amen."
        },
        {
          "id": "ease-of-passage-3",
          "order": 3,
          "title": "Hear My Cry",
          "scriptureReference": "Psalms 39:12",
          "scriptureText": "Hear my prayer, O LORD, and give ear unto my cry; hold not thy peace at my tears: for I am a stranger with thee, and a sojourner, as all my fathers were.",
          "prayer": "Hear my prayer, Lord, and listen to my tears; be near to me as I recover and rest, in Jesus’ name. Amen."
        },
        {
          "id": "ease-of-passage-4",
          "order": 4,
          "title": "Mercy and Healing",
          "scriptureReference": "Psalms 41:4",
          "scriptureText": "I said, LORD, be merciful unto me: heal my soul; for I have sinned against thee.",
          "prayer": "Lord, be merciful to me, heal my hurting heart and body, and guide caregivers with wisdom and kindness, in Jesus’ name. Amen."
        },
        {
          "id": "ease-of-passage-5",
          "order": 5,
          "title": "Grace and Peace",
          "scriptureReference": "Ephesians 1:2",
          "scriptureText": "Grace be to you, and peace, from God our Father, and from the Lord Jesus Christ.",
          "prayer": "Grant me your grace and peace today, calming anxious thoughts and filling me with steady hope for recovery, in Jesus’ name. Amen."
        },
        {
          "id": "ease-of-passage-6",
          "order": 6,
          "title": "Closer Hope",
          "scriptureReference": "Hebrews 7:19",
          "scriptureText": "For the law made nothing perfect, but the bringing in of a better hope did; by the which we draw nigh unto God.",
          "prayer": "Thank you, Lord, for the better hope that draws me near to you, strengthening trust during treatment and healing, in Jesus’ name. Amen."
        },
        {
          "id": "ease-of-passage-7",
          "order": 7,
          "title": "Courage to Proclaim",
          "scriptureReference": "Isaiah 40:9",
          "scriptureText": "O Zion, that bringest good tidings, get thee up into the high mountain; O Jerusalem, that bringest good tidings, lift up thy voice with strength; lift it up, be not afraid; say unto the cities of Judah, Behold your God!",
          "prayer": "Help me lift my voice with strength, declaring your presence with courage and calm as I walk recovery, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "revoking-evil-decrees",
      "topicNumber": 31,
      "topicLabel": "Revoking Evil Decrees",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "revoking-evil-decrees-1",
          "order": 1,
          "title": "Word That Heals",
          "scriptureReference": "Psalms 107:20",
          "scriptureText": "He sent his word, and healed them, and delivered them from their destructions.",
          "prayer": "Lord, send Your true word to expose lies, heal wounds, and deliver our home from harm and fear, in Jesus’ name. Amen."
        },
        {
          "id": "revoking-evil-decrees-2",
          "order": 2,
          "title": "God Is Our Shield",
          "scriptureReference": "Proverbs 30:5",
          "scriptureText": "Every word of God is pure: he is a shield unto them that put their trust in him.",
          "prayer": "Father, let every pure promise of Yours shield us from condemning words and guard our hearts with truth, in Jesus’ name. Amen."
        },
        {
          "id": "revoking-evil-decrees-3",
          "order": 3,
          "title": "True Everlasting Word",
          "scriptureReference": "Psalms 119:160",
          "scriptureText": "Thy word is true from the beginning: and every one of thy righteous judgments endureth for ever.",
          "prayer": "Sovereign God, remind us that Your word is true from the beginning, breaking deceit and restoring peace in our thoughts, in Jesus’ name. Amen."
        },
        {
          "id": "revoking-evil-decrees-4",
          "order": 4,
          "title": "Grace, Mercy, Peace",
          "scriptureReference": "Titus 1:4",
          "scriptureText": "To Titus, mine own son after the common faith: Grace, mercy, and peace, from God the Father and the Lord Jesus Christ our Saviour.",
          "prayer": "Heavenly Father, pour out Your grace, mercy, and peace on our home to calm fear and guide wise choices, in Jesus’ name. Amen."
        },
        {
          "id": "revoking-evil-decrees-5",
          "order": 5,
          "title": "Trust and Stay",
          "scriptureReference": "Isaiah 50:10",
          "scriptureText": "Who is among you that feareth the LORD, that obeyeth the voice of his servant, that walketh in darkness, and hath no light? let him trust in the name of the LORD, and stay upon his God.",
          "prayer": "Lord, when darkness or doubt comes, help us trust Your name and stand firm, relying on You for light, in Jesus’ name. Amen."
        },
        {
          "id": "revoking-evil-decrees-6",
          "order": 6,
          "title": "Fear Not, Be Delivered",
          "scriptureReference": "Jeremiah 42:11",
          "scriptureText": "Be not afraid of the king of Babylon, of whom ye are afraid; be not afraid of him, saith the LORD: for I am with you to save you, and to deliver you from his hand.",
          "prayer": "God, remove our fear of oppression, reassure us You are with us to save and deliver from anxious threats, in Jesus’ name. Amen."
        },
        {
          "id": "revoking-evil-decrees-7",
          "order": 7,
          "title": "Preserve and Protect",
          "scriptureReference": "Psalms 41:2",
          "scriptureText": "The LORD will preserve him, and keep him alive; and he shall be blessed upon the earth: and thou wilt not deliver him unto the will of his enemies.",
          "prayer": "Father, preserve and keep us alive; do not hand us over to toxic accusations, but protect our family and home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-stubborn-situations",
      "topicNumber": 32,
      "topicLabel": "For Stubborn Situations",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "for-stubborn-situations-1",
          "order": 1,
          "title": "Set the Lord First",
          "scriptureReference": "Isaiah 8:13",
          "scriptureText": "Sanctify the LORD of hosts himself; and let him be your fear, and let him be your dread.",
          "prayer": "Lord, help me to honor and revere you first so fear of you guides my choices and peace holds me, in Jesus’ name. Amen."
        },
        {
          "id": "for-stubborn-situations-2",
          "order": 2,
          "title": "Presence in Trouble",
          "scriptureReference": "Jeremiah 14:9",
          "scriptureText": "Why shouldest thou be as a man astonied, as a mighty man that cannot save? yet thou, O LORD, art in the midst of us, and we are called by thy name; leave us not.",
          "prayer": "Father, you are with us and called by your name; do not leave our home or hearts, sustain us, in Jesus’ name. Amen."
        },
        {
          "id": "for-stubborn-situations-3",
          "order": 3,
          "title": "Vindication Promise",
          "scriptureReference": "Jeremiah 15:11",
          "scriptureText": "The LORD said, Verily it shall be well with thy remnant; verily I will cause the enemy to entreat thee well in the time of evil and in the time of affliction.",
          "prayer": "Lord, let it be well with our household; turn hostile pressure into respectful pause and protect us, in Jesus’ name. Amen."
        },
        {
          "id": "for-stubborn-situations-4",
          "order": 4,
          "title": "Prayer for Healing",
          "scriptureReference": "Jeremiah 17:14",
          "scriptureText": "Heal me, O LORD, and I shall be healed; save me, and I shall be saved: for thou art my praise.",
          "prayer": "Heal and save our family, Lord; restore our peace and praise you as our help and refuge, in Jesus’ name. Amen."
        },
        {
          "id": "for-stubborn-situations-5",
          "order": 5,
          "title": "Righteous Shelter",
          "scriptureReference": "Jeremiah 23:6",
          "scriptureText": "In his days Judah shall be saved, and Israel shall dwell safely: and this is his name whereby he shall be called, THE LORD OUR RIGHTEOUSNESS.",
          "prayer": "Father, be our righteousness so our household lives safely under your name and finds quiet in you, in Jesus’ name. Amen."
        },
        {
          "id": "for-stubborn-situations-6",
          "order": 6,
          "title": "God With Us",
          "scriptureReference": "Jeremiah 30:11",
          "scriptureText": "For I am with thee, saith the LORD, to save thee: though I make a full end of all nations whither I have scattered thee, yet will I not make a full end of thee: but I will correct thee in measure, and will not leave thee altogether unpunished.",
          "prayer": "Thank you, Lord, that you are with us to save; correct us rightly but do not abandon our home, in Jesus’ name. Amen."
        },
        {
          "id": "for-stubborn-situations-7",
          "order": 7,
          "title": "Safe Dwelling",
          "scriptureReference": "Jeremiah 33:16",
          "scriptureText": "In those days shall Judah be saved, and Jerusalem shall dwell safely: and this is the name wherewith she shall be called, The LORD our righteousness.",
          "prayer": "Lord, let our home dwell safely as you provide justice and rightness; be named our security and hope, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "unseating-the-strongman",
      "topicNumber": 33,
      "topicLabel": "Unseating The Strongman",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "unseating-the-strongman-1",
          "order": 1,
          "title": "Sheltering Tower",
          "scriptureReference": "Psalms 61:3",
          "scriptureText": "For thou hast been a shelter for me, and a strong tower from the enemy.",
          "prayer": "Lord, be my shelter and strong tower protecting my home and family, steady our hearts with courage in Jesus’ name. Amen."
        },
        {
          "id": "unseating-the-strongman-2",
          "order": 2,
          "title": "Rock and Fortress in Prayer",
          "scriptureReference": "Psalms 71:3",
          "scriptureText": "Be thou my strong habitation, whereunto I may continually resort: thou hast given commandment to save me; for thou art my rock and my fortress.",
          "prayer": "Father, be my strong habitation and rock; I continually resort to you for safety and wisdom for our household in Jesus’ name. Amen."
        },
        {
          "id": "unseating-the-strongman-3",
          "order": 3,
          "title": "Attend My Cry",
          "scriptureReference": "Psalms 142:6",
          "scriptureText": "Attend unto my cry; for I am brought very low: deliver me from my persecutors; for they are stronger than I.",
          "prayer": "Hear my cry, Lord; deliver me from persistent trouble and those stronger than I, grant boldness to stand in faith in Jesus’ name. Amen."
        },
        {
          "id": "unseating-the-strongman-4",
          "order": 4,
          "title": "Abiding Presence",
          "scriptureReference": "John 14:23",
          "scriptureText": "Jesus answered and said unto him, If a man love me, he will keep my words: and my Father will love him, and we will come unto him, and make our abode with him.",
          "prayer": "If I love you and keep your words, come and make your abode with us, fill our home with peace in Jesus’ name. Amen."
        },
        {
          "id": "unseating-the-strongman-5",
          "order": 5,
          "title": "Abide in Love",
          "scriptureReference": "John 15:10",
          "scriptureText": "If ye keep my commandments, ye shall abide in my love; even as I have kept my Father’s commandments, and abide in his love.",
          "prayer": "Teach us to keep your commandments so we abide in your love, walking humbly and courageously in our daily life in Jesus’ name. Amen."
        },
        {
          "id": "unseating-the-strongman-6",
          "order": 6,
          "title": "Sovereign Authority",
          "scriptureReference": "John 19:11",
          "scriptureText": "Jesus answered, Thou couldest have no power at all against me, except it were given thee from above: therefore he that delivered me unto thee hath the greater sin.",
          "prayer": "Lord, remind us that no power has authority apart from you, help us trust your control and act with wise courage in Jesus’ name. Amen."
        },
        {
          "id": "unseating-the-strongman-7",
          "order": 7,
          "title": "Compassionate Lord",
          "scriptureReference": "John 11:33",
          "scriptureText": "When Jesus therefore saw her weeping, and the Jews also weeping which came with her, he groaned in the spirit, and was troubled,",
          "prayer": "When sorrow and unrest trouble us, Jesus, be moved in compassion, comfort our spirits and give strength to respond in faith in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "new-opening",
      "topicNumber": 34,
      "topicLabel": "New Opening",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "new-opening-1",
          "order": 1,
          "title": "Pouring Life",
          "scriptureReference": "Isaiah 44:3",
          "scriptureText": "For I will pour water upon him that is thirsty, and floods upon the dry ground: I will pour my spirit upon thy seed, and my blessing upon thine offspring:",
          "prayer": "Lord, pour your life and blessing into my dry places so I can act in faith toward new growth, in Jesus’ name. Amen."
        },
        {
          "id": "new-opening-2",
          "order": 2,
          "title": "Restore the Wasteland",
          "scriptureReference": "Isaiah 51:3",
          "scriptureText": "For the LORD shall comfort Zion: he will comfort all her waste places; and he will make her wilderness like Eden, and her desert like the garden of the LORD; joy and gladness shall be found therein, thanksgiving, and the voice of melody.",
          "prayer": "Father, comfort my wasted efforts and help me rebuild with wisdom and thankful heart as I do the work, in Jesus’ name. Amen."
        },
        {
          "id": "new-opening-3",
          "order": 3,
          "title": "Turn and Receive Mercy",
          "scriptureReference": "Isaiah 55:7",
          "scriptureText": "Let the wicked forsake his way, and the unrighteous man his thoughts: and let him return unto the LORD, and he will have mercy upon him; and to our God, for he will abundantly pardon.",
          "prayer": "Help me turn from wrong paths, choose your mercy, and begin practical steps toward change and restoration today, in Jesus’ name. Amen."
        },
        {
          "id": "new-opening-4",
          "order": 4,
          "title": "Open the Ground",
          "scriptureReference": "Isaiah 45:8",
          "scriptureText": "Drop down, ye heavens, from above, and let the skies pour down righteousness: let the earth open, and let them bring forth salvation, and let righteousness spring up together; I the LORD have created it.",
          "prayer": "Open the ground of my life and let righteousness and fresh opportunities come forth as I step out in obedience, in Jesus’ name. Amen."
        },
        {
          "id": "new-opening-5",
          "order": 5,
          "title": "Clothed in Righteousness",
          "scriptureReference": "Isaiah 61:10",
          "scriptureText": "I will greatly rejoice in the LORD, my soul shall be joyful in my God; for he hath clothed me with the garments of salvation, he hath covered me with the robe of righteousness, as a bridegroom decketh himself with ornaments, and as a bride adorneth herself with her jewels.",
          "prayer": "Clothe me with your righteousness and joyful confidence so I can serve boldly and pursue restoration with grateful hope, in Jesus’ name. Amen."
        },
        {
          "id": "new-opening-6",
          "order": 6,
          "title": "Patient Perseverance",
          "scriptureReference": "James 5:7",
          "scriptureText": "Be patient therefore, brethren, unto the coming of the Lord. Behold, the husbandman waiteth for the precious fruit of the earth, and hath long patience for it, until he receive the early and latter rain.",
          "prayer": "Give me patient endurance like the farmer, doing steady work and waiting for fruit while I keep trusting and obeying, in Jesus’ name. Amen."
        },
        {
          "id": "new-opening-7",
          "order": 7,
          "title": "Promise of Return",
          "scriptureReference": "Jeremiah 27:22",
          "scriptureText": "They shall be carried to Babylon, and there shall they be until the day that I visit them, saith the LORD; then will I bring them up, and restore them to this place.",
          "prayer": "Thank you that when you visit you restore what was carried away; help me prepare and act toward that return, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "against-demon-inspired-sickness",
      "topicNumber": 35,
      "topicLabel": "Against Demon-inspired Sickness",
      "category": "Healing & wholeness",
      "points": [
        {
          "id": "against-demon-inspired-sickness-1",
          "order": 1,
          "title": "Purpose in Sickness",
          "scriptureReference": "John 11:4",
          "scriptureText": "When Jesus heard that, he said, This sickness is not unto death, but for the glory of God, that the Son of God might be glorified thereby.",
          "prayer": "Lord, help me trust that this illness can reveal your glory and strengthen faith, giving hope and courage, in Jesus’ name. Amen."
        },
        {
          "id": "against-demon-inspired-sickness-2",
          "order": 2,
          "title": "Peace Like a River",
          "scriptureReference": "Isaiah 66:12",
          "scriptureText": "For thus saith the LORD, Behold, I will extend peace to her like a river, and the glory of the Gentiles like a flowing stream: then shall ye suck, ye shall be borne upon her sides, and be dandled upon her knees.",
          "prayer": "Father, let your peace flow over me like a river, calming fear and holding me steady through recovery, in Jesus’ name. Amen."
        },
        {
          "id": "against-demon-inspired-sickness-3",
          "order": 3,
          "title": "Counsel and Peace",
          "scriptureReference": "Isaiah 9:6",
          "scriptureText": "For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.",
          "prayer": "Wonderful Counselor, give wisdom for each medical choice and bring your calming peace into my heart and mind, in Jesus’ name. Amen."
        },
        {
          "id": "against-demon-inspired-sickness-4",
          "order": 4,
          "title": "Praying Care",
          "scriptureReference": "James 5:14",
          "scriptureText": "Is any sick among you? let him call for the elders of the church; and let them pray over him, anointing him with oil in the name of the Lord:",
          "prayer": "I ask elders and friends to pray and anoint with loving care, trusting your healing touch and guidance, in Jesus’ name. Amen."
        },
        {
          "id": "against-demon-inspired-sickness-5",
          "order": 5,
          "title": "Hopeful Future",
          "scriptureReference": "Jeremiah 29:11",
          "scriptureText": "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
          "prayer": "God, remind me of your plans for peace and a hopeful future, helping me face recovery without despair, in Jesus’ name. Amen."
        },
        {
          "id": "against-demon-inspired-sickness-6",
          "order": 6,
          "title": "Returning Healing",
          "scriptureReference": "Jeremiah 3:22",
          "scriptureText": "Return, ye backsliding children, and I will heal your backslidings. Behold, we come unto thee; for thou art the LORD our God.",
          "prayer": "Lord, I come to you for healing and restoration, receiving your lovingkindness and mercy in this time of need, in Jesus’ name. Amen."
        },
        {
          "id": "against-demon-inspired-sickness-7",
          "order": 7,
          "title": "Kept in Love",
          "scriptureReference": "Jude 1:21",
          "scriptureText": "Keep yourselves in the love of God, looking for the mercy of our Lord Jesus Christ unto eternal life.",
          "prayer": "Keep me safe in your love, Lord, as I look for your mercy and strength day by day, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "to-revoke-evil-dedication",
      "topicNumber": 36,
      "topicLabel": "To Revoke Evil Dedication",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "to-revoke-evil-dedication-1",
          "order": 1,
          "title": "Watchful Heart",
          "scriptureReference": "Hebrews 3:12",
          "scriptureText": "Take heed, brethren, lest there be in any of you an evil heart of unbelief, in departing from the living God.",
          "prayer": "Lord help me stay alert to unbelief, keep my heart near you and guarded from turning away, in Jesus’ name. Amen."
        },
        {
          "id": "to-revoke-evil-dedication-2",
          "order": 2,
          "title": "Right Understanding",
          "scriptureReference": "James 1:13",
          "scriptureText": "Let no man say when he is tempted, I am tempted of God: for God cannot be tempted with evil, neither tempteth he any man:",
          "prayer": "Father teach me truth about temptation so I stop blaming you and learn to stand firm in trials, in Jesus’ name. Amen."
        },
        {
          "id": "to-revoke-evil-dedication-3",
          "order": 3,
          "title": "Come To Healing",
          "scriptureReference": "Mark 2:17",
          "scriptureText": "When Jesus heard it, he saith unto them, They that are whole have no need of the physician, but they that are sick: I came not to call the righteous, but sinners to repentance.",
          "prayer": "Jesus, I confess my need for you, bring healing and repentance where I am broken and open to change, in Jesus’ name. Amen."
        },
        {
          "id": "to-revoke-evil-dedication-4",
          "order": 4,
          "title": "Forgiven Freedom",
          "scriptureReference": "Mark 2:5",
          "scriptureText": "When Jesus saw their faith, he said unto the sick of the palsy, Son, thy sins be forgiven thee.",
          "prayer": "Thank you for forgiving my sins; free me from their weight and help me walk restored in your mercy, in Jesus’ name. Amen."
        },
        {
          "id": "to-revoke-evil-dedication-5",
          "order": 5,
          "title": "Break Every Chain",
          "scriptureReference": "Luke 8:29",
          "scriptureText": "(For he had commanded the unclean spirit to come out of the man. For oftentimes it had caught him: and he was kept bound with chains and in fetters; and he brake the bands, and was driven of the devil into the wilderness.)",
          "prayer": "Lord break the chains that hold me, release me from habits and bindings that keep me isolated and trapped, in Jesus’ name. Amen."
        },
        {
          "id": "to-revoke-evil-dedication-6",
          "order": 6,
          "title": "Circumcised Heart",
          "scriptureReference": "Jeremiah 4:4",
          "scriptureText": "Circumcise yourselves to the LORD, and take away the foreskins of your heart, ye men of Judah and inhabitants of Jerusalem: lest my fury come forth like fire, and burn that none can quench it, because of the evil of your doings.",
          "prayer": "Father circumcise my heart, remove stubborn places and make me tender, obedient, and ready to receive your guidance, in Jesus’ name. Amen."
        },
        {
          "id": "to-revoke-evil-dedication-7",
          "order": 7,
          "title": "Counsel of Peace",
          "scriptureReference": "Proverbs 12:20",
          "scriptureText": "Deceit is in the heart of them that imagine evil: but to the counsellors of peace is joy.",
          "prayer": "Give me wise friends and peaceful counsel to replace deceit and help me choose integrity and joy daily, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "war-against-marriage-breakers",
      "topicNumber": 37,
      "topicLabel": "War Against Marriage Breakers",
      "category": "Marriage & family",
      "points": [
        {
          "id": "war-against-marriage-breakers-1",
          "order": 1,
          "title": "Shelter of Love",
          "scriptureReference": "Psalms 36:7",
          "scriptureText": "How excellent is thy lovingkindness, O God! therefore the children of men put their trust under the shadow of thy wings.",
          "prayer": "We trust under your lovingkindness; guard our home from hurts, teach wise speech and calm decisions, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-marriage-breakers-2",
          "order": 2,
          "title": "Fruitful Home",
          "scriptureReference": "Psalms 128:3",
          "scriptureText": "Thy wife shall be as a fruitful vine by the sides of thine house: thy children like olive plants round about thy table.",
          "prayer": "Lord, make my marriage and children flourish like a blessed vine beside our home, giving peace and faithfulness, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-marriage-breakers-3",
          "order": 3,
          "title": "Prudent Companion",
          "scriptureReference": "Proverbs 19:14",
          "scriptureText": "House and riches are the inheritance of fathers: and a prudent wife is from the LORD.",
          "prayer": "Father, grant me a prudent spouse and a secure home, that wisdom and godly counsel guide our household decisions, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-marriage-breakers-4",
          "order": 4,
          "title": "Sober Affection",
          "scriptureReference": "Titus 2:4",
          "scriptureText": "That they may teach the young women to be sober, to love their husbands, to love their children,",
          "prayer": "Teach our hearts to love our spouses and children with sober, patient affection, building healthy boundaries and mutual respect, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-marriage-breakers-5",
          "order": 5,
          "title": "Obedient Fellowship",
          "scriptureReference": "Matthew 12:50",
          "scriptureText": "For whosoever shall do the will of my Father which is in heaven, the same is my brother, and sister, and mother.",
          "prayer": "Help us do your will together, becoming brothers and sisters in faithful service that protects our marriage, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-marriage-breakers-6",
          "order": 6,
          "title": "Near Neighbors",
          "scriptureReference": "Proverbs 27:10",
          "scriptureText": "Thine own friend, and thy father’s friend, forsake not; neither go into thy brother’s house in the day of thy calamity: for better is a neighbour that is near than a brother far off.",
          "prayer": "Help me keep wise, faithful friends nearby and not abandon family in hard times, so unity and counsel hold, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-marriage-breakers-7",
          "order": 7,
          "title": "Covenant Restoration",
          "scriptureReference": "Jeremiah 3:14",
          "scriptureText": "Turn, O backsliding children, saith the LORD; for I am married unto you: and I will take you one of a city, and two of a family, and I will bring you to Zion:",
          "prayer": "Lord, turn hearts back to covenant love; restore trust between spouses and heal breaches with humility, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-of-the-tongue",
      "topicNumber": 38,
      "topicLabel": "Deliverance of The Tongue",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "deliverance-of-the-tongue-1",
          "order": 1,
          "title": "Wellspring of Wisdom",
          "scriptureReference": "Proverbs 18:4",
          "scriptureText": "The words of a man’s mouth are as deep waters, and the wellspring of wisdom as a flowing brook.",
          "prayer": "Lord, let the deep wellspring of wisdom guide my words so my decision becomes clearer and steady, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-of-the-tongue-2",
          "order": 2,
          "title": "Seasoned Speech",
          "scriptureReference": "Isaiah 50:4",
          "scriptureText": "The Lord GOD hath given me the tongue of the learned, that I should know how to speak a word in season to him that is weary: he wakeneth morning by morning, he wakeneth mine ear to hear as the learned.",
          "prayer": "Give me the tongue to speak your timely word that comforts and directs me toward your calling, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-of-the-tongue-3",
          "order": 3,
          "title": "Tongue That Heals",
          "scriptureReference": "Proverbs 12:18",
          "scriptureText": "There is that speaketh like the piercings of a sword: but the tongue of the wise is health.",
          "prayer": "Teach my tongue to be a healing instrument, speaking life and truth that steadies my heart in choice, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-of-the-tongue-4",
          "order": 4,
          "title": "Wisdom in Words",
          "scriptureReference": "Proverbs 15:2",
          "scriptureText": "The tongue of the wise useth knowledge aright: but the mouth of fools poureth out foolishness.",
          "prayer": "Lord, give me wise speech that uses knowledge rightly and cuts through confusion with humility and clarity, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-of-the-tongue-5",
          "order": 5,
          "title": "Guarded Tongue",
          "scriptureReference": "Psalms 34:13",
          "scriptureText": "Keep thy tongue from evil, and thy lips from speaking guile.",
          "prayer": "Help me keep my tongue from evil and my lips from deceit so I can follow your direction boldly, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-of-the-tongue-6",
          "order": 6,
          "title": "Courageous Speech",
          "scriptureReference": "Luke 21:15",
          "scriptureText": "For I will give you a mouth and wisdom, which all your adversaries shall not be able to gainsay nor resist.",
          "prayer": "Fill me with a God-given mouth and wisdom to speak truth courageously when obedience calls me forward, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-of-the-tongue-7",
          "order": 7,
          "title": "Covenant Words",
          "scriptureReference": "Isaiah 59:21",
          "scriptureText": "As for me, this is my covenant with them, saith the LORD; My spirit that is upon thee, and my words which I have put in thy mouth, shall not depart out of thy mouth, nor out of the mouth of thy seed, nor out of the mouth of thy seed’s seed, saith the LORD, from henceforth and for ever.",
          "prayer": "Lord, place your words in my mouth and let your Spirit keep them there to guide my steps, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-loved-ones-who-hate-the-gospel",
      "topicNumber": 39,
      "topicLabel": "For Loved Ones Who Hate The Gospel",
      "category": "Marriage & family",
      "points": [
        {
          "id": "for-loved-ones-who-hate-the-gospel-1",
          "order": 1,
          "title": "Peace at Home",
          "scriptureReference": "Romans 1:7",
          "scriptureText": "To all that be in Rome, beloved of God, called to be saints: Grace to you and peace from God our Father, and the Lord Jesus Christ.",
          "prayer": "Father, grant our household your grace and quiet peace so decisions reflect Christ and calm settles among us, in Jesus’ name. Amen."
        },
        {
          "id": "for-loved-ones-who-hate-the-gospel-2",
          "order": 2,
          "title": "Kindness to Enemies",
          "scriptureReference": "Matthew 5:45",
          "scriptureText": "That ye may be the children of your Father which is in heaven: for he maketh his sun to rise on the evil and on the good, and sendeth rain on the just and on the unjust.",
          "prayer": "Lord, help me show genuine kindness and blessing toward those who reject your word, trusting you to soften hearts, in Jesus’ name. Amen."
        },
        {
          "id": "for-loved-ones-who-hate-the-gospel-3",
          "order": 3,
          "title": "Good Gifts of Wisdom",
          "scriptureReference": "Matthew 7:11",
          "scriptureText": "If ye then, being evil, know how to give good gifts unto your children, how much more shall your Father which is in heaven give good things to them that ask him?",
          "prayer": "Father, give us wise, timely gifts—discernment, patience, and courage—to guide family choices without anger, in Jesus’ name. Amen."
        },
        {
          "id": "for-loved-ones-who-hate-the-gospel-4",
          "order": 4,
          "title": "Fruitful Change",
          "scriptureReference": "Luke 3:8",
          "scriptureText": "Bring forth therefore fruits worthy of repentance, and begin not to say within yourselves, We have Abraham to our father: for I say unto you, That God is able of these stones to raise up children unto Abraham.",
          "prayer": "Lord, work in loved ones so their lives show genuine repentance and good fruit, drawing them toward you by your grace, in Jesus’ name. Amen."
        },
        {
          "id": "for-loved-ones-who-hate-the-gospel-5",
          "order": 5,
          "title": "Clothe Me With Mercy",
          "scriptureReference": "Colossians 3:12",
          "scriptureText": "Put on therefore, as the elect of God, holy and beloved, bowels of mercies, kindness, humbleness of mind, meekness, longsuffering;",
          "prayer": "Holy Spirit, clothe me with mercy, kindness, humility, and patience so I reflect Christ in tense family moments, in Jesus’ name. Amen."
        },
        {
          "id": "for-loved-ones-who-hate-the-gospel-6",
          "order": 6,
          "title": "Wise Boundaries",
          "scriptureReference": "Colossians 3:21",
          "scriptureText": "Fathers, provoke not your children to anger, lest they be discouraged.",
          "prayer": "Lord, help parents and spouses set gentle but firm boundaries that protect hearts and promote growth without provoking, in Jesus’ name. Amen."
        },
        {
          "id": "for-loved-ones-who-hate-the-gospel-7",
          "order": 7,
          "title": "Restoration of Relationships",
          "scriptureReference": "Matthew 19:19",
          "scriptureText": "Honour thy father and thy mother: and, Thou shalt love thy neighbour as thyself.",
          "prayer": "Father, teach us to honor one another and love as you command, bringing healing and restored trust in our home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-parents-desiring-godly-spouse-for-their-children",
      "topicNumber": 40,
      "topicLabel": "For Parents Desiring Godly Spouse For Their Children",
      "category": "Marriage & family",
      "points": [
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-1",
          "order": 1,
          "title": "Blameless Children",
          "scriptureReference": "Titus 1:6",
          "scriptureText": "If any be blameless, the husband of one wife, having faithful children not accused of riot or unruly.",
          "prayer": "Lord, raise our children to be blameless, faithful, and well behaved so they honor family character and serve you faithfully, in Jesus’ name. Amen."
        },
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-2",
          "order": 2,
          "title": "Patient Parental Travail",
          "scriptureReference": "Galatians 4:19",
          "scriptureText": "My little children, of whom I travail in birth again until Christ be formed in you,",
          "prayer": "Father, strengthen our parental travail and patience as we pray for Christ to form godly character in our children, in Jesus’ name. Amen."
        },
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-3",
          "order": 3,
          "title": "Teach Them Reverence",
          "scriptureReference": "Psalms 34:11",
          "scriptureText": "Come, ye children, hearken unto me: I will teach you the fear of the LORD.",
          "prayer": "Teach our children to hear and learn the fear of the Lord, shaping wise choices and humble hearts, in Jesus’ name. Amen."
        },
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-4",
          "order": 4,
          "title": "Obedience and Trust",
          "scriptureReference": "Colossians 3:20",
          "scriptureText": "Children, obey your parents in all things: for this is well pleasing unto the Lord.",
          "prayer": "Help our children obey parents in all right things, forming order, respect, and trust within our home, in Jesus’ name. Amen."
        },
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-5",
          "order": 5,
          "title": "Legacy of Wisdom",
          "scriptureReference": "Proverbs 13:22",
          "scriptureText": "A good man leaveth an inheritance to his children’s children: and the wealth of the sinner is laid up for the just.",
          "prayer": "Provide a godly inheritance of wisdom and example to our children’s children, guiding long-term faithfulness without forcing outcomes, in Jesus’ name. Amen."
        },
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-6",
          "order": 6,
          "title": "Established Seed",
          "scriptureReference": "Psalms 102:28",
          "scriptureText": "The children of thy servants shall continue, and their seed shall be established before thee.",
          "prayer": "Sustain the children of your servants and establish their seed before you, give hope for godly futures, in Jesus’ name. Amen."
        },
        {
          "id": "for-parents-desiring-godly-spouse-for-their-children-7",
          "order": 7,
          "title": "Household Blessing",
          "scriptureReference": "Psalms 147:13",
          "scriptureText": "For he hath strengthened the bars of thy gates; he hath blessed thy children within thee.",
          "prayer": "Bless and strengthen our household, guard our children within your care, and nurture healthy relationships and faith, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-divine-elevation",
      "topicNumber": 41,
      "topicLabel": "For Divine Elevation",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "for-divine-elevation-1",
          "order": 1,
          "title": "Father's Good Pleasure",
          "scriptureReference": "Luke 12:32",
          "scriptureText": "Fear not, little flock; for it is your Father’s good pleasure to give you the kingdom.",
          "prayer": "Father, help me rest in your loving care and receive your kingdom peace when worries come, in Jesus’ name. Amen."
        },
        {
          "id": "for-divine-elevation-2",
          "order": 2,
          "title": "Known by the Father",
          "scriptureReference": "Luke 10:22",
          "scriptureText": "All things are delivered to me of my Father: and no man knoweth who the Son is, but the Father; and who the Father is, but the Son, and he to whom the Son will reveal him.",
          "prayer": "Lord, reveal your heart to me so I know you and walk confidently in wisdom and courage, in Jesus’ name. Amen."
        },
        {
          "id": "for-divine-elevation-3",
          "order": 3,
          "title": "Honoring Good Works",
          "scriptureReference": "Matthew 26:10",
          "scriptureText": "When Jesus understood it, he said unto them, Why trouble ye the woman? for she hath wrought a good work upon me.",
          "prayer": "Jesus, teach me to protect and honor gentle acts of care, resisting needless criticism with grace, in Jesus’ name. Amen."
        },
        {
          "id": "for-divine-elevation-4",
          "order": 4,
          "title": "Multitude of Counsel",
          "scriptureReference": "Proverbs 11:14",
          "scriptureText": "Where no counsel is, the people fall: but in the multitude of counsellors there is safety.",
          "prayer": "God, send wise counsel and safe advisors around my family so decisions bring peace and protection, in Jesus’ name. Amen."
        },
        {
          "id": "for-divine-elevation-5",
          "order": 5,
          "title": "Kept by Instruction",
          "scriptureReference": "Proverbs 10:17",
          "scriptureText": "He is in the way of life that keepeth instruction: but he that refuseth reproof erreth.",
          "prayer": "Lord, guide me to keep your instruction so I walk in life and steady courage each day, in Jesus’ name. Amen."
        },
        {
          "id": "for-divine-elevation-6",
          "order": 6,
          "title": "Righteousness Delivers",
          "scriptureReference": "Proverbs 10:2",
          "scriptureText": "Treasures of wickedness profit nothing: but righteousness delivereth from death.",
          "prayer": "Father, strengthen righteousness in our home that right choices bring safety and deliverance from harm, in Jesus’ name. Amen."
        },
        {
          "id": "for-divine-elevation-7",
          "order": 7,
          "title": "Seed of the Righteous",
          "scriptureReference": "Proverbs 11:21",
          "scriptureText": "Though hand join in hand, the wicked shall not be unpunished: but the seed of the righteous shall be delivered.",
          "prayer": "Lord, preserve my household and children as your blessing, keeping our steps and future hopeful and secure, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-restoration",
      "topicNumber": 42,
      "topicLabel": "For Restoration",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "for-restoration-1",
          "order": 1,
          "title": "Comforting Peace",
          "scriptureReference": "Isaiah 57:19",
          "scriptureText": "I create the fruit of the lips; Peace, peace to him that is far off, and to him that is near, saith the LORD; and I will heal him.",
          "prayer": "Lord, bring your promised peace and healing to this weary heart, restoring hope and steady steps, in Jesus’ name. Amen."
        },
        {
          "id": "for-restoration-2",
          "order": 2,
          "title": "Strength to Reconcile",
          "scriptureReference": "Isaiah 27:5",
          "scriptureText": "Or let him take hold of my strength, that he may make peace with me; and he shall make peace with me.",
          "prayer": "God, help us take hold of your strength so we can make peace, reconcile, and move forward together, in Jesus’ name. Amen."
        },
        {
          "id": "for-restoration-3",
          "order": 3,
          "title": "Quiet Hope",
          "scriptureReference": "Lamentations 3:26",
          "scriptureText": "It is good that a man should both hope and quietly wait for the salvation of the LORD.",
          "prayer": "Teach us to hope and wait quietly for your saving work, surrendering hurry for patient trust, in Jesus’ name. Amen."
        },
        {
          "id": "for-restoration-4",
          "order": 4,
          "title": "Turn Us, Lord",
          "scriptureReference": "Lamentations 5:21",
          "scriptureText": "Turn thou us unto thee, O LORD, and we shall be turned; renew our days as of old.",
          "prayer": "Turn our hearts back to you, Lord, renew our days and open a fresh start for faithful effort, in Jesus’ name. Amen."
        },
        {
          "id": "for-restoration-5",
          "order": 5,
          "title": "Rescue and Strength",
          "scriptureReference": "Psalms 31:4",
          "scriptureText": "Pull me out of the net that they have laid privily for me: for thou art my strength.",
          "prayer": "Pull us out of the hidden snares that stall our progress; be our strength and guide our steps, in Jesus’ name. Amen."
        },
        {
          "id": "for-restoration-6",
          "order": 6,
          "title": "Boundless Mercy",
          "scriptureReference": "Psalms 103:11",
          "scriptureText": "For as the heaven is high above the earth, so great is his mercy toward them that fear him.",
          "prayer": "Father, remind us of your vast mercy, lift discouragement, and give courage to continue obedient work toward restoration, in Jesus’ name. Amen."
        },
        {
          "id": "for-restoration-7",
          "order": 7,
          "title": "Hope and Access",
          "scriptureReference": "Romans 5:2",
          "scriptureText": "By whom also we have access by faith into this grace wherein we stand, and rejoice in hope of the glory of God.",
          "prayer": "Thank you that by faith we stand in grace and rejoice in hope, empowering our next steps toward breakthrough, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-to-obtain-profitable-employment",
      "topicNumber": 43,
      "topicLabel": "Power to Obtain Profitable Employment",
      "category": "Work & provision",
      "points": [
        {
          "id": "power-to-obtain-profitable-employment-1",
          "order": 1,
          "title": "Fruitful Provision",
          "scriptureReference": "Psalms 72:16",
          "scriptureText": "There shall be an handful of corn in the earth upon the top of the mountains; the fruit thereof shall shake like Lebanon: and they of the city shall flourish like grass of the earth.",
          "prayer": "Lord, provide an abundant, honest harvest so I can support my household with steady work and thanks, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-obtain-profitable-employment-2",
          "order": 2,
          "title": "Dignified Work",
          "scriptureReference": "Hebrews 2:7",
          "scriptureText": "Thou madest him a little lower than the angels; thou crownedst him with glory and honour, and didst set him over the works of thy hands:",
          "prayer": "Help me steward the tasks you set before me with care, wisdom, and dignity in Jesus’ name. Amen."
        },
        {
          "id": "power-to-obtain-profitable-employment-3",
          "order": 3,
          "title": "Wise Conduct",
          "scriptureReference": "James 3:13",
          "scriptureText": "Who is a wise man and endued with knowledge among you? let him shew out of a good conversation his works with meekness of wisdom.",
          "prayer": "Give me humility and clear judgment to show good work and peaceful wisdom in every responsibility, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-obtain-profitable-employment-4",
          "order": 4,
          "title": "Strengthened Toil",
          "scriptureReference": "Colossians 1:29",
          "scriptureText": "Whereunto I also labour, striving according to his working, which worketh in me mightily.",
          "prayer": "Strengthen my effort and teach me to labor faithfully, trusting your power working in me for good, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-obtain-profitable-employment-5",
          "order": 5,
          "title": "Team Contribution",
          "scriptureReference": "Ephesians 4:16",
          "scriptureText": "From whom the whole body fitly joined together and compacted by that which every joint supplieth, according to the effectual working in the measure of every part, maketh increase of the body unto the edifying of itself in love.",
          "prayer": "Help me contribute well to my team, using my gifts so the whole body grows and is encouraged, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-obtain-profitable-employment-6",
          "order": 6,
          "title": "Lasting Work",
          "scriptureReference": "Isaiah 65:22",
          "scriptureText": "They shall not build, and another inhabit; they shall not plant, and another eat: for as the days of a tree are the days of my people, and mine elect shall long enjoy the work of their hands.",
          "prayer": "Lord, grant steady, fair employment so I may enjoy the fruit of my labor and provide, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-obtain-profitable-employment-7",
          "order": 7,
          "title": "God at Work",
          "scriptureReference": "Isaiah 43:13",
          "scriptureText": "Yea, before the day was I am he; and there is none that can deliver out of my hand: I will work, and who shall let it?",
          "prayer": "I trust you are at work in my job search; please open doors and guide each step, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "using-the-blood-of-jesus-as-a-weapon",
      "topicNumber": 44,
      "topicLabel": "Using The Blood of Jesus as a Weapon",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-1",
          "order": 1,
          "title": "Grateful for the Cross",
          "scriptureReference": "Galatians 3:14",
          "scriptureText": "That the blessing of Abraham might come on the Gentiles through Jesus Christ; that we might receive the promise of the Spirit through faith.",
          "prayer": "Thank you for sanctifying us through Christ’s once‑for‑all offering; may his blood cleanse my heart from hidden sin, in Jesus’ name. Amen."
        },
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-2",
          "order": 2,
          "title": "Cleansing Conscience",
          "scriptureReference": "Galatians 6:18",
          "scriptureText": "Brethren, the grace of our Lord Jesus Christ be with your spirit. Amen.",
          "prayer": "Remembering the old sacrifices, I thank you that Christ’s blood purifies my conscience and breaks guilt’s hold, bring peace within me, in Jesus’ name. Amen."
        },
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-3",
          "order": 3,
          "title": "Bold Access",
          "scriptureReference": "Philemon 1:25",
          "scriptureText": "The grace of our Lord Jesus Christ be with your spirit. Amen.",
          "prayer": "Grant me boldness to enter your presence by the blood of Jesus, that accusations fall away and I worship without fear, in Jesus’ name. Amen."
        },
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-4",
          "order": 4,
          "title": "Reverent Protection",
          "scriptureReference": "Philippians 1:11",
          "scriptureText": "Being filled with the fruits of righteousness, which are by Jesus Christ, unto the glory and praise of God.",
          "prayer": "Help me revere the blood of the covenant, resisting anything that would profane it, and give strength to stand against temptation, in Jesus’ name. Amen."
        },
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-5",
          "order": 5,
          "title": "Dead to Sin",
          "scriptureReference": "Philippians 1:19",
          "scriptureText": "For I know that this shall turn to my salvation through your prayer, and the supply of the Spirit of Jesus Christ,",
          "prayer": "Teach me to reckon myself dead to sin and alive to God through Christ, using his blood’s victory to weaken sin’s claims, in Jesus’ name. Amen."
        },
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-6",
          "order": 6,
          "title": "Reigning in Life",
          "scriptureReference": "Romans 3:22",
          "scriptureText": "Even the righteousness of God which is by faith of Jesus Christ unto all and upon all them that believe: for there is no difference:",
          "prayer": "By the abundance of grace given in Christ, let his sacrificial blood empower me to live victoriously and reflect his righteousness, in Jesus’ name. Amen."
        },
        {
          "id": "using-the-blood-of-jesus-as-a-weapon-7",
          "order": 7,
          "title": "Eyes on Jesus",
          "scriptureReference": "Romans 5:17",
          "scriptureText": "For if by one man’s offence death reigned by one; much more they which receive abundance of grace and of the gift of righteousness shall reign in life by one, Jesus Christ.)",
          "prayer": "Fix my eyes on Jesus who endured the cross, and let the reminder of his blood strengthen my faith and steadfastness, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "release-from-collective-captivity",
      "topicNumber": 45,
      "topicLabel": "Release From Collective Captivity",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "release-from-collective-captivity-1",
          "order": 1,
          "title": "Freedom for the Captive",
          "scriptureReference": "Isaiah 49:24",
          "scriptureText": "Shall the prey be taken from the mighty, or the lawful captive delivered?",
          "prayer": "Lord, free anyone held unjustly and bring release into our lives and homes, restoring peace and safety in Jesus’ name. Amen."
        },
        {
          "id": "release-from-collective-captivity-2",
          "order": 2,
          "title": "Righteous Rescue",
          "scriptureReference": "Proverbs 11:6",
          "scriptureText": "The righteousness of the upright shall deliver them: but transgressors shall be taken in their own naughtiness.",
          "prayer": "Father, let righteousness protect our family and bring deliverance when we walk uprightly, giving us courage and steadiness in Jesus’ name. Amen."
        },
        {
          "id": "release-from-collective-captivity-3",
          "order": 3,
          "title": "Coming Out of Trouble",
          "scriptureReference": "Proverbs 12:13",
          "scriptureText": "The wicked is snared by the transgression of his lips: but the just shall come out of trouble.",
          "prayer": "God, help us come out of trouble into calm, guiding our steps so we stand firm and find shelter for our home in Jesus’ name. Amen."
        },
        {
          "id": "release-from-collective-captivity-4",
          "order": 4,
          "title": "Words That Save",
          "scriptureReference": "Proverbs 12:6",
          "scriptureText": "The words of the wicked are to lie in wait for blood: but the mouth of the upright shall deliver them.",
          "prayer": "Lord, shape our words to protect others and to bring life, that the upright speech would guard our community and household in Jesus’ name. Amen."
        },
        {
          "id": "release-from-collective-captivity-5",
          "order": 5,
          "title": "Guarded Speech in Prayer",
          "scriptureReference": "Proverbs 13:3",
          "scriptureText": "He that keepeth his mouth keepeth his life: but he that openeth wide his lips shall have destruction.",
          "prayer": "Father, teach us to keep our mouths so we keep our lives, giving wisdom to speak and silence where needed for peace in Jesus’ name. Amen."
        },
        {
          "id": "release-from-collective-captivity-6",
          "order": 6,
          "title": "Discernment and Protection",
          "scriptureReference": "Proverbs 2:11",
          "scriptureText": "Discretion shall preserve thee, understanding shall keep thee:",
          "prayer": "Lord, grant discretion and understanding to preserve us from harmful paths, and give clear wisdom for daily choices over our home in Jesus’ name. Amen."
        },
        {
          "id": "release-from-collective-captivity-7",
          "order": 7,
          "title": "Path of Preservation",
          "scriptureReference": "Proverbs 16:17",
          "scriptureText": "The highway of the upright is to depart from evil: he that keepeth his way preserveth his soul.",
          "prayer": "God, help us depart from evil, walk the upright path, and preserve our souls and households with wisdom and courage in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "paralysing-the-strongman",
      "topicNumber": 46,
      "topicLabel": "Paralysing The Strongman",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "paralysing-the-strongman-1",
          "order": 1,
          "title": "Strong Tower Refuge",
          "scriptureReference": "Proverbs 18:10",
          "scriptureText": "The name of the LORD is a strong tower: the righteous runneth into it, and is safe.",
          "prayer": "Lord, be our strong tower and grant our household safety and steady confidence when troubles come, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-the-strongman-2",
          "order": 2,
          "title": "Wise Counsel for Battle",
          "scriptureReference": "Proverbs 24:6",
          "scriptureText": "For by wise counsel thou shalt make thy war: and in multitude of counsellors there is safety.",
          "prayer": "Give us wise counsel and many godly advisors to navigate conflict with wisdom and peace, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-the-strongman-3",
          "order": 3,
          "title": "Bless the Opponent",
          "scriptureReference": "Proverbs 25:21",
          "scriptureText": "If thine enemy be hungry, give him bread to eat; and if he be thirsty, give him water to drink:",
          "prayer": "Help us to respond with kindness and provision toward those who oppose us, trusting You to work, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-the-strongman-4",
          "order": 4,
          "title": "Wisdom over Self-Trust",
          "scriptureReference": "Proverbs 28:26",
          "scriptureText": "He that trusteth in his own heart is a fool: but whoso walketh wisely, he shall be delivered.",
          "prayer": "Teach us to stop relying on our own understanding and to walk wisely in Your deliverance, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-the-strongman-5",
          "order": 5,
          "title": "Keep Sound Wisdom",
          "scriptureReference": "Proverbs 3:21",
          "scriptureText": "My son, let not them depart from thine eyes: keep sound wisdom and discretion:",
          "prayer": "Father, keep sound wisdom and discretion in our hearts and guide every home decision toward safety, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-the-strongman-6",
          "order": 6,
          "title": "Courage Against Sudden Fear",
          "scriptureReference": "Proverbs 3:25",
          "scriptureText": "Be not afraid of sudden fear, neither of the desolation of the wicked, when it cometh.",
          "prayer": "Calm sudden fears and help us stand firm without panic when disturbance comes, trusting Your steady presence, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-the-strongman-7",
          "order": 7,
          "title": "Guidance Through Night",
          "scriptureReference": "Proverbs 6:22",
          "scriptureText": "When thou goest, it shall lead thee; when thou sleepest, it shall keep thee; and when thou awakest, it shall talk with thee.",
          "prayer": "Let Your counsel lead us by day and guard us through sleep, awakening us with Your direction and peace, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "disgracing-satanic-agents",
      "topicNumber": 47,
      "topicLabel": "Disgracing Satanic Agents",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "disgracing-satanic-agents-1",
          "order": 1,
          "title": "My Refuge and Portion",
          "scriptureReference": "Psalms 142:5",
          "scriptureText": "I cried unto thee, O LORD: I said, Thou art my refuge and my portion in the land of the living.",
          "prayer": "Lord, be my refuge and portion in daily life, protect our home and calm my heart, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-satanic-agents-2",
          "order": 2,
          "title": "Sun and Shield",
          "scriptureReference": "Psalms 47:9",
          "scriptureText": "The princes of the people are gathered together, even the people of the God of Abraham: for the shields of the earth belong unto God: he is greatly exalted.",
          "prayer": "Father, you are our sun and shield; grant grace, keep harm away, and uphold us with your goodness, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-satanic-agents-3",
          "order": 3,
          "title": "Discernment Against Deceit",
          "scriptureReference": "Psalms 59:11",
          "scriptureText": "Slay them not, lest my people forget: scatter them by thy power; and bring them down, O Lord our shield.",
          "prayer": "Lord, give us discernment to see froward speech and false paths, that we walk safely in your wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-satanic-agents-4",
          "order": 4,
          "title": "Swift Escape",
          "scriptureReference": "Psalms 84:11",
          "scriptureText": "For the LORD God is a sun and shield: the LORD will give grace and glory: no good thing will he withhold from them that walk uprightly.",
          "prayer": "God, help us to deliver ourselves from traps and snares like a roe or bird, finding safety in your care, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-satanic-agents-5",
          "order": 5,
          "title": "Known by Your Name",
          "scriptureReference": "Jeremiah 51:45",
          "scriptureText": "My people, go ye out of the midst of her, and deliver ye every man his soul from the fierce anger of the LORD.",
          "prayer": "Thank you, Lord, that knowing your name brings rescue; lift us high from harm and keep your presence near, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-satanic-agents-6",
          "order": 6,
          "title": "Rescue from the Mire",
          "scriptureReference": "John 18:36",
          "scriptureText": "Jesus answered, My kingdom is not of this world: if my kingdom were of this world, then would my servants fight, that I should not be delivered to the Jews: but now is my kingdom not from hence.",
          "prayer": "O Lord, draw near to our souls, deliver us from sinking in the mire and from those who stir trouble, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-satanic-agents-7",
          "order": 7,
          "title": "Rooted in Truth",
          "scriptureReference": "Matthew 25:22",
          "scriptureText": "He also that had received two talents came and said, Lord, thou deliveredst unto me two talents: behold, I have gained two other talents beside them.",
          "prayer": "Teach us your truth that is in Jesus, and grant courage to stand firm with humility and bold love, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "baptism-of-fire",
      "topicNumber": 48,
      "topicLabel": "Baptism of Fire",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "baptism-of-fire-1",
          "order": 1,
          "title": "Nowhere from Your Spirit",
          "scriptureReference": "Psalms 139:7",
          "scriptureText": "Whither shall I go from thy spirit? or whither shall I flee from thy presence?",
          "prayer": "Lord, remind me there is nowhere to flee from your Spirit so I cling to your presence and follow, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-fire-2",
          "order": 2,
          "title": "Keep Your Spirit",
          "scriptureReference": "Psalms 51:11",
          "scriptureText": "Cast me not away from thy presence; and take not thy holy spirit from me.",
          "prayer": "Father, do not take your Holy Spirit from me; restore holiness and steadfast devotion in my heart, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-fire-3",
          "order": 3,
          "title": "Receive by Faith",
          "scriptureReference": "Galatians 3:2",
          "scriptureText": "This only would I learn of you, Received ye the Spirit by the works of the law, or by the hearing of faith?",
          "prayer": "Teach me to receive your Spirit by hearing and faith, renewing my discipline in prayer and Scripture daily, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-fire-4",
          "order": 4,
          "title": "Power to Serve",
          "scriptureReference": "Ephesians 3:7",
          "scriptureText": "Whereof I was made a minister, according to the gift of the grace of God given unto me by the effectual working of his power.",
          "prayer": "Grant by your effectual working of power that I may minister with boldness and loving witness to others, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-fire-5",
          "order": 5,
          "title": "Serve with Spirit",
          "scriptureReference": "Romans 1:9",
          "scriptureText": "For God is my witness, whom I serve with my spirit in the gospel of his Son, that without ceasing I make mention of you always in my prayers;",
          "prayer": "Make my service sincere, that with my spirit I may persist in prayer for others and faithful witness, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-fire-6",
          "order": 6,
          "title": "Rule Your Spirit",
          "scriptureReference": "Proverbs 25:28",
          "scriptureText": "He that hath no rule over his own spirit is like a city that is broken down, and without walls.",
          "prayer": "Teach me self-control, that my character reflects Christ and my words bring life, not division, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-fire-7",
          "order": 7,
          "title": "Purifying Presence",
          "scriptureReference": "Luke 3:16",
          "scriptureText": "John answered, saying unto them all, I indeed baptize you with water; but one mightier than I cometh, the latchet of whose shoes I am not worthy to unloose: he shall baptize you with the Holy Ghost and with fire:",
          "prayer": "May your promised Holy Spirit baptize me with purifying love and courage to witness, refining devotion without spectacle, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "great-deliverance",
      "topicNumber": 49,
      "topicLabel": "Great Deliverance",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "great-deliverance-1",
          "order": 1,
          "title": "Hand from Above",
          "scriptureReference": "Psalms 144:7",
          "scriptureText": "Send thine hand from above; rid me, and deliver me out of great waters, from the hand of strange children;",
          "prayer": "Lord, send your hand from above and rid my household of overwhelming trouble, protecting our home and hearts, in Jesus’ name. Amen."
        },
        {
          "id": "great-deliverance-2",
          "order": 2,
          "title": "Wide Open Place",
          "scriptureReference": "Psalms 18:19",
          "scriptureText": "He brought me forth also into a large place; he delivered me, because he delighted in me.",
          "prayer": "Father, lead us into a wider place of peace and safety, reminding us you delight in us and deliver us, in Jesus’ name. Amen."
        },
        {
          "id": "great-deliverance-3",
          "order": 3,
          "title": "Shield and Strength",
          "scriptureReference": "Psalms 18:35",
          "scriptureText": "Thou hast also given me the shield of thy salvation: and thy right hand hath holden me up, and thy gentleness hath made me great.",
          "prayer": "Lord, be my shield of salvation, hold me up with your right hand and give gentle strength to stand with courage, in Jesus’ name. Amen."
        },
        {
          "id": "great-deliverance-4",
          "order": 4,
          "title": "Remembered Deliverance",
          "scriptureReference": "Psalms 22:4",
          "scriptureText": "Our fathers trusted in thee: they trusted, and thou didst deliver them.",
          "prayer": "God, as our fathers trusted and were delivered, help us trust you now and experience steady deliverance and peace, in Jesus’ name. Amen."
        },
        {
          "id": "great-deliverance-5",
          "order": 5,
          "title": "Times in Your Hand",
          "scriptureReference": "Psalms 31:15",
          "scriptureText": "My times are in thy hand: deliver me from the hand of mine enemies, and from them that persecute me.",
          "prayer": "Father, my times and my home are in your hand; deliver us from those who oppose our peace and guide us, in Jesus’ name. Amen."
        },
        {
          "id": "great-deliverance-6",
          "order": 6,
          "title": "Peace in Battle",
          "scriptureReference": "Psalms 55:18",
          "scriptureText": "He hath delivered my soul in peace from the battle that was against me: for there were many with me.",
          "prayer": "Lord, deliver our souls in peace from the battles around us, granting calm assurance and unity in our home, in Jesus’ name. Amen."
        },
        {
          "id": "great-deliverance-7",
          "order": 7,
          "title": "Raised from Trouble",
          "scriptureReference": "Psalms 71:20",
          "scriptureText": "Thou, which hast shewed me great and sore troubles, shalt quicken me again, and shalt bring me up again from the depths of the earth.",
          "prayer": "Sovereign God, after times of trouble quicken us, restore courage and raise our home to stability and hope, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "reversing-hidden-curses",
      "topicNumber": 50,
      "topicLabel": "Reversing Hidden Curses",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "reversing-hidden-curses-1",
          "order": 1,
          "title": "Break parental curse",
          "scriptureReference": "Isaiah 65:16",
          "scriptureText": "That he who blesseth himself in the earth shall bless himself in the God of truth; and he that sweareth in the earth shall swear by the God of truth; because the former troubles are forgotten, and because they are hid from mine eyes.",
          "prayer": "Lord, we repent of any family dishonoring and ask You to break parental cursing, restore blessing and heal shame in Jesus’ name. Amen."
        },
        {
          "id": "reversing-hidden-curses-2",
          "order": 2,
          "title": "Root of bitterness",
          "scriptureReference": "Proverbs 30:11",
          "scriptureText": "There is a generation that curseth their father, and doth not bless their mother.",
          "prayer": "Father, search and remove any root of bitterness in our line, uproot patterns that trouble us and bring grace in Jesus’ name. Amen."
        },
        {
          "id": "reversing-hidden-curses-3",
          "order": 3,
          "title": "Heirs by grace",
          "scriptureReference": "Romans 1:25",
          "scriptureText": "Who changed the truth of God into a lie, and worshipped and served the creature more than the Creator, who is blessed for ever. Amen.",
          "prayer": "Thank You, God, that by Christ’s grace we are justified and made heirs; release us from shame and fear now in Jesus’ name. Amen."
        },
        {
          "id": "reversing-hidden-curses-4",
          "order": 4,
          "title": "Christ in us",
          "scriptureReference": "Psalms 41:1",
          "scriptureText": "Blessed is he that considereth the poor: the LORD will deliver him in time of trouble.",
          "prayer": "Lord, make Christ in us our hope of glory, displace lies and fearful strongholds with truth and peace in Jesus’ name. Amen."
        },
        {
          "id": "reversing-hidden-curses-5",
          "order": 5,
          "title": "Fear not",
          "scriptureReference": "Isaiah 38:18",
          "scriptureText": "For the grave cannot praise thee, death can not celebrate thee: they that go down into the pit cannot hope for thy truth.",
          "prayer": "O Lord, help us as You promised; cast out fear and oppression, teach us courage to stand in You in Jesus’ name. Amen."
        },
        {
          "id": "reversing-hidden-curses-6",
          "order": 6,
          "title": "Shield of favor",
          "scriptureReference": "Titus 3:7",
          "scriptureText": "That being justified by his grace, we should be made heirs according to the hope of eternal life.",
          "prayer": "Father, bless and compass us with Your favor as a shield, protecting our homes from harmful words and shame in Jesus’ name. Amen."
        },
        {
          "id": "reversing-hidden-curses-7",
          "order": 7,
          "title": "Blessed inheritance",
          "scriptureReference": "Isaiah 41:14",
          "scriptureText": "Fear not, thou worm Jacob, and ye men of Israel; I will help thee, saith the LORD, and thy redeemer, the Holy One of Israel.",
          "prayer": "Save Your people and bless our inheritance, feed and lift our household, breaking repeating trouble and bringing peace in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "anointing-to-excel",
      "topicNumber": 51,
      "topicLabel": "Anointing to Excel",
      "category": "Work & provision",
      "points": [
        {
          "id": "anointing-to-excel-1",
          "order": 1,
          "title": "Wonderful Counsel",
          "scriptureReference": "Isaiah 28:29",
          "scriptureText": "This also cometh forth from the LORD of hosts, which is wonderful in counsel, and excellent in working.",
          "prayer": "Father, grant your wonderful counsel to guide my skills and help me work excellently for your glory and others' good, in Jesus’ name. Amen."
        },
        {
          "id": "anointing-to-excel-2",
          "order": 2,
          "title": "Wise Handling",
          "scriptureReference": "Proverbs 16:20",
          "scriptureText": "He that handleth a matter wisely shall find good: and whoso trusteth in the LORD, happy is he.",
          "prayer": "Lord, give me wise hands to handle each task well so I find good results and trust you in every decision, in Jesus’ name. Amen."
        },
        {
          "id": "anointing-to-excel-3",
          "order": 3,
          "title": "Work Reward",
          "scriptureReference": "Jeremiah 25:14",
          "scriptureText": "For many nations and great kings shall serve themselves of them also: and I will recompense them according to their deeds, and according to the works of their own hands.",
          "prayer": "God, help my honest labor be faithful and may you recompense the work of my hands according to your justice, in Jesus’ name. Amen."
        },
        {
          "id": "anointing-to-excel-4",
          "order": 4,
          "title": "Valued and Skilled",
          "scriptureReference": "Lamentations 4:2",
          "scriptureText": "The precious sons of Zion, comparable to fine gold, how are they esteemed as earthen pitchers, the work of the hands of the potter!",
          "prayer": "Heavenly Father, remind me I am precious and shape my hands to craftsmanship that reflects your value and care, in Jesus’ name. Amen."
        },
        {
          "id": "anointing-to-excel-5",
          "order": 5,
          "title": "Delight in Work",
          "scriptureReference": "Psalms 111:2",
          "scriptureText": "The works of the LORD are great, sought out of all them that have pleasure therein.",
          "prayer": "Lord, let me find pleasure in doing great work you honor, and help me seek excellence in service to others, in Jesus’ name. Amen."
        },
        {
          "id": "anointing-to-excel-6",
          "order": 6,
          "title": "Right Hand Strength",
          "scriptureReference": "Psalms 118:16",
          "scriptureText": "The right hand of the LORD is exalted: the right hand of the LORD doeth valiantly.",
          "prayer": "Father, lift your right hand to strengthen my efforts so I can act valiantly and finish tasks with renewed courage, in Jesus’ name. Amen."
        },
        {
          "id": "anointing-to-excel-7",
          "order": 7,
          "title": "Clear Testimony",
          "scriptureReference": "Psalms 109:27",
          "scriptureText": "That they may know that this is thy hand; that thou, LORD, hast done it.",
          "prayer": "Lord, let the results of my work reveal your hand so others know you have done this and give you praise, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "crushing-the-head-of-the-oppressor",
      "topicNumber": 52,
      "topicLabel": "Crushing The Head of The Oppressor",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "crushing-the-head-of-the-oppressor-1",
          "order": 1,
          "title": "Judge and Protect",
          "scriptureReference": "Psalms 72:4",
          "scriptureText": "He shall judge the poor of the people, he shall save the children of the needy, and shall break in pieces the oppressor.",
          "prayer": "Lord, judge the needy, save my family and break the oppressor so our home rests secure with You, in Jesus’ name. Amen."
        },
        {
          "id": "crushing-the-head-of-the-oppressor-2",
          "order": 2,
          "title": "Rooted in Righteousness",
          "scriptureReference": "Isaiah 54:14",
          "scriptureText": "In righteousness shalt thou be established: thou shalt be far from oppression; for thou shalt not fear: and from terror; for it shall not come near thee.",
          "prayer": "Father, establish us in righteousness, keep our home far from oppression and terror so we may live without fear, in Jesus’ name. Amen."
        },
        {
          "id": "crushing-the-head-of-the-oppressor-3",
          "order": 3,
          "title": "Mercy and Justice",
          "scriptureReference": "Proverbs 25:22",
          "scriptureText": "For thou shalt heap coals of fire upon his head, and the LORD shall reward thee.",
          "prayer": "Lord, help me respond with mercy rather than revenge, trusting you to reward and set things right, in Jesus’ name. Amen."
        },
        {
          "id": "crushing-the-head-of-the-oppressor-4",
          "order": 4,
          "title": "Deliverer for the Oppressed",
          "scriptureReference": "Psalms 146:7",
          "scriptureText": "Which executeth judgment for the oppressed: which giveth food to the hungry. The LORD looseth the prisoners:",
          "prayer": "God, execute justice for the oppressed in our community, free those bound and provide for the hungry near us, in Jesus’ name. Amen."
        },
        {
          "id": "crushing-the-head-of-the-oppressor-5",
          "order": 5,
          "title": "Sheltered in Trouble",
          "scriptureReference": "Psalms 27:5",
          "scriptureText": "For in the time of trouble he shall hide me in his pavilion: in the secret of his tabernacle shall he hide me; he shall set me up upon a rock.",
          "prayer": "Lord, hide us in your pavilion during trouble, keep our household secure and set us upon your strong rock, in Jesus’ name. Amen."
        },
        {
          "id": "crushing-the-head-of-the-oppressor-6",
          "order": 6,
          "title": "Face of Mercy",
          "scriptureReference": "Psalms 31:16",
          "scriptureText": "Make thy face to shine upon thy servant: save me for thy mercies’ sake.",
          "prayer": "Heavenly Father, make your face to shine upon me and save our family for your mercies’ sake, bringing peace at home, in Jesus’ name. Amen."
        },
        {
          "id": "crushing-the-head-of-the-oppressor-7",
          "order": 7,
          "title": "Hidden from Pride",
          "scriptureReference": "Psalms 31:20",
          "scriptureText": "Thou shalt hide them in the secret of thy presence from the pride of man: thou shalt keep them secretly in a pavilion from the strife of tongues.",
          "prayer": "Lord, hide us in your presence from proud schemes and harsh words; guard our conversations and protect our peace, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "your-first-prayer-meeting-in-the-new-year",
      "topicNumber": 53,
      "topicLabel": "Your First Prayer Meeting in The New Year",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "your-first-prayer-meeting-in-the-new-year-1",
          "order": 1,
          "title": "Seeking Wise Counsel",
          "scriptureReference": "Proverbs 15:22",
          "scriptureText": "Without counsel purposes are disappointed: but in the multitude of counsellors they are established.",
          "prayer": "Lord, bring trusted voices to help clarify my calling and make my purposes steady as we decide together, in Jesus’ name. Amen."
        },
        {
          "id": "your-first-prayer-meeting-in-the-new-year-2",
          "order": 2,
          "title": "Counsel for Plans",
          "scriptureReference": "Proverbs 20:18",
          "scriptureText": "Every purpose is established by counsel: and with good advice make war.",
          "prayer": "Father, help me gather good advice so my plans are established and I can move forward with courage, in Jesus’ name. Amen."
        },
        {
          "id": "your-first-prayer-meeting-in-the-new-year-3",
          "order": 3,
          "title": "Led in Right Paths",
          "scriptureReference": "Proverbs 4:11",
          "scriptureText": "I have taught thee in the way of wisdom; I have led thee in right paths.",
          "prayer": "Teach me your ways and lead me in right paths so my steps match your wisdom and purpose, in Jesus’ name. Amen."
        },
        {
          "id": "your-first-prayer-meeting-in-the-new-year-4",
          "order": 4,
          "title": "Personal Instruction",
          "scriptureReference": "Psalms 32:8",
          "scriptureText": "I will instruct thee and teach thee in the way which thou shalt go: I will guide thee with mine eye.",
          "prayer": "Lord, instruct and teach me in the way I should go; keep your eye on me as I follow, in Jesus’ name. Amen."
        },
        {
          "id": "your-first-prayer-meeting-in-the-new-year-5",
          "order": 5,
          "title": "Lead Me, Rock",
          "scriptureReference": "Psalms 31:3",
          "scriptureText": "For thou art my rock and my fortress; therefore for thy name’s sake lead me, and guide me.",
          "prayer": "You are my rock and fortress—lead and guide me now so I can obey without fear and stand firm, in Jesus’ name. Amen."
        },
        {
          "id": "your-first-prayer-meeting-in-the-new-year-6",
          "order": 6,
          "title": "Lead to Higher Rock",
          "scriptureReference": "Psalms 61:2",
          "scriptureText": "From the end of the earth will I cry unto thee, when my heart is overwhelmed: lead me to the rock that is higher than I.",
          "prayer": "When my heart feels overwhelmed, lead me to the higher rock and steady my courage to obey your call, in Jesus’ name. Amen."
        },
        {
          "id": "your-first-prayer-meeting-in-the-new-year-7",
          "order": 7,
          "title": "God Knows My Ways",
          "scriptureReference": "Psalms 139:3",
          "scriptureText": "Thou compassest my path and my lying down, and art acquainted with all my ways.",
          "prayer": "Thank you that you know my ways and compass my path; give clarity now so I walk boldly, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "the-aggressive-prayer-of-the-psalmist",
      "topicNumber": 54,
      "topicLabel": "The Aggressive Prayer of The Psalmist",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "the-aggressive-prayer-of-the-psalmist-1",
          "order": 1,
          "title": "Wholehearted Seeking",
          "scriptureReference": "Psalms 119:10",
          "scriptureText": "With my whole heart have I sought thee: O let me not wander from thy commandments.",
          "prayer": "Lord, help me seek you with my whole heart, steady my steps in Scripture and prayer, in Jesus’ name. Amen."
        },
        {
          "id": "the-aggressive-prayer-of-the-psalmist-2",
          "order": 2,
          "title": "Established Courage",
          "scriptureReference": "Psalms 112:8",
          "scriptureText": "His heart is established, he shall not be afraid, until he see his desire upon his enemies.",
          "prayer": "Strengthen my heart to stand without fear, anchoring me in righteous courage to serve faithfully, in Jesus’ name. Amen."
        },
        {
          "id": "the-aggressive-prayer-of-the-psalmist-3",
          "order": 3,
          "title": "Honest Lament",
          "scriptureReference": "Psalms 13:2",
          "scriptureText": "How long shall I take counsel in my soul, having sorrow in my heart daily? how long shall mine enemy be exalted over me?",
          "prayer": "Father, I bring my daily sorrow and questions to you, asking for mercy and clear sight in Scripture, in Jesus’ name. Amen."
        },
        {
          "id": "the-aggressive-prayer-of-the-psalmist-4",
          "order": 4,
          "title": "Joyful Praise",
          "scriptureReference": "Psalms 138:1",
          "scriptureText": "I will praise thee with my whole heart: before the gods will I sing praise unto thee.",
          "prayer": "I praise you with my whole heart for your faithfulness, make my lips a continual sacrifice of thanks, in Jesus’ name. Amen."
        },
        {
          "id": "the-aggressive-prayer-of-the-psalmist-5",
          "order": 5,
          "title": "Return to You",
          "scriptureReference": "Isaiah 63:17",
          "scriptureText": "O LORD, why hast thou made us to err from thy ways, and hardened our heart from thy fear? Return for thy servants’ sake, the tribes of thine inheritance.",
          "prayer": "Merciful God, I confess wandering and hardening of heart; please return us to your ways and teach us fear of you, in Jesus’ name. Amen."
        },
        {
          "id": "the-aggressive-prayer-of-the-psalmist-6",
          "order": 6,
          "title": "Scripture as Heritage",
          "scriptureReference": "Psalms 119:111",
          "scriptureText": "Thy testimonies have I taken as an heritage for ever: for they are the rejoicing of my heart.",
          "prayer": "Lord, let your testimonies be my lasting heritage, shape my character and prayer life to reflect Christ daily, in Jesus’ name. Amen."
        },
        {
          "id": "the-aggressive-prayer-of-the-psalmist-7",
          "order": 7,
          "title": "Righteous Growth",
          "scriptureReference": "Isaiah 61:11",
          "scriptureText": "For as the earth bringeth forth her bud, and as the garden causeth the things that are sown in it to spring forth; so the Lord GOD will cause righteousness and praise to spring forth before all the nations.",
          "prayer": "As the earth brings forth buds, cause righteousness and praise to spring up in my life, growing patience and obedience, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "to-arrest-unprofitable-lateness-in-marriage",
      "topicNumber": 55,
      "topicLabel": "To Arrest Unprofitable Lateness in Marriage",
      "category": "Marriage & family",
      "points": [
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-1",
          "order": 1,
          "title": "Husband's Self-Giving Love",
          "scriptureReference": "Ephesians 5:25",
          "scriptureText": "Husbands, love your wives, even as Christ also loved the church, and gave himself for it;",
          "prayer": "Lord, give husbands self-giving love that chooses timely care and sacrificial presence for their wives, shaping wise words and actions, in Jesus’ name. Amen."
        },
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-2",
          "order": 2,
          "title": "Prefer One Another",
          "scriptureReference": "Romans 12:10",
          "scriptureText": "Be kindly affectioned one to another with brotherly love; in honour preferring one another;",
          "prayer": "Teach us to prefer each other, choosing prompt kindness and honor in daily choices, protecting our marriage with humility, in Jesus’ name. Amen."
        },
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-3",
          "order": 3,
          "title": "Mutual Respect",
          "scriptureReference": "Ephesians 5:33",
          "scriptureText": "Nevertheless let every one of you in particular so love his wife even as himself; and the wife see that she reverence her husband.",
          "prayer": "Help wives show reverent respect and husbands return loving regard, so our words and timing build peace and healthy boundaries, in Jesus’ name. Amen."
        },
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-4",
          "order": 4,
          "title": "Welcoming Correction",
          "scriptureReference": "Proverbs 3:12",
          "scriptureText": "For whom the LORD loveth he correcteth; even as a father the son in whom he delighteth.",
          "prayer": "Give us hearts that welcome loving correction, receiving guidance instead of pride, and making wiser, timely choices for our family, in Jesus’ name. Amen."
        },
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-5",
          "order": 5,
          "title": "Child of Adoption",
          "scriptureReference": "Ephesians 1:5",
          "scriptureText": "Having predestinated us unto the adoption of children by Jesus Christ to himself, according to the good pleasure of his will,",
          "prayer": "Remind us of our adoption in Christ so identity, not fear, shapes patient stewardship, gentle speech, and prompt, godly decisions today, in Jesus’ name. Amen."
        },
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-6",
          "order": 6,
          "title": "God Upholds Us",
          "scriptureReference": "Psalms 27:10",
          "scriptureText": "When my father and my mother forsake me, then the LORD will take me up.",
          "prayer": "When others delay or neglect, uphold us, Lord, with confidence in your care so we respond with wisdom and peace, in Jesus’ name. Amen."
        },
        {
          "id": "to-arrest-unprofitable-lateness-in-marriage-7",
          "order": 7,
          "title": "Honoring Guidance",
          "scriptureReference": "Ephesians 6:2",
          "scriptureText": "Honour thy father and mother; which is the first commandment with promise;",
          "prayer": "Teach us to honor parents and wise counsel, establishing healthy boundaries and prompt, respectful communication that strengthens our marriage, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "i-shall-be-the-crown-of-glory",
      "topicNumber": 56,
      "topicLabel": "I Shall Be The Crown of Glory",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "i-shall-be-the-crown-of-glory-1",
          "order": 1,
          "title": "Seek God's Glory",
          "scriptureReference": "John 7:18",
          "scriptureText": "He that speaketh of himself seeketh his own glory: but he that seeketh his glory that sent him, the same is true, and no unrighteousness is in him.",
          "prayer": "Lord, give us hearts that seek your glory rather than our own, shaping humble motives and honest speech, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-be-the-crown-of-glory-2",
          "order": 2,
          "title": "Humble Joy",
          "scriptureReference": "Psalms 34:2",
          "scriptureText": "My soul shall make her boast in the LORD: the humble shall hear thereof, and be glad.",
          "prayer": "Father, teach us to boast only in you so the humble may hear and find gladness even amid waiting, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-be-the-crown-of-glory-3",
          "order": 3,
          "title": "Humble Dignity",
          "scriptureReference": "Jeremiah 13:18",
          "scriptureText": "Say unto the king and to the queen, Humble yourselves, sit down: for your principalities shall come down, even the crown of your glory.",
          "prayer": "God, help us humbly to accept your refining, losing pride so our dignity rests in you rather than earthly position, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-be-the-crown-of-glory-4",
          "order": 4,
          "title": "Identity in God",
          "scriptureReference": "Isaiah 62:3",
          "scriptureText": "Thou shalt also be a crown of glory in the hand of the LORD, and a royal diadem in the hand of thy God.",
          "prayer": "Lord, shape our identity as your people, letting us be a quiet crown of glory held securely in your hand, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-be-the-crown-of-glory-5",
          "order": 5,
          "title": "Rise and Shine",
          "scriptureReference": "Isaiah 60:1",
          "scriptureText": "Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee.",
          "prayer": "Renew our strength to arise and shine by your light, empowering obedient action that reflects your risen glory, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-be-the-crown-of-glory-6",
          "order": 6,
          "title": "Cast and Sustain",
          "scriptureReference": "Psalms 55:22",
          "scriptureText": "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
          "prayer": "Sovereign Sustainer, teach us to cast burdens on you and trust your steady hand to restore courage for faithful steps, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-be-the-crown-of-glory-7",
          "order": 7,
          "title": "Serve with Hope",
          "scriptureReference": "Colossians 3:24",
          "scriptureText": "Knowing that of the Lord ye shall receive the reward of the inheritance: for ye serve the Lord Christ.",
          "prayer": "Enable us to serve with steady faithfulness, knowing our labor before you matters and bears lasting reward, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "disgracing-stubborn-and-unrepentant-opposition",
      "topicNumber": 57,
      "topicLabel": "Disgracing Stubborn And Unrepentant Opposition",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-1",
          "order": 1,
          "title": "Awake to Help",
          "scriptureReference": "Psalms 59:4",
          "scriptureText": "They run and prepare themselves without my fault: awake to help me, and behold.",
          "prayer": "Lord, awake to help me and speed to my home now, shield us from continued harm and bring peace, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-2",
          "order": 2,
          "title": "Under Your Wings",
          "scriptureReference": "Psalms 63:7",
          "scriptureText": "Because thou hast been my help, therefore in the shadow of thy wings will I rejoice.",
          "prayer": "Father, because you have been my help, let me rejoice in the shadow of your wings and rest safely, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-3",
          "order": 3,
          "title": "Banner of Truth",
          "scriptureReference": "Psalms 60:4",
          "scriptureText": "Thou hast given a banner to them that fear thee, that it may be displayed because of the truth. Selah.",
          "prayer": "Lord, raise your banner over us who fear you, let truth be our defense and courage in the face of opposition, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-4",
          "order": 4,
          "title": "Answered in Trouble in Prayer",
          "scriptureReference": "Psalms 86:7",
          "scriptureText": "In the day of my trouble I will call upon thee: for thou wilt answer me.",
          "prayer": "In my day of trouble I call to you; please answer, steady my heart, and send wisdom to act rightly, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-5",
          "order": 5,
          "title": "Protect Your Turtledove",
          "scriptureReference": "Psalms 74:19",
          "scriptureText": "O deliver not the soul of thy turtledove unto the multitude of the wicked: forget not the congregation of thy poor for ever.",
          "prayer": "Sovereign Lord, do not deliver our household to the multitude of the wicked; guard our doorsteps and keep us safe, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-6",
          "order": 6,
          "title": "Lift Up Against Wickedness",
          "scriptureReference": "Psalms 74:3",
          "scriptureText": "Lift up thy feet unto the perpetual desolations; even all that the enemy hath done wickedly in the sanctuary.",
          "prayer": "God, lift your feet against the perpetual desolations done by the enemy, restore what was broken and defend our place, in Jesus’ name. Amen."
        },
        {
          "id": "disgracing-stubborn-and-unrepentant-opposition-7",
          "order": 7,
          "title": "Strength from the Weak",
          "scriptureReference": "Psalms 8:2",
          "scriptureText": "Out of the mouth of babes and sucklings hast thou ordained strength because of thine enemies, that thou mightest still the enemy and the avenger.",
          "prayer": "Use simple trust and small faith to still the enemy and the avenger, giving us boldness to stand for you, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "recovery-of-glory",
      "topicNumber": 58,
      "topicLabel": "Recovery of Glory",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "recovery-of-glory-1",
          "order": 1,
          "title": "Thankful Entrance",
          "scriptureReference": "Psalms 100:4",
          "scriptureText": "Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.",
          "prayer": "I enter your presence with thankfulness and praise, asking restoration and steady progress for my life, in Jesus’ name. Amen."
        },
        {
          "id": "recovery-of-glory-2",
          "order": 2,
          "title": "Zion Rebuilt",
          "scriptureReference": "Psalms 102:16",
          "scriptureText": "When the LORD shall build up Zion, he shall appear in his glory.",
          "prayer": "Lord, build up what has been broken and let your glory be seen again as restoration begins, in Jesus’ name. Amen."
        },
        {
          "id": "recovery-of-glory-3",
          "order": 3,
          "title": "Renewed Strength",
          "scriptureReference": "Psalms 103:5",
          "scriptureText": "Who satisfieth thy mouth with good things; so that thy youth is renewed like the eagle’s.",
          "prayer": "Father, satisfy me with good things and renew my strength like the eagle so I can rise toward new purpose, in Jesus’ name. Amen."
        },
        {
          "id": "recovery-of-glory-4",
          "order": 4,
          "title": "Waters in Dry Places",
          "scriptureReference": "Psalms 105:41",
          "scriptureText": "He opened the rock, and the waters gushed out; they ran in the dry places like a river.",
          "prayer": "God, open the rocks of my stubborn obstacles and let living water flow into dry places of need, in Jesus’ name. Amen."
        },
        {
          "id": "recovery-of-glory-5",
          "order": 5,
          "title": "Open Hand",
          "scriptureReference": "Psalms 104:28",
          "scriptureText": "That thou givest them they gather: thou openest thine hand, they are filled with good.",
          "prayer": "Lord, open your hand to fill what is empty and restore fruitfulness so my work and home flourish again, in Jesus’ name. Amen."
        },
        {
          "id": "recovery-of-glory-6",
          "order": 6,
          "title": "Watchful Obedience",
          "scriptureReference": "Proverbs 8:34",
          "scriptureText": "Blessed is the man that heareth me, watching daily at my gates, waiting at the posts of my doors.",
          "prayer": "Help me to hear and watch daily, Lord, standing at your doors so wisdom guides my obedient steps toward breakthrough, in Jesus’ name. Amen."
        },
        {
          "id": "recovery-of-glory-7",
          "order": 7,
          "title": "Teach and Increase",
          "scriptureReference": "Proverbs 9:9",
          "scriptureText": "Give instruction to a wise man, and he will be yet wiser: teach a just man, and he will increase in learning.",
          "prayer": "Teach me, Lord, give wisdom to act rightly so I grow and increase in skill and faithful service, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "confront-and-conquer",
      "topicNumber": 59,
      "topicLabel": "Confront And Conquer",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "confront-and-conquer-1",
          "order": 1,
          "title": "Angel Guarding Presence",
          "scriptureReference": "Psalms 91:11",
          "scriptureText": "For he shall give his angels charge over thee, to keep thee in all thy ways.",
          "prayer": "Lord, assign your angels around our home and daily steps, keeping us safe and steady, I trust, in Jesus’ name. Amen."
        },
        {
          "id": "confront-and-conquer-2",
          "order": 2,
          "title": "Safe Under His Wings",
          "scriptureReference": "Psalms 91:4",
          "scriptureText": "He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler.",
          "prayer": "Father, cover our household with your wings; let your faithfulness shield fears and give rest to our hearts, in Jesus’ name. Amen."
        },
        {
          "id": "confront-and-conquer-3",
          "order": 3,
          "title": "Rescue From Snare",
          "scriptureReference": "Psalms 91:3",
          "scriptureText": "Surely he shall deliver thee from the snare of the fowler, and from the noisome pestilence.",
          "prayer": "God, deliver us from hidden traps and sweeping harm; rescue our family from what stalks us, bring peace, in Jesus’ name. Amen."
        },
        {
          "id": "confront-and-conquer-4",
          "order": 4,
          "title": "Shield of Faith",
          "scriptureReference": "Ephesians 6:16",
          "scriptureText": "Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.",
          "prayer": "Lord, help us take up faith’s shield to quench doubts and fiery attacks, steady our courage to stand firm, in Jesus’ name. Amen."
        },
        {
          "id": "confront-and-conquer-5",
          "order": 5,
          "title": "Adopted Child Courage",
          "scriptureReference": "Romans 8:15",
          "scriptureText": "For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father.",
          "prayer": "Abba Father, fill us with your Spirit of adoption, banish timidity, and let bold love guide our steps at home, in Jesus’ name. Amen."
        },
        {
          "id": "confront-and-conquer-6",
          "order": 6,
          "title": "Spirit’s Interceding Help",
          "scriptureReference": "Romans 8:26",
          "scriptureText": "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered.",
          "prayer": "Holy Spirit, you know our weakness; intercede for our prayers, shape our words and courage when we cannot, in Jesus’ name. Amen."
        },
        {
          "id": "confront-and-conquer-7",
          "order": 7,
          "title": "Delivered Into Light",
          "scriptureReference": "Colossians 1:13",
          "scriptureText": "Who hath delivered us from the power of darkness, and hath translated us into the kingdom of his dear Son:",
          "prayer": "Sovereign Lord, thank you for delivering us from darkness; keep our home in your kingdom’s peace and wise protection, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "dumbfounding-promotions",
      "topicNumber": 60,
      "topicLabel": "Dumbfounding Promotions",
      "category": "Work & provision",
      "points": [
        {
          "id": "dumbfounding-promotions-1",
          "order": 1,
          "title": "Steady Presence",
          "scriptureReference": "Psalms 16:8",
          "scriptureText": "I have set the LORD always before me: because he is at my right hand, I shall not be moved.",
          "prayer": "Lord, keep me focused on You at work so I stay steady, clear-headed, and faithful in daily tasks, in Jesus’ name. Amen."
        },
        {
          "id": "dumbfounding-promotions-2",
          "order": 2,
          "title": "Gentle Upholding",
          "scriptureReference": "Psalms 37:24",
          "scriptureText": "Though he fall, he shall not be utterly cast down: for the LORD upholdeth him with his hand.",
          "prayer": "Father, if I stumble in my job, lift and uphold me with your hand so I recover and continue, in Jesus’ name. Amen."
        },
        {
          "id": "dumbfounding-promotions-3",
          "order": 3,
          "title": "Patient Waiting",
          "scriptureReference": "Psalms 37:7",
          "scriptureText": "Rest in the LORD, and wait patiently for him: fret not thyself because of him who prospereth in his way, because of the man who bringeth wicked devices to pass.",
          "prayer": "God, teach me to rest and wait without fretting when others advance, helping me trust your timing and work, in Jesus’ name. Amen."
        },
        {
          "id": "dumbfounding-promotions-4",
          "order": 4,
          "title": "Seasonable Provision",
          "scriptureReference": "Psalms 65:9",
          "scriptureText": "Thou visitest the earth, and waterest it: thou greatly enrichest it with the river of God, which is full of water: thou preparest them corn, when thou hast so provided for it.",
          "prayer": "Lord, bless the work of my hands and prepare steady provision like fruitful fields so my household lacks nothing, in Jesus’ name. Amen."
        },
        {
          "id": "dumbfounding-promotions-5",
          "order": 5,
          "title": "Joyful Favor",
          "scriptureReference": "Psalms 35:27",
          "scriptureText": "Let them shout for joy, and be glad, that favour my righteous cause: yea, let them say continually, Let the LORD be magnified, which hath pleasure in the prosperity of his servant.",
          "prayer": "Father, let those who care for my righteous efforts rejoice and say your name is magnified in my steady progress, in Jesus’ name. Amen."
        },
        {
          "id": "dumbfounding-promotions-6",
          "order": 6,
          "title": "Grateful Wonder",
          "scriptureReference": "Psalms 40:5",
          "scriptureText": "Many, O LORD my God, are thy wonderful works which thou hast done, and thy thoughts which are to us-ward: they cannot be reckoned up in order unto thee: if I would declare and speak of them, they are more than can be numbered.",
          "prayer": "God, remind me of your many wonderful works so I learn wise priorities and steward resources with grateful hands, in Jesus’ name. Amen."
        },
        {
          "id": "dumbfounding-promotions-7",
          "order": 7,
          "title": "Righteous Guidance",
          "scriptureReference": "Psalms 48:10",
          "scriptureText": "According to thy name, O God, so is thy praise unto the ends of the earth: thy right hand is full of righteousness.",
          "prayer": "Lord, let your righteous right hand guide my financial choices and dealings so integrity shapes every decision I make, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "let-the-god-of-suddenly-arise",
      "topicNumber": 61,
      "topicLabel": "Let The God of Suddenly Arise",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "let-the-god-of-suddenly-arise-1",
          "order": 1,
          "title": "Open My Eyes",
          "scriptureReference": "Psalms 119:18",
          "scriptureText": "Open thou mine eyes, that I may behold wondrous things out of thy law.",
          "prayer": "Lord, open my eyes to see the pathway and next steps clearly, and give me wisdom to obey, in Jesus’ name. Amen."
        },
        {
          "id": "let-the-god-of-suddenly-arise-2",
          "order": 2,
          "title": "Uphold My Hope",
          "scriptureReference": "Psalms 119:116",
          "scriptureText": "Uphold me according unto thy word, that I may live: and let me not be ashamed of my hope.",
          "prayer": "Father, uphold me according to your word so I may press on without shame and keep hope alive, in Jesus’ name. Amen."
        },
        {
          "id": "let-the-god-of-suddenly-arise-3",
          "order": 3,
          "title": "Strengthen My Soul",
          "scriptureReference": "Psalms 119:28",
          "scriptureText": "My soul melteth for heaviness: strengthen thou me according unto thy word.",
          "prayer": "God, when my soul melts with heaviness, strengthen me by your word and steady my hands for faithful work, in Jesus’ name. Amen."
        },
        {
          "id": "let-the-god-of-suddenly-arise-4",
          "order": 4,
          "title": "Provide What I Need",
          "scriptureReference": "Psalms 145:16",
          "scriptureText": "Thou openest thine hand, and satisfiest the desire of every living thing.",
          "prayer": "Gracious Father, open your hand and satisfy the honest needs before me so I can serve well, in Jesus’ name. Amen."
        },
        {
          "id": "let-the-god-of-suddenly-arise-5",
          "order": 5,
          "title": "Answer and Strengthen",
          "scriptureReference": "Psalms 138:3",
          "scriptureText": "In the day when I cried thou answeredst me, and strengthenedst me with strength in my soul.",
          "prayer": "Thank you, Lord, that when I cried you answered and strengthened my inner life to act with renewed courage, in Jesus’ name. Amen."
        },
        {
          "id": "let-the-god-of-suddenly-arise-6",
          "order": 6,
          "title": "Gird Me for Battle",
          "scriptureReference": "Psalms 18:39",
          "scriptureText": "For thou hast girded me with strength unto the battle: thou hast subdued under me those that rose up against me.",
          "prayer": "Father, gird me with strength for the struggle ahead and help me move obstacles under my feet through your power, in Jesus’ name. Amen."
        },
        {
          "id": "let-the-god-of-suddenly-arise-7",
          "order": 7,
          "title": "Sudden Turnaround",
          "scriptureReference": "Jeremiah 15:8",
          "scriptureText": "Their widows are increased to me above the sand of the seas: I have brought upon them against the mother of the young men a spoiler at noonday: I have caused him to fall upon it suddenly, and terrors upon the city.",
          "prayer": "Lord, bring a sudden turnaround where stubborn resistance has stuck, and let your unexpected favor open a new way, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "treading-upon-serpents-and-scorpions",
      "topicNumber": 62,
      "topicLabel": "Treading Upon Serpents And Scorpions",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "treading-upon-serpents-and-scorpions-1",
          "order": 1,
          "title": "Near in Trouble",
          "scriptureReference": "Lamentations 3:57",
          "scriptureText": "Thou drewest near in the day that I called upon thee: thou saidst, Fear not.",
          "prayer": "Father, thank you for drawing near when I call; steady my heart with courage and clear wisdom for my home, in Jesus’ name. Amen."
        },
        {
          "id": "treading-upon-serpents-and-scorpions-2",
          "order": 2,
          "title": "Freedom To Breathe",
          "scriptureReference": "Psalms 118:5",
          "scriptureText": "I called upon the LORD in distress: the LORD answered me, and set me in a large place.",
          "prayer": "Lord, you set me in a large place; help us live with peace and wise boundaries around our family, in Jesus’ name. Amen."
        },
        {
          "id": "treading-upon-serpents-and-scorpions-3",
          "order": 3,
          "title": "Near to the Truth",
          "scriptureReference": "Psalms 145:18",
          "scriptureText": "The LORD is nigh unto all them that call upon him, to all that call upon him in truth.",
          "prayer": "God, be near to us as we honestly call; grant discernment and steady courage to stand for what is right, in Jesus’ name. Amen."
        },
        {
          "id": "treading-upon-serpents-and-scorpions-4",
          "order": 4,
          "title": "He Hears Our Cry in Prayer",
          "scriptureReference": "Psalms 18:6",
          "scriptureText": "In my distress I called upon the LORD, and cried unto my God: he heard my voice out of his temple, and my cry came before him, even into his ears.",
          "prayer": "Hear my voice, Lord, when trouble presses; answer with practical help and wisdom to protect our home and hearts, in Jesus’ name. Amen."
        },
        {
          "id": "treading-upon-serpents-and-scorpions-5",
          "order": 5,
          "title": "Sovereign Over Storms",
          "scriptureReference": "Psalms 29:10",
          "scriptureText": "The LORD sitteth upon the flood; yea, the LORD sitteth King for ever.",
          "prayer": "King of heaven, you sit over the floods; steady our trust, give brave wisdom to navigate danger around our household, in Jesus’ name. Amen."
        },
        {
          "id": "treading-upon-serpents-and-scorpions-6",
          "order": 6,
          "title": "Let Courage Stand",
          "scriptureReference": "Psalms 31:17",
          "scriptureText": "Let me not be ashamed, O LORD; for I have called upon thee: let the wicked be ashamed, and let them be silent in the grave.",
          "prayer": "Lord, I call to you; do not let shame overwhelm us, grant courage to live rightly and silence harmful schemes, in Jesus’ name. Amen."
        },
        {
          "id": "treading-upon-serpents-and-scorpions-7",
          "order": 7,
          "title": "Patient Inheritance",
          "scriptureReference": "Psalms 37:9",
          "scriptureText": "For evildoers shall be cut off: but those that wait upon the LORD, they shall inherit the earth.",
          "prayer": "Father, help us wait on you with steady hope; teach wise endurance so good will outlast trouble around our home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "i-know-that-my-redeemer-liveth",
      "topicNumber": 63,
      "topicLabel": "I Know That My Redeemer Liveth",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "i-know-that-my-redeemer-liveth-1",
          "order": 1,
          "title": "Everlasting Redeemer",
          "scriptureReference": "Isaiah 63:16",
          "scriptureText": "Doubtless thou art our father, though Abraham be ignorant of us, and Israel acknowledge us not: thou, O LORD, art our father, our redeemer; thy name is from everlasting.",
          "prayer": "Father, you are our everlasting Redeemer; guard our home and calm our hearts with your steady presence, in Jesus’ name. Amen."
        },
        {
          "id": "i-know-that-my-redeemer-liveth-2",
          "order": 2,
          "title": "Compassionate Rescue",
          "scriptureReference": "Isaiah 63:9",
          "scriptureText": "In all their affliction he was afflicted, and the angel of his presence saved them: in his love and in his pity he redeemed them; and he bare them, and carried them all the days of old.",
          "prayer": "Lord, in your compassion you saved and carried your people; protect my family from harm and give rest, in Jesus’ name. Amen."
        },
        {
          "id": "i-know-that-my-redeemer-liveth-3",
          "order": 3,
          "title": "Nurturing Strength",
          "scriptureReference": "Isaiah 60:16",
          "scriptureText": "Thou shalt also suck the milk of the Gentiles, and shalt suck the breast of kings: and thou shalt know that I the LORD am thy Saviour and thy Redeemer, the mighty One of Jacob.",
          "prayer": "God, nourish and strengthen us like a caring father so our home stands secure and hope grows, in Jesus’ name. Amen."
        },
        {
          "id": "i-know-that-my-redeemer-liveth-4",
          "order": 4,
          "title": "Redeeming Shelter",
          "scriptureReference": "Psalms 34:22",
          "scriptureText": "The LORD redeemeth the soul of his servants: and none of them that trust in him shall be desolate.",
          "prayer": "I trust you to redeem and keep my household; let no fear settle where your servants dwell, in Jesus’ name. Amen."
        },
        {
          "id": "i-know-that-my-redeemer-liveth-5",
          "order": 5,
          "title": "Justice for the Afflicted",
          "scriptureReference": "Psalms 140:12",
          "scriptureText": "I know that the LORD will maintain the cause of the afflicted, and the right of the poor.",
          "prayer": "Lord, maintain our cause when trouble rises; vindicate the oppressed and give us wise courage, in Jesus’ name. Amen."
        },
        {
          "id": "i-know-that-my-redeemer-liveth-6",
          "order": 6,
          "title": "Rooted Trust",
          "scriptureReference": "Proverbs 22:19",
          "scriptureText": "That thy trust may be in the LORD, I have made known to thee this day, even to thee.",
          "prayer": "Teach us to place our trust fully in you so we stand firm at home and refuse anxiety, in Jesus’ name. Amen."
        },
        {
          "id": "i-know-that-my-redeemer-liveth-7",
          "order": 7,
          "title": "Shepherd-King",
          "scriptureReference": "Psalms 100:3",
          "scriptureText": "Know ye that the LORD he is God: it is he that hath made us, and not we ourselves; we are his people, and the sheep of his pasture.",
          "prayer": "You are our God and Shepherd; watch over our lives and household, letting us rest secure in you, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-from-foundational-pollution",
      "topicNumber": 64,
      "topicLabel": "Deliverance From Foundational Pollution",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "deliverance-from-foundational-pollution-1",
          "order": 1,
          "title": "Clean Heart Please",
          "scriptureReference": "Psalms 51:7",
          "scriptureText": "Purge me with hyssop, and I shall be clean: wash me, and I shall be whiter than snow.",
          "prayer": "Lord, purge me and wash away the stains of my failures so I might stand pure before you, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-pollution-2",
          "order": 2,
          "title": "Guard My Heart",
          "scriptureReference": "Psalms 141:4",
          "scriptureText": "Incline not my heart to any evil thing, to practise wicked works with men that work iniquity: and let me not eat of their dainties.",
          "prayer": "Father, do not let my heart turn toward evil or join in the ways of those who practice wickedness, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-pollution-3",
          "order": 3,
          "title": "Grace Restores",
          "scriptureReference": "Romans 3:24",
          "scriptureText": "Being justified freely by his grace through the redemption that is in Christ Jesus:",
          "prayer": "Thank you, Jesus, for justifying me freely by your grace and freeing me from guilt so I may walk clean, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-pollution-4",
          "order": 4,
          "title": "Prove My Heart",
          "scriptureReference": "Psalms 17:3",
          "scriptureText": "Thou hast proved mine heart; thou hast visited me in the night; thou hast tried me, and shalt find nothing; I am purposed that my mouth shall not transgress.",
          "prayer": "Search and test my heart at night, Lord; expose anything impure and uphold my resolve not to transgress, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-pollution-5",
          "order": 5,
          "title": "Silence Falsehood",
          "scriptureReference": "Psalms 31:18",
          "scriptureText": "Let the lying lips be put to silence; which speak grievous things proudly and contemptuously against the righteous.",
          "prayer": "Lord, shut the proud mouths that slander and speak contempt, and protect the righteous from their lies, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-pollution-6",
          "order": 6,
          "title": "Lift My Head",
          "scriptureReference": "Psalms 40:12",
          "scriptureText": "For innumerable evils have compassed me about: mine iniquities have taken hold upon me, so that I am not able to look up; they are more than the hairs of mine head: therefore my heart faileth me.",
          "prayer": "When my iniquities surround me and my heart grows faint, lift my eyes and renew my strength to stand, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-foundational-pollution-7",
          "order": 7,
          "title": "Keep Us Pure",
          "scriptureReference": "Romans 14:20",
          "scriptureText": "For meat destroy not the work of God. All things indeed are pure; but it is evil for that man who eateth with offence.",
          "prayer": "Help me not to destroy your work by causing offense; let what is pure guide my actions toward others, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "defeating-satanic-reinforcement",
      "topicNumber": 65,
      "topicLabel": "Defeating Satanic Reinforcement",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "defeating-satanic-reinforcement-1",
          "order": 1,
          "title": "Avoid Bad Counsel",
          "scriptureReference": "Psalms 1:1",
          "scriptureText": "Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.",
          "prayer": "Lord, grant me wisdom to refuse ungodly counsel and to walk in your truth and good company, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-reinforcement-2",
          "order": 2,
          "title": "Seek Understanding",
          "scriptureReference": "Psalms 119:169",
          "scriptureText": "Let my cry come near before thee, O LORD: give me understanding according to thy word.",
          "prayer": "Father, bring my cries near and give clear understanding from your Word so I act rightly and not in fear, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-reinforcement-3",
          "order": 3,
          "title": "Put On Strength",
          "scriptureReference": "Isaiah 52:1",
          "scriptureText": "Awake, awake; put on thy strength, O Zion; put on thy beautiful garments, O Jerusalem, the holy city: for henceforth there shall no more come into thee the uncircumcised and the unclean.",
          "prayer": "God, help me awake and put on your strength so I stand firm against what would weaken or defile me, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-reinforcement-4",
          "order": 4,
          "title": "Stand Firm Always",
          "scriptureReference": "Psalms 111:8",
          "scriptureText": "They stand fast for ever and ever, and are done in truth and uprightness.",
          "prayer": "Lord, uphold me with your truth so I stand fast in uprightness when trials press and hope grows faint, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-reinforcement-5",
          "order": 5,
          "title": "Courageous Faith",
          "scriptureReference": "Matthew 21:21",
          "scriptureText": "Jesus answered and said unto them, Verily I say unto you, If ye have faith, and doubt not, ye shall not only do this which is done to the fig tree, but also if ye shall say unto this mountain, Be thou removed, and be thou cast into the sea; it shall be done.",
          "prayer": "Jesus, increase my faith to speak to stubborn obstacles and to move forward with obedient, expectant action, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-reinforcement-6",
          "order": 6,
          "title": "Wise Boundaries in Prayer",
          "scriptureReference": "Proverbs 25:19",
          "scriptureText": "Confidence in an unfaithful man in time of trouble is like a broken tooth, and a foot out of joint.",
          "prayer": "Father, protect me from trusting the unfaithful and give discernment to set healthy boundaries for my restoration, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-satanic-reinforcement-7",
          "order": 7,
          "title": "Faithful Endurance",
          "scriptureReference": "Proverbs 28:20",
          "scriptureText": "A faithful man shall abound with blessings: but he that maketh haste to be rich shall not be innocent.",
          "prayer": "Lord, make me faithful and steadfast so blessings of perseverance follow as I continue in faithful, obedient effort, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "bringing-the-strongman-to-open-shame",
      "topicNumber": 66,
      "topicLabel": "Bringing The Strongman to Open Shame",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "bringing-the-strongman-to-open-shame-1",
          "order": 1,
          "title": "Bind the Stronghold",
          "scriptureReference": "Mark 3:27",
          "scriptureText": "No man can enter into a strong man’s house, and spoil his goods, except he will first bind the strong man; and then he will spoil his house.",
          "prayer": "Lord, bind the strongman that has troubled our home, grant gentle victory and wise freedom for our hearts, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-the-strongman-to-open-shame-2",
          "order": 2,
          "title": "Rescue from Destruction",
          "scriptureReference": "Psalms 35:17",
          "scriptureText": "Lord, how long wilt thou look on? rescue my soul from their destructions, my darling from the lions.",
          "prayer": "Father, rescue my soul from the destructions that surround me and protect my loved ones with steady peace, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-the-strongman-to-open-shame-3",
          "order": 3,
          "title": "Prayer with Tears",
          "scriptureReference": "Hebrews 5:7",
          "scriptureText": "Who in the days of his flesh, when he had offered up prayers and supplications with strong crying and tears unto him that was able to save him from death, and was heard in that he feared;",
          "prayer": "God, hear our strong crying and tears as we plead for salvation and deliverance, shaping us in humble dependence, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-the-strongman-to-open-shame-4",
          "order": 4,
          "title": "Strong City of Hope",
          "scriptureReference": "Isaiah 26:1",
          "scriptureText": "In that day shall this song be sung in the land of Judah; We have a strong city; salvation will God appoint for walls and bulwarks.",
          "prayer": "Lord, be our strong city and appoint salvation for the walls of our homes, grant courage and wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-the-strongman-to-open-shame-5",
          "order": 5,
          "title": "Look and Be Lightened",
          "scriptureReference": "Psalms 34:5",
          "scriptureText": "They looked unto him, and were lightened: and their faces were not ashamed.",
          "prayer": "Help us to look unto you so our faces are lightened and we stand without shame amid trials, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-the-strongman-to-open-shame-6",
          "order": 6,
          "title": "Gentle Strength",
          "scriptureReference": "Isaiah 42:3",
          "scriptureText": "A bruised reed shall he not break, and the smoking flax shall he not quench: he shall bring forth judgment unto truth.",
          "prayer": "Teach us your gentle justice; do not break our bruised reeds but restore truth and steady hearts for service, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-the-strongman-to-open-shame-7",
          "order": 7,
          "title": "Hope Beyond Death",
          "scriptureReference": "Isaiah 25:8",
          "scriptureText": "He will swallow up death in victory; and the Lord GOD will wipe away tears from off all faces; and the rebuke of his people shall he take away from off all the earth: for the LORD hath spoken it.",
          "prayer": "We trust you to swallow up death, wipe away our tears, and remove rebuke, bringing freedom and lasting comfort, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "open-heavens",
      "topicNumber": 67,
      "topicLabel": "Open Heavens",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "open-heavens-1",
          "order": 1,
          "title": "Eyes of Heaven",
          "scriptureReference": "Psalms 102:19",
          "scriptureText": "For he hath looked down from the height of his sanctuary; from heaven did the LORD behold the earth;",
          "prayer": "Lord, look down from Your holy sanctuary and guard our home and life with tender care and peace, in Jesus’ name. Amen."
        },
        {
          "id": "open-heavens-2",
          "order": 2,
          "title": "Come Down, LORD",
          "scriptureReference": "Psalms 144:5",
          "scriptureText": "Bow thy heavens, O LORD, and come down: touch the mountains, and they shall smoke.",
          "prayer": "Bow your heavens and come down, Lord; fill our household with your presence and drive away confusion, in Jesus’ name. Amen."
        },
        {
          "id": "open-heavens-3",
          "order": 3,
          "title": "Visit This Vine",
          "scriptureReference": "Psalms 80:14",
          "scriptureText": "Return, we beseech thee, O God of hosts: look down from heaven, and behold, and visit this vine;",
          "prayer": "Return and look down, God of hosts; visit our family like a vine and restore strength and peace, in Jesus’ name. Amen."
        },
        {
          "id": "open-heavens-4",
          "order": 4,
          "title": "Seated with Christ",
          "scriptureReference": "Ephesians 1:20",
          "scriptureText": "Which he wrought in Christ, when he raised him from the dead, and set him at his own right hand in the heavenly places,",
          "prayer": "Because Christ reigns in heavenly places, help us stand firm in him with wisdom and courage amid trials, in Jesus’ name. Amen."
        },
        {
          "id": "open-heavens-5",
          "order": 5,
          "title": "Wisdom Revealed",
          "scriptureReference": "Ephesians 3:10",
          "scriptureText": "To the intent that now unto the principalities and powers in heavenly places might be known by the church the manifold wisdom of God,",
          "prayer": "Make your manifold wisdom known through us to unseen powers, granting clarity and boldness to protect our home, in Jesus’ name. Amen."
        },
        {
          "id": "open-heavens-6",
          "order": 6,
          "title": "By Your Word",
          "scriptureReference": "Psalms 33:6",
          "scriptureText": "By the word of the LORD were the heavens made; and all the host of them by the breath of his mouth.",
          "prayer": "By your powerful word that formed the heavens, speak protection over our lives and walls, renewing safety and hope, in Jesus’ name. Amen."
        },
        {
          "id": "open-heavens-7",
          "order": 7,
          "title": "Steady Our Hearts",
          "scriptureReference": "Luke 21:26",
          "scriptureText": "Men’s hearts failing them for fear, and for looking after those things which are coming on the earth: for the powers of heaven shall be shaken.",
          "prayer": "When others are shaken, steady our hearts, Lord; grant calm trust, courage, and clear sight to walk faithfully, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "living-the-mountain-top-life",
      "topicNumber": 68,
      "topicLabel": "Living The Mountain Top Life",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "living-the-mountain-top-life-1",
          "order": 1,
          "title": "Trust to Inherit",
          "scriptureReference": "Isaiah 57:13",
          "scriptureText": "When thou criest, let thy companies deliver thee; but the wind shall carry them all away; vanity shall take them: but he that putteth his trust in me shall possess the land, and shall inherit my holy mountain;",
          "prayer": "Lord, I put my trust in you to guard my home and help me possess peace on your holy ground, in Jesus’ name. Amen."
        },
        {
          "id": "living-the-mountain-top-life-2",
          "order": 2,
          "title": "Encircled by God",
          "scriptureReference": "Psalms 125:2",
          "scriptureText": "As the mountains are round about Jerusalem, so the LORD is round about his people from henceforth even for ever.",
          "prayer": "Surround us, Lord, like your mountains around the city, keep our household safe and steady through every season, in Jesus’ name. Amen."
        },
        {
          "id": "living-the-mountain-top-life-3",
          "order": 3,
          "title": "Desire to Dwell",
          "scriptureReference": "Psalms 27:4",
          "scriptureText": "One thing have I desired of the LORD, that will I seek after; that I may dwell in the house of the LORD all the days of my life, to behold the beauty of the LORD, and to enquire in his temple.",
          "prayer": "Father, let my heart seek your presence daily so my home reflects your beauty and wisdom, granting courage to stand, in Jesus’ name. Amen."
        },
        {
          "id": "living-the-mountain-top-life-4",
          "order": 4,
          "title": "Day and Night Song",
          "scriptureReference": "Psalms 42:8",
          "scriptureText": "Yet the LORD will command his lovingkindness in the day time, and in the night his song shall be with me, and my prayer unto the God of my life.",
          "prayer": "God, command your lovingkindness over our lives; let your song steady our hearts and guard our household always, in Jesus’ name. Amen."
        },
        {
          "id": "living-the-mountain-top-life-5",
          "order": 5,
          "title": "Everlasting Refuge",
          "scriptureReference": "Psalms 90:2",
          "scriptureText": "Before the mountains were brought forth, or ever thou hadst formed the earth and the world, even from everlasting to everlasting, thou art God.",
          "prayer": "Everlasting God, who was before the mountains, be our shelter and stronghold, teach us wisdom to stand without fear, in Jesus’ name. Amen."
        },
        {
          "id": "living-the-mountain-top-life-6",
          "order": 6,
          "title": "Faithful Courage",
          "scriptureReference": "Revelation 2:10",
          "scriptureText": "Fear none of those things which thou shalt suffer: behold, the devil shall cast some of you into prison, that ye may be tried; and ye shall have tribulation ten days: be thou faithful unto death, and I will give thee a crown of life.",
          "prayer": "Help me, Lord, to face trials without fear, remain faithful under pressure, and hold steady to your promised hope, in Jesus’ name. Amen."
        },
        {
          "id": "living-the-mountain-top-life-7",
          "order": 7,
          "title": "Christ Living Within",
          "scriptureReference": "Galatians 2:20",
          "scriptureText": "I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me: and the life which I now live in the flesh I live by the faith of the Son of God, who loved me, and gave himself for me.",
          "prayer": "By faith I surrender daily so Christ lives in me, giving strength, wisdom, and protection for my family and home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-to-prosper",
      "topicNumber": 69,
      "topicLabel": "Power to Prosper",
      "category": "Work & provision",
      "points": [
        {
          "id": "power-to-prosper-1",
          "order": 1,
          "title": "God-given Work",
          "scriptureReference": "Ephesians 2:10",
          "scriptureText": "For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.",
          "prayer": "Lord, help me walk in the good work you prepared, giving diligence and faithfulness to honor you each day, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-prosper-2",
          "order": 2,
          "title": "Wise Stewardship in Prayer",
          "scriptureReference": "Proverbs 17:8",
          "scriptureText": "A gift is as a precious stone in the eyes of him that hath it: whithersoever it turneth, it prospereth.",
          "prayer": "Father, teach me to value and steward every gift and resource wisely so it may prosper for others and you, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-prosper-3",
          "order": 3,
          "title": "Seeking God’s Path",
          "scriptureReference": "Romans 1:10",
          "scriptureText": "Making request, if by any means now at length I might have a prosperous journey by the will of God to come unto you.",
          "prayer": "God, guide my plans and grant a prosperous path by your will so I can serve others faithfully, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-prosper-4",
          "order": 4,
          "title": "Peace and Prosperity",
          "scriptureReference": "Psalms 122:6",
          "scriptureText": "Pray for the peace of Jerusalem: they shall prosper that love thee.",
          "prayer": "Lord, I pray for peace in my work and neighborhood that those who love you may prosper and rest, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-prosper-5",
          "order": 5,
          "title": "Growth in Wisdom",
          "scriptureReference": "Colossians 1:28",
          "scriptureText": "Whom we preach, warning every man, and teaching every man in all wisdom; that we may present every man perfect in Christ Jesus:",
          "prayer": "Heavenly Father, grant me wisdom for study and teaching so I can grow and help others mature in you, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-prosper-6",
          "order": 6,
          "title": "Validated Labor",
          "scriptureReference": "Revelation 2:2",
          "scriptureText": "I know thy works, and thy labour, and thy patience, and how thou canst not bear them which are evil: and thou hast tried them which say they are apostles, and are not, and hast found them liars:",
          "prayer": "Lord, know my work and patience, refine my efforts, and help me persist with integrity amid testing, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-prosper-7",
          "order": 7,
          "title": "Put On Light",
          "scriptureReference": "Romans 13:12",
          "scriptureText": "The night is far spent, the day is at hand: let us therefore cast off the works of darkness, and let us put on the armour of light.",
          "prayer": "Father, help me cast off lazy or harmful habits and put on diligence and honesty in every task today, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "enough-is-enough",
      "topicNumber": 70,
      "topicLabel": "Enough Is Enough",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "enough-is-enough-1",
          "order": 1,
          "title": "Quiet Presence",
          "scriptureReference": "Isaiah 43:5",
          "scriptureText": "Fear not: for I am with thee: I will bring thy seed from the east, and gather thee from the west;",
          "prayer": "Father, remind me you are with me and bring my family safely from all places, calming our hearts, in Jesus’ name. Amen."
        },
        {
          "id": "enough-is-enough-2",
          "order": 2,
          "title": "Do Not Fear",
          "scriptureReference": "Isaiah 8:12",
          "scriptureText": "Say ye not, A confederacy, to all them to whom this people shall say, A confederacy; neither fear ye their fear, nor be afraid.",
          "prayer": "Lord, help us not to imitate others’ fears but to trust your guidance and stand firm at home, in Jesus’ name. Amen."
        },
        {
          "id": "enough-is-enough-3",
          "order": 3,
          "title": "Shelter Promise",
          "scriptureReference": "Isaiah 37:35",
          "scriptureText": "For I will defend this city to save it for mine own sake, and for my servant David’s sake.",
          "prayer": "God, keep our household under your defense and save our lives for your mercy and covenant, in Jesus’ name. Amen."
        },
        {
          "id": "enough-is-enough-4",
          "order": 4,
          "title": "Courage Among Neighbors",
          "scriptureReference": "Isaiah 41:6",
          "scriptureText": "They helped every one his neighbour; and every one said to his brother, Be of good courage.",
          "prayer": "Father, inspire neighbors to help and give courage to us as we face challenges with wise action, in Jesus’ name. Amen."
        },
        {
          "id": "enough-is-enough-5",
          "order": 5,
          "title": "Mighty to Save",
          "scriptureReference": "Isaiah 63:1",
          "scriptureText": "Who is this that cometh from Edom, with dyed garments from Bozrah? this that is glorious in his apparel, travelling in the greatness of his strength? I that speak in righteousness, mighty to save.",
          "prayer": "Lord Jesus, come in your strength, bring rescue to our home, and make your righteousness our protection, in Jesus’ name. Amen."
        },
        {
          "id": "enough-is-enough-6",
          "order": 6,
          "title": "Faith in Deed",
          "scriptureReference": "James 2:14",
          "scriptureText": "What doth it profit, my brethren, though a man say he hath faith, and have not works? can faith save him?",
          "prayer": "Help me show saving faith through wise deeds that protect my family and stand against repeated trouble, in Jesus’ name. Amen."
        },
        {
          "id": "enough-is-enough-7",
          "order": 7,
          "title": "Deliver Us",
          "scriptureReference": "Isaiah 33:14",
          "scriptureText": "The sinners in Zion are afraid; fearfulness hath surprised the hypocrites. Who among us shall dwell with the devouring fire? who among us shall dwell with everlasting burnings?",
          "prayer": "Father, when fear comes, deliver us from things that devour peace and give us holy boldness to endure, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "honey-out-of-the-rock",
      "topicNumber": 71,
      "topicLabel": "Honey Out of The Rock",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "honey-out-of-the-rock-1",
          "order": 1,
          "title": "Cry to the Rock",
          "scriptureReference": "Psalms 28:1",
          "scriptureText": "Unto thee will I cry, O LORD my rock; be not silent to me: lest, if thou be silent to me, I become like them that go down into the pit.",
          "prayer": "Lord, I cry to you as my rock; lift this stubborn burden and make a way forward for me in Jesus’ name. Amen."
        },
        {
          "id": "honey-out-of-the-rock-2",
          "order": 2,
          "title": "Honey From the Rock",
          "scriptureReference": "Psalms 81:16",
          "scriptureText": "He should have fed them also with the finest of the wheat: and with honey out of the rock should I have satisfied thee.",
          "prayer": "Father, bring unexpected provision and sweet restoration like honey from the rock as I obey and work with you in Jesus’ name. Amen."
        },
        {
          "id": "honey-out-of-the-rock-3",
          "order": 3,
          "title": "Renew Our Joy",
          "scriptureReference": "Psalms 85:6",
          "scriptureText": "Wilt thou not revive us again: that thy people may rejoice in thee?",
          "prayer": "God, revive us again and restore our joy so we can move forward in faithful, obedient steps with courage in Jesus’ name. Amen."
        },
        {
          "id": "honey-out-of-the-rock-4",
          "order": 4,
          "title": "Strengthen My Arm",
          "scriptureReference": "Psalms 89:21",
          "scriptureText": "With whom my hand shall be established: mine arm also shall strengthen him.",
          "prayer": "Lord, establish your hand upon me and strengthen my arm to overcome this obstacle as I take faithful action with you in Jesus’ name. Amen."
        },
        {
          "id": "honey-out-of-the-rock-5",
          "order": 5,
          "title": "Satisfy With Mercy",
          "scriptureReference": "Psalms 90:14",
          "scriptureText": "O satisfy us early with thy mercy; that we may rejoice and be glad all our days.",
          "prayer": "Early each day, satisfy us with your mercy so hope rises and steady work yields restoration and progress, Lord, in Jesus’ name. Amen."
        },
        {
          "id": "honey-out-of-the-rock-6",
          "order": 6,
          "title": "Justice That Guides",
          "scriptureReference": "Psalms 89:14",
          "scriptureText": "Justice and judgment are the habitation of thy throne: mercy and truth shall go before thy face.",
          "prayer": "Righteous King, let your justice and judgment guide my decisions so fairness and wise action remove what blocks my path in Jesus’ name. Amen."
        },
        {
          "id": "honey-out-of-the-rock-7",
          "order": 7,
          "title": "Watchful Strength",
          "scriptureReference": "Revelation 3:2",
          "scriptureText": "Be watchful, and strengthen the things which remain, that are ready to die: for I have not found thy works perfect before God.",
          "prayer": "Lord, help me be watchful and strengthen what remains, giving me discipline to complete necessary work and begin again in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "paralysing-evil-hands",
      "topicNumber": 72,
      "topicLabel": "Paralysing Evil Hands",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "paralysing-evil-hands-1",
          "order": 1,
          "title": "Nation's Sovereign King",
          "scriptureReference": "Jeremiah 10:7",
          "scriptureText": "Who would not fear thee, O King of nations? for to thee doth it appertain: forasmuch as among all the wise men of the nations, and in all their kingdoms, there is none like unto thee.",
          "prayer": "Father, you alone are the King of nations; guard our home under your unmatched wisdom and care, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-evil-hands-2",
          "order": 2,
          "title": "Hope in Trouble",
          "scriptureReference": "Jeremiah 14:8",
          "scriptureText": "O the hope of Israel, the saviour thereof in time of trouble, why shouldest thou be as a stranger in the land, and as a wayfaring man that turneth aside to tarry for a night?",
          "prayer": "Lord, you are Israel's hope and my help in hard seasons; stay near our family and shelter us, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-evil-hands-3",
          "order": 3,
          "title": "Christ Appearing For Us",
          "scriptureReference": "Hebrews 9:24",
          "scriptureText": "For Christ is not entered into the holy places made with hands, which are the figures of the true; but into heaven itself, now to appear in the presence of God for us:",
          "prayer": "Thank you, Jesus, for entering heaven to stand in our defense; let your presence protect our home today, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-evil-hands-4",
          "order": 4,
          "title": "One Lawgiver",
          "scriptureReference": "James 4:12",
          "scriptureText": "There is one lawgiver, who is able to save and to destroy: who art thou that judgest another?",
          "prayer": "Father, you alone are lawgiver and judge; teach us humility and send your saving power over our household, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-evil-hands-5",
          "order": 5,
          "title": "Scatter Their Plans",
          "scriptureReference": "Jeremiah 18:17",
          "scriptureText": "I will scatter them as with an east wind before the enemy; I will shew them the back, and not the face, in the day of their calamity.",
          "prayer": "Lord, turn away those who would harm us; scatter their plots like an east wind and keep us safe, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-evil-hands-6",
          "order": 6,
          "title": "Restored Care",
          "scriptureReference": "Jeremiah 33:13",
          "scriptureText": "In the cities of the mountains, in the cities of the vale, and in the cities of the south, and in the land of Benjamin, and in the places about Jerusalem, and in the cities of Judah, shall the flocks pass again under the hands of him that telleth them, saith the LORD.",
          "prayer": "Good Shepherd, tend our household as your flocks; bring restoration and calm where fear has disturbed our peace, in Jesus’ name. Amen."
        },
        {
          "id": "paralysing-evil-hands-7",
          "order": 7,
          "title": "Guard Against Slander",
          "scriptureReference": "Jeremiah 20:10",
          "scriptureText": "For I heard the defaming of many, fear on every side. Report, say they, and we will report it. All my familiars watched for my halting, saying, Peradventure he will be enticed, and we shall prevail against him, and we shall take our revenge on him.",
          "prayer": "Sovereign God, when people watch for our failing, hide us beneath your protection and turn their schemes to silence, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "success-in-competition",
      "topicNumber": 73,
      "topicLabel": "Success in Competition",
      "category": "Work & provision",
      "points": [
        {
          "id": "success-in-competition-1",
          "order": 1,
          "title": "Enable diligent work",
          "scriptureReference": "Hebrews 13:21",
          "scriptureText": "Make you perfect in every good work to do his will, working in you that which is wellpleasing in his sight, through Jesus Christ; to whom be glory for ever and ever. Amen.",
          "prayer": "Lord, make me thorough and faithful so I can do every good work you want, pleasing you through Christ, in Jesus’ name. Amen."
        },
        {
          "id": "success-in-competition-2",
          "order": 2,
          "title": "Serve with clear conscience",
          "scriptureReference": "Hebrews 9:14",
          "scriptureText": "How much more shall the blood of Christ, who through the eternal Spirit offered himself without spot to God, purge your conscience from dead works to serve the living God?",
          "prayer": "Father, cleanse my heart from dead habits so I can serve you with honesty, energy, and glad obedience, in Jesus’ name. Amen."
        },
        {
          "id": "success-in-competition-3",
          "order": 3,
          "title": "Faith that works",
          "scriptureReference": "Galatians 5:6",
          "scriptureText": "For in Jesus Christ neither circumcision availeth any thing, nor uncircumcision; but faith which worketh by love.",
          "prayer": "Help my faith to show itself through loving work and steady effort so others benefit from what I do, in Jesus’ name. Amen."
        },
        {
          "id": "success-in-competition-4",
          "order": 4,
          "title": "See God's guiding hand",
          "scriptureReference": "Isaiah 41:20",
          "scriptureText": "That they may see, and know, and consider, and understand together, that the hand of the LORD hath done this, and the Holy One of Israel hath created it.",
          "prayer": "Open my eyes to see your hand in my tasks so I can learn, adapt, and give you thanks for provision, in Jesus’ name. Amen."
        },
        {
          "id": "success-in-competition-5",
          "order": 5,
          "title": "Work directed in truth",
          "scriptureReference": "Isaiah 61:8",
          "scriptureText": "For I the LORD love judgment, I hate robbery for burnt offering; and I will direct their work in truth, and I will make an everlasting covenant with them.",
          "prayer": "Direct my work in truth and keep me honest with money and effort so I honor the covenant you make, in Jesus’ name. Amen."
        },
        {
          "id": "success-in-competition-6",
          "order": 6,
          "title": "Trust his provision",
          "scriptureReference": "Hebrews 11:40",
          "scriptureText": "God having provided some better thing for us, that they without us should not be made perfect.",
          "prayer": "Help me trust your better provision and patient timing as I work hard and wait for outcomes with wise hope, in Jesus’ name. Amen."
        },
        {
          "id": "success-in-competition-7",
          "order": 7,
          "title": "Steady under his purposes",
          "scriptureReference": "Isaiah 14:27",
          "scriptureText": "For the LORD of hosts hath purposed, and who shall disannul it? and his hand is stretched out, and who shall turn it back?",
          "prayer": "Remind me that your purpose will not be overthrown, and give me steady courage to compete fairly and wisely, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-to-retain",
      "topicNumber": 74,
      "topicLabel": "Power to Retain",
      "category": "Work & provision",
      "points": [
        {
          "id": "power-to-retain-1",
          "order": 1,
          "title": "Clear Wisdom Request",
          "scriptureReference": "James 1:5",
          "scriptureText": "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
          "prayer": "Lord, I need your generous wisdom to make honest choices at work and with money; please guide me today, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-retain-2",
          "order": 2,
          "title": "Faith Shown in Work",
          "scriptureReference": "James 2:21",
          "scriptureText": "Was not Abraham our father justified by works, when he had offered Isaac his son upon the altar?",
          "prayer": "Father, help my faith show through steady, faithful work so my hands build and honor you each day, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-retain-3",
          "order": 3,
          "title": "Shaped for Purpose",
          "scriptureReference": "Jeremiah 18:6",
          "scriptureText": "O house of Israel, cannot I do with you as this potter? saith the LORD. Behold, as the clay is in the potter’s hand, so are ye in mine hand, O house of Israel.",
          "prayer": "Creator, mold my efforts like clay in your hands so I learn, improve, and serve responsibly at work, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-retain-4",
          "order": 4,
          "title": "Redeemed Provision",
          "scriptureReference": "Jeremiah 31:11",
          "scriptureText": "For the LORD hath redeemed Jacob, and ransomed him from the hand of him that was stronger than he.",
          "prayer": "Redeemer, you have ransomed and cared for your people; please provide steady work and daily needs for my family, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-retain-5",
          "order": 5,
          "title": "Bread for Today",
          "scriptureReference": "Jeremiah 38:9",
          "scriptureText": "My lord the king, these men have done evil in all that they have done to Jeremiah the prophet, whom they have cast into the dungeon; and he is like to die for hunger in the place where he is: for there is no more bread in the city.",
          "prayer": "Lord, when resources run low, open doors of honest work and bring bread so we do not go wanting, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-retain-6",
          "order": 6,
          "title": "Seek the LORD Together",
          "scriptureReference": "Jeremiah 21:2",
          "scriptureText": "Enquire, I pray thee, of the LORD for us; for Nebuchadrezzar king of Babylon maketh war against us; if so be that the LORD will deal with us according to all his wondrous works, that he may go up from us.",
          "prayer": "God, we inquire of you for help with these challenges; please move on our behalf and grant practical favor, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-retain-7",
          "order": 7,
          "title": "Strong-Hand Guidance",
          "scriptureReference": "Isaiah 8:11",
          "scriptureText": "For the LORD spake thus to me with a strong hand, and instructed me that I should not walk in the way of this people, saying,",
          "prayer": "Holy God, by your strong hand instruct me away from unwise paths and keep my work honest and steady, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "i-shall-not-be-moved",
      "topicNumber": 75,
      "topicLabel": "I Shall Not Be Moved",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "i-shall-not-be-moved-1",
          "order": 1,
          "title": "Firm Trust",
          "scriptureReference": "Psalms 125:1",
          "scriptureText": "They that trust in the LORD shall be as mount Zion, which cannot be removed, but abideth for ever.",
          "prayer": "Lord, help us trust you like Mount Zion—steady and unmoved amid change, strengthen our roots in you, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-not-be-moved-2",
          "order": 2,
          "title": "Keeper of Steps",
          "scriptureReference": "Psalms 121:3",
          "scriptureText": "He will not suffer thy foot to be moved: he that keepeth thee will not slumber.",
          "prayer": "Father, thank you that you will not suffer our foot to be moved; guard our steps and watch over our homes, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-not-be-moved-3",
          "order": 3,
          "title": "Commitment and Hope",
          "scriptureReference": "Psalms 37:5",
          "scriptureText": "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
          "prayer": "Sovereign God, teach us to commit our ways to you and trust you to guide practical decisions with wisdom and perseverance, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-not-be-moved-4",
          "order": 4,
          "title": "Strength Each Morning",
          "scriptureReference": "Isaiah 33:2",
          "scriptureText": "O LORD, be gracious unto us; we have waited for thee: be thou their arm every morning, our salvation also in the time of trouble.",
          "prayer": "O Lord, be our gracious arm each morning; supply courage and deliverance during pressures and sudden troubles, sustain our household, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-not-be-moved-5",
          "order": 5,
          "title": "Steadfast Peace",
          "scriptureReference": "Isaiah 26:3",
          "scriptureText": "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
          "prayer": "Lord, keep our minds stayed on you so we may know your perfect peace and patience through transition and waiting, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-not-be-moved-6",
          "order": 6,
          "title": "Everlasting Stability",
          "scriptureReference": "Psalms 112:6",
          "scriptureText": "Surely he shall not be moved for ever: the righteous shall be in everlasting remembrance.",
          "prayer": "God, let us live righteously so we are not moved, and grant lasting remembrance and confidence in your unchanging character, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-not-be-moved-7",
          "order": 7,
          "title": "Saving Right Hand",
          "scriptureReference": "Psalms 17:7",
          "scriptureText": "Shew thy marvellous lovingkindness, O thou that savest by thy right hand them which put their trust in thee from those that rise up against them.",
          "prayer": "Show your marvellous lovingkindness, Lord; save and protect those who trust you from those rising against them, steady our hearts, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "bringing-forth",
      "topicNumber": 76,
      "topicLabel": "Bringing Forth",
      "category": "Healing & wholeness",
      "points": [
        {
          "id": "bringing-forth-1",
          "order": 1,
          "title": "Simple Faith Request",
          "scriptureReference": "Matthew 8:8",
          "scriptureText": "The centurion answered and said, Lord, I am not worthy that thou shouldest come under my roof: but speak the word only, and my servant shall be healed.",
          "prayer": "Lord, speak the word of healing over my body; I trust your word to bring restoration and care, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-forth-2",
          "order": 2,
          "title": "Daily Preservation",
          "scriptureReference": "Psalms 121:8",
          "scriptureText": "The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.",
          "prayer": "Father, preserve my comings and goings through treatment and recovery; guard every step and give steady rest, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-forth-3",
          "order": 3,
          "title": "Grace and Peace in Prayer",
          "scriptureReference": "Philippians 1:2",
          "scriptureText": "Grace be unto you, and peace, from God our Father, and from the Lord Jesus Christ.",
          "prayer": "God, send your grace and peace into my anxious heart and weary body, comforting me with your presence, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-forth-4",
          "order": 4,
          "title": "Practice Brings Peace",
          "scriptureReference": "Philippians 4:9",
          "scriptureText": "Those things, which ye have both learned, and received, and heard, and seen in me, do: and the God of peace shall be with you.",
          "prayer": "Help me obey what I have learned from you, Lord, so the God of peace will dwell with me now, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-forth-5",
          "order": 5,
          "title": "Strengthen the Tent",
          "scriptureReference": "Isaiah 54:2",
          "scriptureText": "Enlarge the place of thy tent, and let them stretch forth the curtains of thine habitations: spare not, lengthen thy cords, and strengthen thy stakes;",
          "prayer": "Lord, enlarge my heart and strengthen the stakes of my life so I can withstand illness and grow in faith, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-forth-6",
          "order": 6,
          "title": "Joyful Forward Steps",
          "scriptureReference": "Isaiah 55:12",
          "scriptureText": "For ye shall go out with joy, and be led forth with peace: the mountains and the hills shall break forth before you into singing, and all the trees of the field shall clap their hands.",
          "prayer": "Father, lead me out with joy and peace through recovery; let creation's praise remind me of your sustaining hope, in Jesus’ name. Amen."
        },
        {
          "id": "bringing-forth-7",
          "order": 7,
          "title": "Persevere to Harvest",
          "scriptureReference": "Psalms 126:6",
          "scriptureText": "He that goeth forth and weepeth, bearing precious seed, shall doubtless come again with rejoicing, bringing his sheaves with him.",
          "prayer": "God, help me sow care and patience through tears, that I may return with rejoicing and gather renewed strength, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "cutting-off-evil-linkage",
      "topicNumber": 77,
      "topicLabel": "Cutting Off Evil Linkage",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "cutting-off-evil-linkage-1",
          "order": 1,
          "title": "Guard My House",
          "scriptureReference": "Luke 11:24",
          "scriptureText": "When the unclean spirit is gone out of a man, he walketh through dry places, seeking rest; and finding none, he saith, I will return unto my house whence I came out.",
          "prayer": "Lord, keep every unclean influence from returning to my life and home, and grant lasting rest and protection, in Jesus’ name. Amen."
        },
        {
          "id": "cutting-off-evil-linkage-2",
          "order": 2,
          "title": "Resist Presumptuous Sin",
          "scriptureReference": "Psalms 19:13",
          "scriptureText": "Keep back thy servant also from presumptuous sins; let them not have dominion over me: then shall I be upright, and I shall be innocent from the great transgression.",
          "prayer": "Father, help me turn away from presumptuous sins and prevent them gaining dominion, that I may live uprightly before you, in Jesus’ name. Amen."
        },
        {
          "id": "cutting-off-evil-linkage-3",
          "order": 3,
          "title": "Put Off the Flesh",
          "scriptureReference": "Colossians 2:11",
          "scriptureText": "In whom also ye are circumcised with the circumcision made without hands, in putting off the body of the sins of the flesh by the circumcision of Christ:",
          "prayer": "Jesus, by your circumcision without hands, help me put off the sinful flesh and embrace freedom to walk in newness, in Jesus’ name. Amen."
        },
        {
          "id": "cutting-off-evil-linkage-4",
          "order": 4,
          "title": "Walk in the Spirit",
          "scriptureReference": "Galatians 5:16",
          "scriptureText": "This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.",
          "prayer": "Holy Spirit, empower me to walk in you so fleshly desires lose their grip and wise choices grow, in Jesus’ name. Amen."
        },
        {
          "id": "cutting-off-evil-linkage-5",
          "order": 5,
          "title": "Cleanse My Heart",
          "scriptureReference": "Jeremiah 4:14",
          "scriptureText": "O Jerusalem, wash thine heart from wickedness, that thou mayest be saved. How long shall thy vain thoughts lodge within thee?",
          "prayer": "Lord, wash my heart from wickedness, remove vain thoughts, and give a clean conscience that honors you in relationships, in Jesus’ name. Amen."
        },
        {
          "id": "cutting-off-evil-linkage-6",
          "order": 6,
          "title": "Live Worthily",
          "scriptureReference": "Ephesians 4:1",
          "scriptureText": "I therefore, the prisoner of the Lord, beseech you that ye walk worthy of the vocation wherewith ye are called,",
          "prayer": "Gracious God, teach me to walk worthy of my calling with humility, integrity, and wise boundaries in community, in Jesus’ name. Amen."
        },
        {
          "id": "cutting-off-evil-linkage-7",
          "order": 7,
          "title": "Our Holy Intercessor",
          "scriptureReference": "Hebrews 7:26",
          "scriptureText": "For such an high priest became us, who is holy, harmless, undefiled, separate from sinners, and made higher than the heavens;",
          "prayer": "Thank you, Christ, our holy and undefiled high priest, for standing between us and evil and guiding us toward purity, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-from-spirit-of-religion",
      "topicNumber": 78,
      "topicLabel": "Deliverance From Spirit of Religion",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "deliverance-from-spirit-of-religion-1",
          "order": 1,
          "title": "Patient Self-Control",
          "scriptureReference": "Proverbs 16:32",
          "scriptureText": "He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.",
          "prayer": "Lord, grow in me the slow-to-anger, steady self-control that honors you and reflects Christ's grace in my life, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-spirit-of-religion-2",
          "order": 2,
          "title": "Align My Plans",
          "scriptureReference": "Proverbs 21:12",
          "scriptureText": "The righteous man wisely considereth the house of the wicked: but God overthroweth the wicked for their wickedness.",
          "prayer": "Father, help my plans yield to your wiser counsel so my choices stand firm on your purposes, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-spirit-of-religion-3",
          "order": 3,
          "title": "Humble Heart",
          "scriptureReference": "Proverbs 28:25",
          "scriptureText": "He that is of a proud heart stirreth up strife: but he that putteth his trust in the LORD shall be made fat.",
          "prayer": "Teach me humility that I may be upheld in honor only by your lifting, not by my pride or efforts, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-spirit-of-religion-4",
          "order": 4,
          "title": "Heart Prepared",
          "scriptureReference": "Psalms 10:11",
          "scriptureText": "He hath said in his heart, God hath forgotten: he hideth his face; he will never see it.",
          "prayer": "Lord, hear the quiet desire of my humble heart and prepare it to receive your will and guidance, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-spirit-of-religion-5",
          "order": 5,
          "title": "Quicken Me",
          "scriptureReference": "Psalms 105:19",
          "scriptureText": "Until the time that his word came: the word of the LORD tried him.",
          "prayer": "When I am weighed down, quicken me by your Word so I rise renewed and disciplined in seeking you, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-spirit-of-religion-6",
          "order": 6,
          "title": "Pure Words",
          "scriptureReference": "Psalms 107:11",
          "scriptureText": "Because they rebelled against the words of God, and contemned the counsel of the most High:",
          "prayer": "Help me treasure your pure, tested words as life-giving truth that shapes my character and guides daily choices, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-spirit-of-religion-7",
          "order": 7,
          "title": "Guard My Heart in Prayer",
          "scriptureReference": "Psalms 11:7",
          "scriptureText": "For the righteous LORD loveth righteousness; his countenance doth behold the upright.",
          "prayer": "Give me strength to rule my spirit and repair broken walls of self-control, cultivating steadiness in prayer and Scripture, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "for-supernatural-breakthroughs",
      "topicNumber": 79,
      "topicLabel": "For Supernatural Breakthroughs",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "for-supernatural-breakthroughs-1",
          "order": 1,
          "title": "Believing Against Odds",
          "scriptureReference": "Romans 11:30",
          "scriptureText": "For as ye in times past have not believed God, yet have now obtained mercy through their unbelief:",
          "prayer": "Lord, give me steadfast faith to believe beyond visible circumstances and act faithfully toward the breakthrough I need, in Jesus’ name. Amen."
        },
        {
          "id": "for-supernatural-breakthroughs-2",
          "order": 2,
          "title": "Anchored Hope",
          "scriptureReference": "Romans 4:18",
          "scriptureText": "Who against hope believed in hope, that he might become the father of many nations, according to that which was spoken, So shall thy seed be.",
          "prayer": "Father, anchor my hope so my soul stays steady while I pursue practical steps toward restoration and renewed progress, in Jesus’ name. Amen."
        },
        {
          "id": "for-supernatural-breakthroughs-3",
          "order": 3,
          "title": "Blessing by Faith",
          "scriptureReference": "Romans 9:5",
          "scriptureText": "Whose are the fathers, and of whom as concerning the flesh Christ came, who is over all, God blessed for ever. Amen.",
          "prayer": "Lord, help me speak and act with faith-filled blessing over coming seasons, opening doors that seemed closed, in Jesus’ name. Amen."
        },
        {
          "id": "for-supernatural-breakthroughs-4",
          "order": 4,
          "title": "Faithful Dependence",
          "scriptureReference": "Colossians 4:8",
          "scriptureText": "Whom I have sent unto you for the same purpose, that he might know your estate, and comfort your hearts;",
          "prayer": "God, teach me to worship and lean on you even when tired, finding strength to move forward in practical steps, in Jesus’ name. Amen."
        },
        {
          "id": "for-supernatural-breakthroughs-5",
          "order": 5,
          "title": "Grace in Weakness",
          "scriptureReference": "Galatians 4:15",
          "scriptureText": "Where is then the blessedness ye spake of? for I bear you record, that, if it had been possible, ye would have plucked out your own eyes, and have given them to me.",
          "prayer": "Jesus, meet me in my weakness with undeserved grace, empower my obedience so barriers yield and restoration begins, in Jesus’ name. Amen."
        },
        {
          "id": "for-supernatural-breakthroughs-6",
          "order": 6,
          "title": "Steadfast Action",
          "scriptureReference": "Hebrews 11:21",
          "scriptureText": "By faith Jacob, when he was a dying, blessed both the sons of Joseph; and worshipped, leaning upon the top of his staff.",
          "prayer": "Lord, help me continue grounded in faith and not be moved, combining prayer with wise, obedient action toward new beginnings, in Jesus’ name. Amen."
        },
        {
          "id": "for-supernatural-breakthroughs-7",
          "order": 7,
          "title": "Open Before God",
          "scriptureReference": "Hebrews 4:13",
          "scriptureText": "Neither is there any creature that is not manifest in his sight: but all things are naked and opened unto the eyes of him with whom we have to do.",
          "prayer": "Father, I come honestly; reveal hidden obstacles and guide my choices so breakthrough aligns with your sight and truth, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "make-your-way-plain-before-my-face",
      "topicNumber": 80,
      "topicLabel": "Make Your Way Plain Before My Face",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "make-your-way-plain-before-my-face-1",
          "order": 1,
          "title": "Lead My Steps",
          "scriptureReference": "Psalms 5:8",
          "scriptureText": "Lead me, O LORD, in thy righteousness because of mine enemies; make thy way straight before my face.",
          "prayer": "Lord, make Your way plain before me and lead my steps in Your righteousness so I can decide clearly, in Jesus’ name. Amen."
        },
        {
          "id": "make-your-way-plain-before-my-face-2",
          "order": 2,
          "title": "Guide with Counsel",
          "scriptureReference": "Psalms 73:24",
          "scriptureText": "Thou shalt guide me with thy counsel, and afterward receive me to glory.",
          "prayer": "Father, guide me with Your counsel today so my choices point toward Your purposes and peace, in Jesus’ name. Amen."
        },
        {
          "id": "make-your-way-plain-before-my-face-3",
          "order": 3,
          "title": "Seeking Your Face",
          "scriptureReference": "Psalms 27:8",
          "scriptureText": "When thou saidst, Seek ye my face; my heart said unto thee, Thy face, LORD, will I seek.",
          "prayer": "Lord, my heart seeks Your face; help me expectantly to listen and follow the direction You give, in Jesus’ name. Amen."
        },
        {
          "id": "make-your-way-plain-before-my-face-4",
          "order": 4,
          "title": "Walk in Wisdom",
          "scriptureReference": "Colossians 4:5",
          "scriptureText": "Walk in wisdom toward them that are without, redeeming the time.",
          "prayer": "Help me walk in wisdom toward others and wisely redeem the time as I wait for clear direction, in Jesus’ name. Amen."
        },
        {
          "id": "make-your-way-plain-before-my-face-5",
          "order": 5,
          "title": "Write Your Way",
          "scriptureReference": "Hebrews 10:16",
          "scriptureText": "This is the covenant that I will make with them after those days, saith the Lord, I will put my laws into their hearts, and in their minds will I write them;",
          "prayer": "Lord, write Your law in my heart and mind so Your voice becomes my guide in choices I must make, in Jesus’ name. Amen."
        },
        {
          "id": "make-your-way-plain-before-my-face-6",
          "order": 6,
          "title": "Lead to Living Water",
          "scriptureReference": "Revelation 7:17",
          "scriptureText": "For the Lamb which is in the midst of the throne shall feed them, and shall lead them unto living fountains of waters: and God shall wipe away all tears from their eyes.",
          "prayer": "Shepherd, lead me to living fountains of refreshment and steady my heart as I step into what You call me to, in Jesus’ name. Amen."
        },
        {
          "id": "make-your-way-plain-before-my-face-7",
          "order": 7,
          "title": "Overturn Confusing Plans",
          "scriptureReference": "Psalms 33:10",
          "scriptureText": "The LORD bringeth the counsel of the heathen to nought: he maketh the devices of the people of none effect.",
          "prayer": "Lord, bring human counsels to nothing that confuse me, and give me courage to follow Your clear direction now, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "breaking-the-evil-flow",
      "topicNumber": 81,
      "topicLabel": "Breaking The Evil Flow",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "breaking-the-evil-flow-1",
          "order": 1,
          "title": "Unchanging Foundation",
          "scriptureReference": "Isaiah 40:8",
          "scriptureText": "The grass withereth, the flower fadeth: but the word of our God shall stand for ever.",
          "prayer": "Lord, let your unchanging Word be my firm foundation so doubts and shifting fears cannot sweep me away, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-the-evil-flow-2",
          "order": 2,
          "title": "Favor and Friends",
          "scriptureReference": "Proverbs 12:2",
          "scriptureText": "A good man obtaineth favour of the LORD: but a man of wicked devices will he condemn.",
          "prayer": "Father, surround me with your favor and righteous friends who guard my steps and open safe doors, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-the-evil-flow-3",
          "order": 3,
          "title": "Eyes and Ears",
          "scriptureReference": "Proverbs 20:12",
          "scriptureText": "The hearing ear, and the seeing eye, the LORD hath made even both of them.",
          "prayer": "Give me clear eyes and listening heart to detect danger, discern truth, and choose wise paths for my home, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-the-evil-flow-4",
          "order": 4,
          "title": "Humble Learning",
          "scriptureReference": "Proverbs 15:5",
          "scriptureText": "A fool despiseth his father’s instruction: but he that regardeth reproof is prudent.",
          "prayer": "Help me welcome correction and learn quickly, that I may walk wisely and not repeat harmful ways, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-the-evil-flow-5",
          "order": 5,
          "title": "Seek Peace Quickly",
          "scriptureReference": "Matthew 5:25",
          "scriptureText": "Agree with thine adversary quickly, whiles thou art in the way with him; lest at any time the adversary deliver thee to the judge, and the judge deliver thee to the officer, and thou be cast into prison.",
          "prayer": "Grant me humility to seek peace where possible and protect my family from needless conflict and ruin, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-the-evil-flow-6",
          "order": 6,
          "title": "Confront the Enemy",
          "scriptureReference": "Matthew 13:39",
          "scriptureText": "The enemy that sowed them is the devil; the harvest is the end of the world; and the reapers are the angels.",
          "prayer": "Lord, confront every work of the enemy around us and send your angels to gather and remove what harms, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-the-evil-flow-7",
          "order": 7,
          "title": "Boundary and Shelter",
          "scriptureReference": "Proverbs 15:25",
          "scriptureText": "The LORD will destroy the house of the proud: but he will establish the border of the widow.",
          "prayer": "Establish safe boundaries around our home, uphold us when proud threats rise, and secure our household, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "receiving-fresh-fire-from-above",
      "topicNumber": 82,
      "topicLabel": "Receiving Fresh Fire From Above",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "receiving-fresh-fire-from-above-1",
          "order": 1,
          "title": "Near to Your Presence",
          "scriptureReference": "Psalms 45:7",
          "scriptureText": "Thou lovest righteousness, and hatest wickedness: therefore God, thy God, hath anointed thee with the oil of gladness above thy fellows.",
          "prayer": "Help me live aware of your presence so my walk grows deeper and I seek you first, in Jesus’ name. Amen."
        },
        {
          "id": "receiving-fresh-fire-from-above-2",
          "order": 2,
          "title": "Treasure Your Word",
          "scriptureReference": "Hebrews 1:9",
          "scriptureText": "Thou hast loved righteousness, and hated iniquity; therefore God, even thy God, hath anointed thee with the oil of gladness above thy fellows.",
          "prayer": "Teach me to receive and treasure your words daily so Scripture shapes my choices and prayer life, in Jesus’ name. Amen."
        },
        {
          "id": "receiving-fresh-fire-from-above-3",
          "order": 3,
          "title": "Obedient Wisdom",
          "scriptureReference": "Jeremiah 23:29",
          "scriptureText": "Is not my word like as a fire? saith the LORD; and like a hammer that breaketh the rock in pieces?",
          "prayer": "Give me wise humility to welcome your commands and turn from empty talk toward faithful deeds, in Jesus’ name. Amen."
        },
        {
          "id": "receiving-fresh-fire-from-above-4",
          "order": 4,
          "title": "Kindling Your Word",
          "scriptureReference": "Jeremiah 9:20",
          "scriptureText": "Yet hear the word of the LORD, O ye women, and let your ear receive the word of his mouth, and teach your daughters wailing, and every one her neighbour lamentation.",
          "prayer": "Set your living word like fire in my heart, breaking hard places and stirring obedient love for you, in Jesus’ name. Amen."
        },
        {
          "id": "receiving-fresh-fire-from-above-5",
          "order": 5,
          "title": "Renewed Spirit Urgency",
          "scriptureReference": "Proverbs 2:1",
          "scriptureText": "My son, if thou wilt receive my words, and hide my commandments with thee;",
          "prayer": "Hear me quickly, Father; revive my failing spirit and help me return to steady prayer and Scripture, in Jesus’ name. Amen."
        },
        {
          "id": "receiving-fresh-fire-from-above-6",
          "order": 6,
          "title": "Anointed Gladness",
          "scriptureReference": "Proverbs 25:13",
          "scriptureText": "As the cold of snow in the time of harvest, so is a faithful messenger to them that send him: for he refresheth the soul of his masters.",
          "prayer": "Pour your anointing of gladness over my devotion, that joyful discipline in prayer and Scripture would mark my walk, in Jesus’ name. Amen."
        },
        {
          "id": "receiving-fresh-fire-from-above-7",
          "order": 7,
          "title": "Do Good, Be Upright",
          "scriptureReference": "Psalms 125:4",
          "scriptureText": "Do good, O LORD, unto those that be good, and to them that are upright in their hearts.",
          "prayer": "Form my character to do good and keep an upright heart so others see Christ in my life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "holy-disturbance",
      "topicNumber": 83,
      "topicLabel": "Holy Disturbance",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "holy-disturbance-1",
          "order": 1,
          "title": "House Built by God",
          "scriptureReference": "Psalms 127:1",
          "scriptureText": "Except the LORD build the house, they labour in vain that build it: except the LORD keep the city, the watchman waketh but in vain.",
          "prayer": "Lord, unless you build our house, our work is in vain; wake our hearts to your protection and peace, in Jesus’ name. Amen."
        },
        {
          "id": "holy-disturbance-2",
          "order": 2,
          "title": "Wakeful Prayer",
          "scriptureReference": "Matthew 26:41",
          "scriptureText": "Watch and pray, that ye enter not into temptation: the spirit indeed is willing, but the flesh is weak.",
          "prayer": "Teach us to watch and pray when temptation comes, giving strength to our weak flesh to obey you, in Jesus’ name. Amen."
        },
        {
          "id": "holy-disturbance-3",
          "order": 3,
          "title": "Remember and Repent",
          "scriptureReference": "Revelation 3:3",
          "scriptureText": "Remember therefore how thou hast received and heard, and hold fast, and repent. If therefore thou shalt not watch, I will come on thee as a thief, and thou shalt not know what hour I will come upon thee.",
          "prayer": "Help us remember your truth, hold fast, and repent quickly so we are alert and ready for your coming, in Jesus’ name. Amen."
        },
        {
          "id": "holy-disturbance-4",
          "order": 4,
          "title": "Cry in Trouble",
          "scriptureReference": "Psalms 102:2",
          "scriptureText": "Hide not thy face from me in the day when I am in trouble; incline thine ear unto me: in the day when I call answer me speedily.",
          "prayer": "Incline your ear when we call in trouble; do not hide your face, bring swift comfort and shelter, in Jesus’ name. Amen."
        },
        {
          "id": "holy-disturbance-5",
          "order": 5,
          "title": "Attentive Listening",
          "scriptureReference": "Psalms 17:6",
          "scriptureText": "I have called upon thee, for thou wilt hear me, O God: incline thine ear unto me, and hear my speech.",
          "prayer": "I call to you because you hear; incline your ear and guide our steps toward justice and mercy, in Jesus’ name. Amen."
        },
        {
          "id": "holy-disturbance-6",
          "order": 6,
          "title": "Seek While Near",
          "scriptureReference": "Isaiah 55:6",
          "scriptureText": "Seek ye the LORD while he may be found, call ye upon him while he is near:",
          "prayer": "Prompt us to seek you while you may be found, calling on you with repentant hearts and renewed devotion, in Jesus’ name. Amen."
        },
        {
          "id": "holy-disturbance-7",
          "order": 7,
          "title": "Call for Deliverance",
          "scriptureReference": "Psalms 18:3",
          "scriptureText": "I will call upon the LORD, who is worthy to be praised: so shall I be saved from mine enemies.",
          "prayer": "We call upon the Lord, worthy to be praised; save our household from enemies and sustain our courage, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "freedom-from-inordinate-affections-and-soul-ties",
      "topicNumber": 84,
      "topicLabel": "Freedom From Inordinate Affections And Soul-ties",
      "category": "Marriage & family",
      "points": [
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-1",
          "order": 1,
          "title": "Quieted Heart",
          "scriptureReference": "Psalms 131:2",
          "scriptureText": "Surely I have behaved and quieted myself, as a child that is weaned of his mother: my soul is even as a weaned child.",
          "prayer": "Lord, teach me to be humble and childlike so my home finds calm and trust in You, in Jesus’ name. Amen."
        },
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-2",
          "order": 2,
          "title": "Seek Your Counsel",
          "scriptureReference": "Isaiah 30:1",
          "scriptureText": "Woe to the rebellious children, saith the LORD, that take counsel, but not of me; and that cover with a covering, but not of my spirit, that they may add sin to sin:",
          "prayer": "Father, give us discernment to seek Your counsel first and avoid plans that bring sin into our family life, in Jesus’ name. Amen."
        },
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-3",
          "order": 3,
          "title": "Restore Our Ways",
          "scriptureReference": "Jeremiah 11:10",
          "scriptureText": "They are turned back to the iniquities of their forefathers, which refused to hear my words; and they went after other gods to serve them: the house of Israel and the house of Judah have broken my covenant which I made with their fathers.",
          "prayer": "Lord, turn wandering hearts back to You and restore covenant faithfulness in our home and relationships, in Jesus’ name. Amen."
        },
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-4",
          "order": 4,
          "title": "Guard Our Trust",
          "scriptureReference": "Jeremiah 12:6",
          "scriptureText": "For even thy brethren, and the house of thy father, even they have dealt treacherously with thee; yea, they have called a multitude after thee: believe them not, though they speak fair words unto thee.",
          "prayer": "God, help us not be swayed by flattering words but to set wise boundaries and walk in Your truth, in Jesus’ name. Amen."
        },
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-5",
          "order": 5,
          "title": "Drawn by Love",
          "scriptureReference": "Jeremiah 31:3",
          "scriptureText": "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee.",
          "prayer": "Heavenly Father, remind our family of Your everlasting love and draw us back with tender mercy and grace, in Jesus’ name. Amen."
        },
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-6",
          "order": 6,
          "title": "Children of Light",
          "scriptureReference": "John 12:36",
          "scriptureText": "While ye have light, believe in the light, that ye may be the children of light. These things spake Jesus, and departed, and did hide himself from them.",
          "prayer": "Lord Jesus, help us believe in the light now so our choices and words reflect wisdom and bring peace, in Jesus’ name. Amen."
        },
        {
          "id": "freedom-from-inordinate-affections-and-soul-ties-7",
          "order": 7,
          "title": "Loved to Love",
          "scriptureReference": "John 16:27",
          "scriptureText": "For the Father himself loveth you, because ye have loved me, and have believed that I came out from God.",
          "prayer": "Father, let Your love govern our hearts so Christ guides our decisions and speech for healthy, godly relationships, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "war-against-anti-marriage-forces",
      "topicNumber": 85,
      "topicLabel": "War Against Anti-marriage Forces",
      "category": "Marriage & family",
      "points": [
        {
          "id": "war-against-anti-marriage-forces-1",
          "order": 1,
          "title": "Beholding His Glory",
          "scriptureReference": "John 17:24",
          "scriptureText": "Father, I will that they also, whom thou hast given me, be with me where I am; that they may behold my glory, which thou hast given me: for thou lovedst me before the foundation of the world.",
          "prayer": "Lord, draw my household to behold your glory and to be united in hope and love, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-anti-marriage-forces-2",
          "order": 2,
          "title": "Grace Over Offense",
          "scriptureReference": "Matthew 6:14",
          "scriptureText": "For if ye forgive men their trespasses, your heavenly Father will also forgive you:",
          "prayer": "Help me to release offenses swiftly and teach our family forgiveness so grace governs our words and choices, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-anti-marriage-forces-3",
          "order": 3,
          "title": "Wise Correction",
          "scriptureReference": "Proverbs 29:15",
          "scriptureText": "The rod and reproof give wisdom: but a child left to himself bringeth his mother to shame.",
          "prayer": "Give parents wisdom to use loving correction and clear boundaries that shape hearts and protect home harmony, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-anti-marriage-forces-4",
          "order": 4,
          "title": "Honoring with Boundaries",
          "scriptureReference": "Mark 7:10",
          "scriptureText": "For Moses said, Honour thy father and thy mother; and, Whoso curseth father or mother, let him die the death:",
          "prayer": "Teach our family to honor parents and elders with respect, while guarding healthy boundaries and Christlike love, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-anti-marriage-forces-5",
          "order": 5,
          "title": "Nighttime Lifting",
          "scriptureReference": "Lamentations 2:19",
          "scriptureText": "Arise, cry out in the night: in the beginning of the watches pour out thine heart like water before the face of the LORD: lift up thy hands toward him for the life of thy young children, that faint for hunger in the top of every street.",
          "prayer": "In the night seasons I pour out my heart for my children, asking you to sustain and nourish their souls, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-anti-marriage-forces-6",
          "order": 6,
          "title": "Restoring Relationships",
          "scriptureReference": "Philemon 1:16",
          "scriptureText": "Not now as a servant, but above a servant, a brother beloved, specially to me, but how much more unto thee, both in the flesh, and in the Lord?",
          "prayer": "Help us to see one another as brothers and sisters, restoring relationships with honor, humility, and gratefulness, in Jesus’ name. Amen."
        },
        {
          "id": "war-against-anti-marriage-forces-7",
          "order": 7,
          "title": "Sanctified and Preserved",
          "scriptureReference": "Jude 1:1",
          "scriptureText": "Jude, the servant of Jesus Christ, and brother of James, to them that are sanctified by God the Father, and preserved in Jesus Christ, and called:",
          "prayer": "Keep our marriages sanctified and preserved in Christ, guiding decisions and words toward holiness and faithful love, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "safeguarding-your-home",
      "topicNumber": 86,
      "topicLabel": "Safeguarding Your Home",
      "category": "Marriage & family",
      "points": [
        {
          "id": "safeguarding-your-home-1",
          "order": 1,
          "title": "Assurance of Family",
          "scriptureReference": "Romans 8:16",
          "scriptureText": "The Spirit itself beareth witness with our spirit, that we are the children of God:",
          "prayer": "Holy Spirit, confirm to our family that we belong to you, bringing unity and calm to our home decisions, in Jesus’ name. Amen."
        },
        {
          "id": "safeguarding-your-home-2",
          "order": 2,
          "title": "Steadfast Wisdom",
          "scriptureReference": "Ephesians 4:14",
          "scriptureText": "That we henceforth be no more children, tossed to and fro, and carried about with every wind of doctrine, by the sleight of men, and cunning craftiness, whereby they lie in wait to deceive;",
          "prayer": "Lord, give us steady wisdom so our household is not tossed by every opinion but speaks truth with grace, in Jesus’ name. Amen."
        },
        {
          "id": "safeguarding-your-home-3",
          "order": 3,
          "title": "Serving Home First",
          "scriptureReference": "Galatians 6:10",
          "scriptureText": "As we have therefore opportunity, let us do good unto all men, especially unto them who are of the household of faith.",
          "prayer": "Help us seize chances to do good in our neighborhood and especially within our household, showing love through healthy boundaries, in Jesus’ name. Amen."
        },
        {
          "id": "safeguarding-your-home-4",
          "order": 4,
          "title": "Visible Work",
          "scriptureReference": "Psalms 90:16",
          "scriptureText": "Let thy work appear unto thy servants, and thy glory unto their children.",
          "prayer": "Make your work obvious in our home, Father, and let your glory shape our children’s hearts toward peace and truth, in Jesus’ name. Amen."
        },
        {
          "id": "safeguarding-your-home-5",
          "order": 5,
          "title": "Turn to the Lord",
          "scriptureReference": "Isaiah 31:6",
          "scriptureText": "Turn ye unto him from whom the children of Israel have deeply revolted.",
          "prayer": "Draw us back to you when we drift, Lord, and help our family choose you first in words, decisions, and rest, in Jesus’ name. Amen."
        },
        {
          "id": "safeguarding-your-home-6",
          "order": 6,
          "title": "Faith Identity",
          "scriptureReference": "Galatians 3:7",
          "scriptureText": "Know ye therefore that they which are of faith, the same are the children of Abraham.",
          "prayer": "Root our household in faith so each of us lives as children of promise, shaping our choices and speech with love, in Jesus’ name. Amen."
        },
        {
          "id": "safeguarding-your-home-7",
          "order": 7,
          "title": "Teach the Next Generation",
          "scriptureReference": "Psalms 78:6",
          "scriptureText": "That the generation to come might know them, even the children which should be born; who should arise and declare them to their children:",
          "prayer": "Give us clarity and patience to teach our children your ways, establishing healthy boundaries and godly relationships at home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "to-dissolve-plans-for-separation-and-divorce",
      "topicNumber": 87,
      "topicLabel": "To Dissolve Plans For Separation And Divorce",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-1",
          "order": 1,
          "title": "Covering Restores Love",
          "scriptureReference": "Proverbs 17:9",
          "scriptureText": "He that covereth a transgression seeketh love; but he that repeateth a matter separateth very friends.",
          "prayer": "Lord, help us cover hurts with love and seek reconciliation so our home finds healing and peace in Jesus’ name. Amen."
        },
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-2",
          "order": 2,
          "title": "Turn From Isolation",
          "scriptureReference": "Proverbs 18:1",
          "scriptureText": "Through desire a man, having separated himself, seeketh and intermeddleth with all wisdom.",
          "prayer": "Father, break isolation born of desire and guide us back into wise fellowship and unity in Jesus’ name. Amen."
        },
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-3",
          "order": 3,
          "title": "Restore Honest Balance",
          "scriptureReference": "Proverbs 20:23",
          "scriptureText": "Divers weights are an abomination unto the LORD; and a false balance is not good.",
          "prayer": "God, expose unfairness between us and restore integrity and fair judgment so our decisions honor you in Jesus’ name. Amen."
        },
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-4",
          "order": 4,
          "title": "Seek the Lord",
          "scriptureReference": "Proverbs 28:5",
          "scriptureText": "Evil men understand not judgment: but they that seek the LORD understand all things.",
          "prayer": "Lord, give us hearts that seek you and the understanding to see truth and choose mercy in Jesus’ name. Amen."
        },
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-5",
          "order": 5,
          "title": "Serve With Gladness",
          "scriptureReference": "Psalms 100:2",
          "scriptureText": "Serve the LORD with gladness: come before his presence with singing.",
          "prayer": "Jesus, teach us to serve one another with gladness, renewing joy and commitment in our home in Jesus’ name. Amen."
        },
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-6",
          "order": 6,
          "title": "Praise Restores Heart",
          "scriptureReference": "Psalms 104:33",
          "scriptureText": "I will sing unto the LORD as long as I live: I will sing praise to my God while I have my being.",
          "prayer": "Holy Spirit, help us sing praise through hard days, anchoring hope and peace in our marriage in Jesus’ name. Amen."
        },
        {
          "id": "to-dissolve-plans-for-separation-and-divorce-7",
          "order": 7,
          "title": "Trust God’s Judgment",
          "scriptureReference": "Proverbs 29:26",
          "scriptureText": "Many seek the ruler’s favour; but every man’s judgment cometh from the LORD.",
          "prayer": "Sovereign Lord, remind us that final judgment comes from you so we can trust you and forgive in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-from-the-spirit-of-marriage-destruction",
      "topicNumber": 88,
      "topicLabel": "Deliverance From The Spirit of Marriage Destruction",
      "category": "Marriage & family",
      "points": [
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-1",
          "order": 1,
          "title": "Seek Christ's Presence",
          "scriptureReference": "John 13:33",
          "scriptureText": "Little children, yet a little while I am with you. Ye shall seek me: and as I said unto the Jews, Whither I go, ye cannot come; so now I say to you.",
          "prayer": "Lord, help us to seek you first, letting Christ govern our words and decisions every day, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-2",
          "order": 2,
          "title": "Savior of Families",
          "scriptureReference": "Isaiah 63:8",
          "scriptureText": "For he said, Surely they are my people, children that will not lie: so he was their Saviour.",
          "prayer": "Father, remind our home that you are our Savior and claim us as your people, bringing healing and truth, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-3",
          "order": 3,
          "title": "Marriage Readiness",
          "scriptureReference": "Revelation 19:7",
          "scriptureText": "Let us be glad and rejoice, and give honour to him: for the marriage of the Lamb is come, and his wife hath made herself ready.",
          "prayer": "Lord, make our marriage ready to honor you, renewing joy and holy unity in our home today, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-4",
          "order": 4,
          "title": "Keep Holy Rest",
          "scriptureReference": "Jeremiah 17:22",
          "scriptureText": "Neither carry forth a burden out of your houses on the sabbath day, neither do ye any work, but hallow ye the sabbath day, as I commanded your fathers.",
          "prayer": "Father, help our home honor rest and holy rhythms, stopping anxious work and finding peace and wisdom together, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-5",
          "order": 5,
          "title": "Restore What’s Broken",
          "scriptureReference": "Jeremiah 10:20",
          "scriptureText": "My tabernacle is spoiled, and all my cords are broken: my children are gone forth of me, and they are not: there is none to stretch forth my tent any more, and to set up my curtains.",
          "prayer": "God, restore what has been spoiled in our family life; mend broken cords and bring our children back to peace, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-6",
          "order": 6,
          "title": "End Oppression",
          "scriptureReference": "Jeremiah 30:20",
          "scriptureText": "Their children also shall be as aforetime, and their congregation shall be established before me, and I will punish all that oppress them.",
          "prayer": "Lord, stand against those who oppress our marriage, defend our household, and establish our family before you with justice, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-spirit-of-marriage-destruction-7",
          "order": 7,
          "title": "Families Reunited",
          "scriptureReference": "Jeremiah 3:18",
          "scriptureText": "In those days the house of Judah shall walk with the house of Israel, and they shall come together out of the land of the north to the land that I have given for an inheritance unto your fathers.",
          "prayer": "Lord, bring reconciliation where there is distance, unite hearts in love, and lead us home to walk together in faith, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "war-against-conflicts-and-hostility-in-the-home",
      "topicNumber": 89,
      "topicLabel": "War Against Conflicts And Hostility In The Home",
      "category": "Marriage & family",
      "points": [
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-1",
          "order": 1,
          "title": "Gathering Comfort",
          "scriptureReference": "Luke 13:34",
          "scriptureText": "O Jerusalem, Jerusalem, which killest the prophets, and stonest them that are sent unto thee; how often would I have gathered thy children together, as a hen doth gather her brood under her wings, and ye would not!",
          "prayer": "Lord, gather our family under Your protective care, healing wounded hearts and bringing calm to our home in Jesus’ name. Amen."
        },
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-2",
          "order": 2,
          "title": "Household Boundaries",
          "scriptureReference": "Matthew 21:33",
          "scriptureText": "Hear another parable: There was a certain householder, which planted a vineyard, and hedged it round about, and digged a winepress in it, and built a tower, and let it out to husbandmen, and went into a far country:",
          "prayer": "Father, help us hedge our household with wise boundaries that guard intimacy and prevent harm, giving discernment and peace in Jesus’ name. Amen."
        },
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-3",
          "order": 3,
          "title": "Gentle Correction",
          "scriptureReference": "Luke 17:3",
          "scriptureText": "Take heed to yourselves: If thy brother trespass against thee, rebuke him; and if he repent, forgive him.",
          "prayer": "Holy Spirit give us courage to rebuke in love, welcome genuine repentance, and freely forgive to restore relationship in Jesus’ name. Amen."
        },
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-4",
          "order": 4,
          "title": "Humble Acceptance",
          "scriptureReference": "Mark 6:3",
          "scriptureText": "Is not this the carpenter, the son of Mary, the brother of James, and Joses, and of Juda, and Simon? and are not his sisters here with us? And they were offended at him.",
          "prayer": "Lord, teach us humility when family words offend, preventing bitterness and turning hurt into patient listening and grace in Jesus’ name. Amen."
        },
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-5",
          "order": 5,
          "title": "Go Home and Testify",
          "scriptureReference": "Mark 5:19",
          "scriptureText": "Howbeit Jesus suffered him not, but saith unto him, Go home to thy friends, and tell them how great things the Lord hath done for thee, and hath had compassion on thee.",
          "prayer": "Jesus, send healing testimonies through our restored relationships so friends and family see Your compassion and praise You in Jesus’ name. Amen."
        },
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-6",
          "order": 6,
          "title": "Refreshing Love",
          "scriptureReference": "Philemon 1:7",
          "scriptureText": "For we have great joy and consolation in thy love, because the bowels of the saints are refreshed by thee, brother.",
          "prayer": "Father, let Your love refresh weary hearts in our home, renewing joy and strengthening bonds with gentleness and gratitude in Jesus’ name. Amen."
        },
        {
          "id": "war-against-conflicts-and-hostility-in-the-home-7",
          "order": 7,
          "title": "Provide for the Young",
          "scriptureReference": "Lamentations 4:4",
          "scriptureText": "The tongue of the sucking child cleaveth to the roof of his mouth for thirst: the young children ask bread, and no man breaketh it unto them.",
          "prayer": "God, stir us to notice and provide for every child’s real needs, meeting practical care and nourishment with compassion in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-from-the-grip-of-home-destroyers",
      "topicNumber": 90,
      "topicLabel": "Deliverance From The Grip of Home Destroyers",
      "category": "Marriage & family",
      "points": [
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-1",
          "order": 1,
          "title": "Household Preservation",
          "scriptureReference": "Psalms 145:20",
          "scriptureText": "The LORD preserveth all them that love him: but all the wicked will he destroy.",
          "prayer": "Lord, preserve our household when we love you; protect our family from those who harm our peace, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-2",
          "order": 2,
          "title": "Relieve and Turn",
          "scriptureReference": "Psalms 146:9",
          "scriptureText": "The LORD preserveth the strangers; he relieveth the fatherless and widow: but the way of the wicked he turneth upside down.",
          "prayer": "Father, relieve the vulnerable in our home and turn harmful ways away, restoring safety and dignity to our family, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-3",
          "order": 3,
          "title": "Justice and Preservation",
          "scriptureReference": "Psalms 37:28",
          "scriptureText": "For the LORD loveth judgment, and forsaketh not his saints; they are preserved for ever: but the seed of the wicked shall be cut off.",
          "prayer": "God, you love justice; preserve our family as we follow you and help wrong patterns fade, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-4",
          "order": 4,
          "title": "Mercy and Truth in Hope",
          "scriptureReference": "Psalms 40:11",
          "scriptureText": "Withhold not thou thy tender mercies from me, O LORD: let thy lovingkindness and thy truth continually preserve me.",
          "prayer": "Good Lord, do not withhold your mercy; let your truth and lovingkindness keep our home steady and whole, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-5",
          "order": 5,
          "title": "Hear and Quicken",
          "scriptureReference": "Psalms 119:149",
          "scriptureText": "Hear my voice according unto thy lovingkindness: O LORD, quicken me according to thy judgment.",
          "prayer": "Hear my voice, O Lord, show lovingkindness and quicken our family with wise judgment for healthy boundaries and peace, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-6",
          "order": 6,
          "title": "Shelter and Security",
          "scriptureReference": "Psalms 84:3",
          "scriptureText": "Yea, the sparrow hath found an house, and the swallow a nest for herself, where she may lay her young, even thine altars, O LORD of hosts, my King, and my God.",
          "prayer": "Thank you, God, for sheltering us like the sparrow finds a house; grow security and trust within our home, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-from-the-grip-of-home-destroyers-7",
          "order": 7,
          "title": "Remember Your Mercy",
          "scriptureReference": "Psalms 25:6",
          "scriptureText": "Remember, O LORD, thy tender mercies and thy lovingkindnesses; for they have been ever of old.",
          "prayer": "Remember your tender mercies toward our family, Lord; restore relationships with compassion and guide our speech and choices, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "dissolving-deadlock-in-marriage-settlement-discussions",
      "topicNumber": 91,
      "topicLabel": "Dissolving Deadlock in Marriage Settlement Discussions",
      "category": "Marriage & family",
      "points": [
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-1",
          "order": 1,
          "title": "Grant Humble Hearts",
          "scriptureReference": "Philippians 2:1",
          "scriptureText": "If there be therefore any consolation in Christ, if any comfort of love, if any fellowship of the Spirit, if any bowels and mercies,",
          "prayer": "Father, grant us humility, unity, and humble hearts that value Christ above pride as we seek wise outcomes in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-2",
          "order": 2,
          "title": "Teach Patient Listening",
          "scriptureReference": "Proverbs 12:1",
          "scriptureText": "Whoso loveth instruction loveth knowledge: but he that hateth reproof is brutish.",
          "prayer": "Lord, teach us to love instruction and to listen patiently to one another so wise solutions can emerge in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-3",
          "order": 3,
          "title": "Guard Our Speech",
          "scriptureReference": "Proverbs 16:13",
          "scriptureText": "Righteous lips are the delight of kings; and they love him that speaketh right.",
          "prayer": "God, give us righteous lips and steady speech that promote truth, not strife, during settlement talks in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-4",
          "order": 4,
          "title": "Favor Wise Counsel",
          "scriptureReference": "Proverbs 29:3",
          "scriptureText": "Whoso loveth wisdom rejoiceth his father: but he that keepeth company with harlots spendeth his substance.",
          "prayer": "Lord, cultivate a love of wisdom in our hearts so we welcome good counsel and avoid choices that squander peace in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-5",
          "order": 5,
          "title": "Pray for Fairness",
          "scriptureReference": "Psalms 99:4",
          "scriptureText": "The king’s strength also loveth judgment; thou dost establish equity, thou executest judgment and righteousness in Jacob.",
          "prayer": "Righteous Judge, incline our minds toward equity and just decisions that honor both parties and reflect Your truth in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-6",
          "order": 6,
          "title": "Strengthen Boundaries",
          "scriptureReference": "Matthew 6:24",
          "scriptureText": "No man can serve two masters: for either he will hate the one, and love the other; or else he will hold to the one, and despise the other. Ye cannot serve God and mammon.",
          "prayer": "Father, help us set faithful priorities and healthy boundaries so no competing loyalties derail honest negotiation in Jesus’ name. Amen."
        },
        {
          "id": "dissolving-deadlock-in-marriage-settlement-discussions-7",
          "order": 7,
          "title": "Bring Domestic Peace",
          "scriptureReference": "Psalms 147:14",
          "scriptureText": "He maketh peace in thy borders, and filleth thee with the finest of the wheat.",
          "prayer": "God, make peace within our home and settle hearts after hard talks, restoring calm and hope to our decisions in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "to-resuscitate-a-dead-marriage",
      "topicNumber": 92,
      "topicLabel": "To Resuscitate a Dead Marriage",
      "category": "Marriage & family",
      "points": [
        {
          "id": "to-resuscitate-a-dead-marriage-1",
          "order": 1,
          "title": "Remove the Stone",
          "scriptureReference": "John 11:39",
          "scriptureText": "Jesus said, Take ye away the stone. Martha, the sister of him that was dead, saith unto him, Lord, by this time he stinketh: for he hath been dead four days.",
          "prayer": "Lord, help us remove the stone of hurt and open our hearts to new life and listening, in Jesus’ name. Amen."
        },
        {
          "id": "to-resuscitate-a-dead-marriage-2",
          "order": 2,
          "title": "Raise What Is Dead",
          "scriptureReference": "John 5:21",
          "scriptureText": "For as the Father raiseth up the dead, and quickeneth them; even so the Son quickeneth whom he will.",
          "prayer": "Father, you quicken what is dead; breathe life into our marriage where hope feels gone, restoring trust and warmth, in Jesus’ name. Amen."
        },
        {
          "id": "to-resuscitate-a-dead-marriage-3",
          "order": 3,
          "title": "Call New Things",
          "scriptureReference": "Romans 4:17",
          "scriptureText": "(As it is written, I have made thee a father of many nations,) before him whom he believed, even God, who quickeneth the dead, and calleth those things which be not as though they were.",
          "prayer": "God, call into being patient love and faithful actions in our home where we feel helpless, and give us bold faith, in Jesus’ name. Amen."
        },
        {
          "id": "to-resuscitate-a-dead-marriage-4",
          "order": 4,
          "title": "Remember Your Calling",
          "scriptureReference": "Isaiah 49:1",
          "scriptureText": "Listen, O isles, unto me; and hearken, ye people, from far; The LORD hath called me from the womb; from the bowels of my mother hath he made mention of my name.",
          "prayer": "Lord, remind us of your calling on our marriage and help us listen to your voice above old hurts, in Jesus’ name. Amen."
        },
        {
          "id": "to-resuscitate-a-dead-marriage-5",
          "order": 5,
          "title": "Wife of Youth",
          "scriptureReference": "Isaiah 54:6",
          "scriptureText": "For the LORD hath called thee as a woman forsaken and grieved in spirit, and a wife of youth, when thou wast refused, saith thy God.",
          "prayer": "God, heal the sense of being forsaken and restore youthful affection and belonging between us with tender care, in Jesus’ name. Amen."
        },
        {
          "id": "to-resuscitate-a-dead-marriage-6",
          "order": 6,
          "title": "Heard Tears",
          "scriptureReference": "Isaiah 38:5",
          "scriptureText": "Go, and say to Hezekiah, Thus saith the LORD, the God of David thy father, I have heard thy prayer, I have seen thy tears: behold, I will add unto thy days fifteen years.",
          "prayer": "Thank you, Lord, for hearing our prayers and tears; add days of peace and small mercies to our home, in Jesus’ name. Amen."
        },
        {
          "id": "to-resuscitate-a-dead-marriage-7",
          "order": 7,
          "title": "Every Good Gift",
          "scriptureReference": "James 1:17",
          "scriptureText": "Every good gift and every perfect gift is from above, and cometh down from the Father of lights, with whom is no variableness, neither shadow of turning.",
          "prayer": "Father, grant the perfect gifts of wisdom, patience, and steady love into our decisions, that Christ govern every word, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "releasing-children-from-bondage",
      "topicNumber": 93,
      "topicLabel": "Releasing Children From Bondage",
      "category": "Marriage & family",
      "points": [
        {
          "id": "releasing-children-from-bondage-1",
          "order": 1,
          "title": "Guide the Young",
          "scriptureReference": "Jeremiah 3:4",
          "scriptureText": "Wilt thou not from this time cry unto me, My father, thou art the guide of my youth?",
          "prayer": "Lord, be the guide of our children’s youth, leading their hearts toward You and wise choices, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-children-from-bondage-2",
          "order": 2,
          "title": "Family Confession",
          "scriptureReference": "Jeremiah 14:20",
          "scriptureText": "We acknowledge, O LORD, our wickedness, and the iniquity of our fathers: for we have sinned against thee.",
          "prayer": "Father, we acknowledge our family’s wrongs and seek Your forgiveness so healing can begin among us, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-children-from-bondage-3",
          "order": 3,
          "title": "Hearts Cleaving to You",
          "scriptureReference": "Jeremiah 13:11",
          "scriptureText": "For as the girdle cleaveth to the loins of a man, so have I caused to cleave unto me the whole house of Israel and the whole house of Judah, saith the LORD; that they might be unto me for a people, and for a name, and for a praise, and for a glory: but they would not hear.",
          "prayer": "Lord, cause our household to cleave to You, shaping our name by faithfulness and love in daily decisions, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-children-from-bondage-4",
          "order": 4,
          "title": "Return and Dwell",
          "scriptureReference": "Jeremiah 25:5",
          "scriptureText": "They said, Turn ye again now every one from his evil way, and from the evil of your doings, and dwell in the land that the LORD hath given unto you and to your fathers for ever and ever:",
          "prayer": "God, turn our children from harmful paths and help them dwell in Your ways, receiving the life You promise, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-children-from-bondage-5",
          "order": 5,
          "title": "Restoration of Home",
          "scriptureReference": "Jeremiah 32:15",
          "scriptureText": "For thus saith the LORD of hosts, the God of Israel; Houses and fields and vineyards shall be possessed again in this land.",
          "prayer": "Lord, restore what has been lost in our home, bringing back peace, safety, and a settled future for our family, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-children-from-bondage-6",
          "order": 6,
          "title": "Teach Obedience",
          "scriptureReference": "Jeremiah 11:4",
          "scriptureText": "Which I commanded your fathers in the day that I brought them forth out of the land of Egypt, from the iron furnace, saying, Obey my voice, and do them, according to all which I command you: so shall ye be my people, and I will be your God:",
          "prayer": "Father, teach our children to hear and obey Your voice so they become Your people, living under Your care, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-children-from-bondage-7",
          "order": 7,
          "title": "Cleanse Leaders",
          "scriptureReference": "Jeremiah 23:11",
          "scriptureText": "For both prophet and priest are profane; yea, in my house have I found their wickedness, saith the LORD.",
          "prayer": "Lord, cleanse the influences over our children, exposing false counsel and restoring holy guidance in our household, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "deliverance-for-children",
      "topicNumber": 94,
      "topicLabel": "Deliverance For Children",
      "category": "Marriage & family",
      "points": [
        {
          "id": "deliverance-for-children-1",
          "order": 1,
          "title": "Safe Refuge in Prayer",
          "scriptureReference": "Matthew 2:14",
          "scriptureText": "When he arose, he took the young child and his mother by night, and departed into Egypt:",
          "prayer": "Lord, protect our children as you guarded the young child and mother, keeping them safe through change and travel, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-for-children-2",
          "order": 2,
          "title": "Prayer for Healing in Prayer",
          "scriptureReference": "John 4:47",
          "scriptureText": "When he heard that Jesus was come out of Judaea into Galilee, he went unto him, and besought him that he would come down, and heal his son: for he was at the point of death.",
          "prayer": "Father, we ask healing for our children as you responded to a father's plea, bring restoration and health to their bodies and spirits, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-for-children-3",
          "order": 3,
          "title": "Home Wisdom",
          "scriptureReference": "Proverbs 14:1",
          "scriptureText": "Every wise woman buildeth her house: but the foolish plucketh it down with her hands.",
          "prayer": "Lord, grant the wise building of our homes through mothers and fathers who lead well, giving wisdom for every family choice, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-for-children-4",
          "order": 4,
          "title": "Childlike Faith",
          "scriptureReference": "Mark 10:15",
          "scriptureText": "Verily I say unto you, Whosoever shall not receive the kingdom of God as a little child, he shall not enter therein.",
          "prayer": "Give our children simple, trusting faith to receive your kingdom like little ones, shaping humility and dependence on you each day, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-for-children-5",
          "order": 5,
          "title": "Growing Character",
          "scriptureReference": "Proverbs 20:11",
          "scriptureText": "Even a child is known by his doings, whether his work be pure, and whether it be right.",
          "prayer": "Help our children show truth in their actions so their deeds reflect rightness and integrity before family and friends, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-for-children-6",
          "order": 6,
          "title": "Divine Guidance",
          "scriptureReference": "Matthew 2:9",
          "scriptureText": "When they had heard the king, they departed; and, lo, the star, which they saw in the east, went before them, till it came and stood over where the young child was.",
          "prayer": "Guide our family by your light as the star guided the Magi, directing our steps toward wise choices and protection, in Jesus’ name. Amen."
        },
        {
          "id": "deliverance-for-children-7",
          "order": 7,
          "title": "Lasting Peace",
          "scriptureReference": "Psalms 119:165",
          "scriptureText": "Great peace have they which love thy law: and nothing shall offend them.",
          "prayer": "Fill our children with love for your word that brings deep peace in our home and steadies their hearts daily, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "i-refuse-to-lose",
      "topicNumber": 95,
      "topicLabel": "I Refuse to Lose",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "i-refuse-to-lose-1",
          "order": 1,
          "title": "Rooted Restoration",
          "scriptureReference": "Isaiah 27:6",
          "scriptureText": "He shall cause them that come of Jacob to take root: Israel shall blossom and bud, and fill the face of the world with fruit.",
          "prayer": "Lord, help me take root again, blossom, and bear fruit through faithful steps and Your strength, in Jesus’ name. Amen."
        },
        {
          "id": "i-refuse-to-lose-2",
          "order": 2,
          "title": "Rivers of Renewal",
          "scriptureReference": "Isaiah 41:18",
          "scriptureText": "I will open rivers in high places, and fountains in the midst of the valleys: I will make the wilderness a pool of water, and the dry land springs of water.",
          "prayer": "Father, open rivers in high places and make dry ground yield so I can move forward with courage, in Jesus’ name. Amen."
        },
        {
          "id": "i-refuse-to-lose-3",
          "order": 3,
          "title": "Eyes Opened in Prayer",
          "scriptureReference": "Isaiah 42:7",
          "scriptureText": "To open the blind eyes, to bring out the prisoners from the prison, and them that sit in darkness out of the prison house.",
          "prayer": "Lord, open my blind eyes to see doors You provide, and free me from what keeps me stuck, in Jesus’ name. Amen."
        },
        {
          "id": "i-refuse-to-lose-4",
          "order": 4,
          "title": "Plow and Prepare",
          "scriptureReference": "Isaiah 28:24",
          "scriptureText": "Doth the plowman plow all day to sow? doth he open and break the clods of his ground?",
          "prayer": "God, give me patience to plow, break clods, and prepare ground for what You will grow through my steady work, in Jesus’ name. Amen."
        },
        {
          "id": "i-refuse-to-lose-5",
          "order": 5,
          "title": "Blessed Sowing",
          "scriptureReference": "Isaiah 32:20",
          "scriptureText": "Blessed are ye that sow beside all waters, that send forth thither the feet of the ox and the ass.",
          "prayer": "Lord, help me sow beside all waters and keep showing up faithfully, trusting You to multiply what seems small, in Jesus’ name. Amen."
        },
        {
          "id": "i-refuse-to-lose-6",
          "order": 6,
          "title": "Fruitful Turnaround",
          "scriptureReference": "Isaiah 29:17",
          "scriptureText": "Is it not yet a very little while, and Lebanon shall be turned into a fruitful field, and the fruitful field shall be esteemed as a forest?",
          "prayer": "Father, transform this season quickly; let barren places become fruitful so I can step into new fruitfulness with hope, in Jesus’ name. Amen."
        },
        {
          "id": "i-refuse-to-lose-7",
          "order": 7,
          "title": "Strength for Breakthrough",
          "scriptureReference": "Isaiah 33:23",
          "scriptureText": "Thy tacklings are loosed; they could not well strengthen their mast, they could not spread the sail: then is the prey of a great spoil divided; the lame take the prey.",
          "prayer": "Lord, untie what holds our efforts back and strengthen what is weak so we can claim hard-won progress, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "i-am-sentenced-to-victory-and-condemned-to-win",
      "topicNumber": 96,
      "topicLabel": "I Am Sentenced to Victory And Condemned to Win",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-1",
          "order": 1,
          "title": "Not Condemned",
          "scriptureReference": "John 3:18",
          "scriptureText": "He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.",
          "prayer": "Thank you that because I trust Christ I am not condemned; give me boldness and peace to stand firm, in Jesus’ name. Amen."
        },
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-2",
          "order": 2,
          "title": "Forgiven to Walk",
          "scriptureReference": "John 8:11",
          "scriptureText": "She said, No man, Lord. And Jesus said unto her, Neither do I condemn thee: go, and sin no more.",
          "prayer": "Thank you Jesus for not condemning me; help me to leave sin and walk in newness and courage, in Jesus’ name. Amen."
        },
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-3",
          "order": 3,
          "title": "Valiant Help",
          "scriptureReference": "Psalms 108:13",
          "scriptureText": "Through God we shall do valiantly: for he it is that shall tread down our enemies.",
          "prayer": "Lord, through you I will do valiantly; fight for my home and tread down attacks against us with wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-4",
          "order": 4,
          "title": "Return to Rest",
          "scriptureReference": "Psalms 116:7",
          "scriptureText": "Return unto thy rest, O my soul; for the LORD hath dealt bountifully with thee.",
          "prayer": "Father, help my weary heart return to rest and trust your bountiful care for me and my family, in Jesus’ name. Amen."
        },
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-5",
          "order": 5,
          "title": "Name for Defense",
          "scriptureReference": "Psalms 118:10",
          "scriptureText": "All nations compassed me about: but in the name of the LORD will I destroy them.",
          "prayer": "When troubles surround me, I stand in the Lord’s name and ask you to defend and preserve my household, in Jesus’ name. Amen."
        },
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-6",
          "order": 6,
          "title": "Rightful Justice",
          "scriptureReference": "Psalms 109:20",
          "scriptureText": "Let this be the reward of mine adversaries from the LORD, and of them that speak evil against my soul.",
          "prayer": "Lord, let your justice address those who oppose me and bring wise resolution so peace can be restored here, in Jesus’ name. Amen."
        },
        {
          "id": "i-am-sentenced-to-victory-and-condemned-to-win-7",
          "order": 7,
          "title": "Always Praise",
          "scriptureReference": "Psalms 113:1",
          "scriptureText": "Praise ye the LORD. Praise, O ye servants of the LORD, praise the name of the LORD.",
          "prayer": "I will praise you, Lord, among people, steadying my heart in worship and trusting your protection over home and life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "death-must-die",
      "topicNumber": 97,
      "topicLabel": "Death Must Die",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "death-must-die-1",
          "order": 1,
          "title": "Kept Through Correction",
          "scriptureReference": "Psalms 118:18",
          "scriptureText": "The LORD hath chastened me sore: but he hath not given me over unto death.",
          "prayer": "Father, thank You for correcting me without abandoning me; protect my life and household from final harm, keep us safe in Jesus’ name. Amen."
        },
        {
          "id": "death-must-die-2",
          "order": 2,
          "title": "God of Salvation",
          "scriptureReference": "Psalms 68:20",
          "scriptureText": "He that is our God is the God of salvation; and unto GOD the Lord belong the issues from death.",
          "prayer": "God of salvation, guard our home and lead us away from death’s outcomes, grant courage and deliverance to our family in Jesus’ name. Amen."
        },
        {
          "id": "death-must-die-3",
          "order": 3,
          "title": "Walk of Faith",
          "scriptureReference": "Hebrews 11:5",
          "scriptureText": "By faith Enoch was translated that he should not see death; and was not found, because God had translated him: for before his translation he had this testimony, that he pleased God.",
          "prayer": "Lord, help us walk by faith as Enoch did, sustaining life and granting boldness to stand firm in trials in Jesus’ name. Amen."
        },
        {
          "id": "death-must-die-4",
          "order": 4,
          "title": "Lead Through Darkness",
          "scriptureReference": "Jeremiah 2:6",
          "scriptureText": "Neither said they, Where is the LORD that brought us up out of the land of Egypt, that led us through the wilderness, through a land of deserts and of pits, through a land of drought, and of the shadow of death, through a land that no man passed through, and where no man dwelt?",
          "prayer": "Guide us through the shadowed places of life, bring us safely through danger and keep our home from harm in Jesus’ name. Amen."
        },
        {
          "id": "death-must-die-5",
          "order": 5,
          "title": "Choose the Right Way",
          "scriptureReference": "Proverbs 14:12",
          "scriptureText": "There is a way which seemeth right unto a man, but the end thereof are the ways of death.",
          "prayer": "Father, give us wisdom to reject paths that lead to ruin and guide our family into life-giving choices and peace in Jesus’ name. Amen."
        },
        {
          "id": "death-must-die-6",
          "order": 6,
          "title": "Closer Than a Brother",
          "scriptureReference": "Proverbs 18:24",
          "scriptureText": "A man that hath friends must shew himself friendly: and there is a friend that sticketh closer than a brother.",
          "prayer": "Thank You, God, for being a friend who stays close; comfort us, strengthen our courage, and keep our home secure in Jesus’ name. Amen."
        },
        {
          "id": "death-must-die-7",
          "order": 7,
          "title": "Release and Rescue",
          "scriptureReference": "Psalms 102:20",
          "scriptureText": "To hear the groaning of the prisoner; to loose those that are appointed to death;",
          "prayer": "Lord, hear the cries of those trapped by fear or oppression; break every chain and bring freedom and safety to us in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "wealth-must-change-hands",
      "topicNumber": 98,
      "topicLabel": "Wealth Must Change Hands",
      "category": "Work & provision",
      "points": [
        {
          "id": "wealth-must-change-hands-1",
          "order": 1,
          "title": "Trust in God's Hands",
          "scriptureReference": "John 13:3",
          "scriptureText": "Jesus knowing that the Father had given all things into his hands, and that he was come from God, and went to God;",
          "prayer": "Father, I trust that you hold all things and ask for steady provision and honest work, guiding my hands today, in Jesus’ name. Amen."
        },
        {
          "id": "wealth-must-change-hands-2",
          "order": 2,
          "title": "Build Secure Provision",
          "scriptureReference": "Proverbs 10:15",
          "scriptureText": "The rich man’s wealth is his strong city: the destruction of the poor is their poverty.",
          "prayer": "Lord, teach me to build security through diligent, honest effort so wealth becomes a safe city for my family, in Jesus’ name. Amen."
        },
        {
          "id": "wealth-must-change-hands-3",
          "order": 3,
          "title": "Reject Laziness, Work Diligently",
          "scriptureReference": "Proverbs 6:10",
          "scriptureText": "Yet a little sleep, a little slumber, a little folding of the hands to sleep:",
          "prayer": "God, give me energy and discipline to avoid folded hands and complete necessary work for steady provision, in Jesus’ name. Amen."
        },
        {
          "id": "wealth-must-change-hands-4",
          "order": 4,
          "title": "Wisdom With Commitments",
          "scriptureReference": "Proverbs 22:26",
          "scriptureText": "Be not thou one of them that strike hands, or of them that are sureties for debts.",
          "prayer": "Father, grant me wisdom to refuse risky guarantees and to manage debts responsibly so my household stays secure, in Jesus’ name. Amen."
        },
        {
          "id": "wealth-must-change-hands-5",
          "order": 5,
          "title": "Understanding Before Promises",
          "scriptureReference": "Proverbs 17:18",
          "scriptureText": "A man void of understanding striketh hands, and becometh surety in the presence of his friend.",
          "prayer": "Lord, give me understanding before I pledge or promise, protecting relationships and finances with honesty and care, in Jesus’ name. Amen."
        },
        {
          "id": "wealth-must-change-hands-6",
          "order": 6,
          "title": "Skill to Steward",
          "scriptureReference": "Psalms 119:73",
          "scriptureText": "Thy hands have made me and fashioned me: give me understanding, that I may learn thy commandments.",
          "prayer": "Creator, you fashioned me; please give understanding and skill to steward money and work with wisdom and faithfulness, in Jesus’ name. Amen."
        },
        {
          "id": "wealth-must-change-hands-7",
          "order": 7,
          "title": "Devotion in Daily Labor",
          "scriptureReference": "Psalms 141:2",
          "scriptureText": "Let my prayer be set forth before thee as incense; and the lifting up of my hands as the evening sacrifice.",
          "prayer": "Holy God, let my daily prayers and lifted hands keep my heart devoted while I labor honestly for provision, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "i-shall-laugh-last",
      "topicNumber": 99,
      "topicLabel": "I Shall Laugh Last",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "i-shall-laugh-last-1",
          "order": 1,
          "title": "Promise of Laughter",
          "scriptureReference": "Luke 6:21",
          "scriptureText": "Blessed are ye that hunger now: for ye shall be filled. Blessed are ye that weep now: for ye shall laugh.",
          "prayer": "Lord, turn my current tears into genuine laughter and renewed courage, and guide my faithful steps toward that hope, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-laugh-last-2",
          "order": 2,
          "title": "Unfailing Strength",
          "scriptureReference": "Isaiah 40:28",
          "scriptureText": "Hast thou not known? hast thou not heard, that the everlasting God, the LORD, the Creator of the ends of the earth, fainteth not, neither is weary? there is no searching of his understanding.",
          "prayer": "God, remind me you do not grow tired and will supply wisdom and strength for each obedient step I must take, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-laugh-last-3",
          "order": 3,
          "title": "Guiding Mercy",
          "scriptureReference": "Isaiah 49:10",
          "scriptureText": "They shall not hunger nor thirst; neither shall the heat nor sun smite them: for he that hath mercy on them shall lead them, even by the springs of water shall he guide them.",
          "prayer": "Father, lead me to the springs of refreshment and steady my feet so I can move forward in humble obedience, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-laugh-last-4",
          "order": 4,
          "title": "Rebuilt Foundations",
          "scriptureReference": "Isaiah 54:11",
          "scriptureText": "O thou afflicted, tossed with tempest, and not comforted, behold, I will lay thy stones with fair colours, and lay thy foundations with sapphires.",
          "prayer": "Lord, lay my foundations with care and beauty so I can rebuild with faith and practical effort day by day, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-laugh-last-5",
          "order": 5,
          "title": "New Growth",
          "scriptureReference": "Isaiah 55:13",
          "scriptureText": "Instead of the thorn shall come up the fir tree, and instead of the brier shall come up the myrtle tree: and it shall be to the LORD for a name, for an everlasting sign that shall not be cut off.",
          "prayer": "God, replace what has choked my progress with healthy growth that honors you and reminds me to keep working faithfully, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-laugh-last-6",
          "order": 6,
          "title": "End of Mourning",
          "scriptureReference": "Isaiah 60:19",
          "scriptureText": "The sun shall be no more thy light by day; neither for brightness shall the moon give light unto thee: but the LORD shall be unto thee an everlasting light, and thy God thy glory.",
          "prayer": "Father, let the days of sorrow shorten as your light guides my choices and restores what I must repair, in Jesus’ name. Amen."
        },
        {
          "id": "i-shall-laugh-last-7",
          "order": 7,
          "title": "Comfort Over Fear",
          "scriptureReference": "Isaiah 60:20",
          "scriptureText": "Thy sun shall no more go down; neither shall thy moon withdraw itself: for the LORD shall be thine everlasting light, and the days of thy mourning shall be ended.",
          "prayer": "Sovereign Lord, be my comfort when anxiety presses in and help me act with courage and steady trust, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "let-evil-stones-be-rolled-away",
      "topicNumber": 100,
      "topicLabel": "Let Evil Stones Be Rolled Away",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "let-evil-stones-be-rolled-away-1",
          "order": 1,
          "title": "Fresh Return",
          "scriptureReference": "Jeremiah 4:1",
          "scriptureText": "If thou wilt return, O Israel, saith the LORD, return unto me: and if thou wilt put away thine abominations out of my sight, then shalt thou not remove.",
          "prayer": "Lord, help me truly return to you and put away what blocks progress so new paths open in Jesus’ name. Amen."
        },
        {
          "id": "let-evil-stones-be-rolled-away-2",
          "order": 2,
          "title": "Motherly Comfort",
          "scriptureReference": "Isaiah 66:13",
          "scriptureText": "As one whom his mother comforteth, so will I comfort you; and ye shall be comforted in Jerusalem.",
          "prayer": "Father, hold me like a comforted child and soothe the hurt that keeps me stuck, restoring courage for the next step in Jesus’ name. Amen."
        },
        {
          "id": "let-evil-stones-be-rolled-away-3",
          "order": 3,
          "title": "Promise of the Spirit",
          "scriptureReference": "John 16:7",
          "scriptureText": "Nevertheless I tell you the truth; It is expedient for you that I go away: for if I go not away, the Comforter will not come unto you; but if I depart, I will send him unto you.",
          "prayer": "Jesus, send your Spirit to guide my choices and bring wisdom for the practical work needed to move forward in Jesus’ name. Amen."
        },
        {
          "id": "let-evil-stones-be-rolled-away-4",
          "order": 4,
          "title": "Pruning for Growth",
          "scriptureReference": "John 15:2",
          "scriptureText": "Every branch in me that beareth not fruit he taketh away: and every branch that beareth fruit, he purgeth it, that it may bring forth more fruit.",
          "prayer": "Father, prune what drains my energy so I can bear healthier fruit and press on with steady, faithful effort in Jesus’ name. Amen."
        },
        {
          "id": "let-evil-stones-be-rolled-away-5",
          "order": 5,
          "title": "Deep Roots",
          "scriptureReference": "Jeremiah 17:8",
          "scriptureText": "For he shall be as a tree planted by the waters, and that spreadeth out her roots by the river, and shall not see when heat cometh, but her leaf shall be green; and shall not be careful in the year of drought, neither shall cease from yielding fruit.",
          "prayer": "Lord, ground me like a tree by living streams so I stay fruitful through seasons of change and challenge in Jesus’ name. Amen."
        },
        {
          "id": "let-evil-stones-be-rolled-away-6",
          "order": 6,
          "title": "Rebuild Daily Life",
          "scriptureReference": "Jeremiah 29:5",
          "scriptureText": "Build ye houses, and dwell in them; and plant gardens, and eat the fruit of them;",
          "prayer": "God, help me plan and rebuild my daily routines and home life with steady care, creating a stable foundation for progress in Jesus’ name. Amen."
        },
        {
          "id": "let-evil-stones-be-rolled-away-7",
          "order": 7,
          "title": "Mercy Over Judgment",
          "scriptureReference": "James 2:13",
          "scriptureText": "For he shall have judgment without mercy, that hath shewed no mercy; and mercy rejoiceth against judgment.",
          "prayer": "Lord, teach me mercy in my decisions and actions so relationships and opportunities can be restored as I faithfully do the work in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "baptism-of-promotions-and-testimonies",
      "topicNumber": 101,
      "topicLabel": "Baptism of Promotions And Testimonies",
      "category": "Work & provision",
      "points": [
        {
          "id": "baptism-of-promotions-and-testimonies-1",
          "order": 1,
          "title": "Ground of Baptisms",
          "scriptureReference": "Hebrews 6:2",
          "scriptureText": "Of the doctrine of baptisms, and of laying on of hands, and of resurrection of the dead, and of eternal judgment.",
          "prayer": "Lord, teach me the sincere foundation of baptisms and faithful steps as I pursue honest work and growth, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-promotions-and-testimonies-2",
          "order": 2,
          "title": "Daily Provision",
          "scriptureReference": "John 21:13",
          "scriptureText": "Jesus then cometh, and taketh bread, and giveth them, and fish likewise.",
          "prayer": "Jesus, you took bread and gave it to them; provide for my daily needs and strengthen diligent effort at work, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-promotions-and-testimonies-3",
          "order": 3,
          "title": "Finish His Work",
          "scriptureReference": "John 4:34",
          "scriptureText": "Jesus saith unto them, My meat is to do the will of him that sent me, and to finish his work.",
          "prayer": "Father, make my work align with your will and help me finish tasks faithfully for your purposes and provision, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-promotions-and-testimonies-4",
          "order": 4,
          "title": "Worthwhile Labor",
          "scriptureReference": "John 6:27",
          "scriptureText": "Labour not for the meat which perisheth, but for that meat which endureth unto everlasting life, which the Son of man shall give unto you: for him hath God the Father sealed.",
          "prayer": "Lord, guide my labor toward lasting value and wisdom for money and responsibility, not fleeting gain but true provision, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-promotions-and-testimonies-5",
          "order": 5,
          "title": "Faith as Work",
          "scriptureReference": "John 6:29",
          "scriptureText": "Jesus answered and said unto them, This is the work of God, that ye believe on him whom he hath sent.",
          "prayer": "Help me trust Jesus as my central work, believing shapes my diligence and wise responsibility in daily tasks, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-promotions-and-testimonies-6",
          "order": 6,
          "title": "Bread of Life",
          "scriptureReference": "John 6:33",
          "scriptureText": "For the bread of God is he which cometh down from heaven, and giveth life unto the world.",
          "prayer": "Father, feed me with your bread that gives life, so my study and work bear lasting fruit and wise provision, in Jesus’ name. Amen."
        },
        {
          "id": "baptism-of-promotions-and-testimonies-7",
          "order": 7,
          "title": "Manifested Works",
          "scriptureReference": "John 9:3",
          "scriptureText": "Jesus answered, Neither hath this man sinned, nor his parents: but that the works of God should be made manifest in him.",
          "prayer": "Use my circumstances to reveal your works; empower my honest effort, learning, and faithful progress for your glory, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "with-healing-in-his-wings",
      "topicNumber": 102,
      "topicLabel": "With Healing in His Wings",
      "category": "Healing & wholeness",
      "points": [
        {
          "id": "with-healing-in-his-wings-1",
          "order": 1,
          "title": "Tree of Life Hope",
          "scriptureReference": "Revelation 22:2",
          "scriptureText": "In the midst of the street of it, and on either side of the river, was there the tree of life, which bare twelve manner of fruits, and yielded her fruit every month: and the leaves of the tree were for the healing of the nations.",
          "prayer": "Lord, let your life-giving care surround my body and bring steady healing and comfort as I recover, in Jesus’ name. Amen."
        },
        {
          "id": "with-healing-in-his-wings-2",
          "order": 2,
          "title": "Peace That Unites",
          "scriptureReference": "Ephesians 2:14",
          "scriptureText": "For he is our peace, who hath made both one, and hath broken down the middle wall of partition between us;",
          "prayer": "Father, be my peace that removes isolation and calms my anxious heart, giving wise guidance for care and rest, in Jesus’ name. Amen."
        },
        {
          "id": "with-healing-in-his-wings-3",
          "order": 3,
          "title": "Flourish in Peace",
          "scriptureReference": "Psalms 72:7",
          "scriptureText": "In his days shall the righteous flourish; and abundance of peace so long as the moon endureth.",
          "prayer": "God, help me to flourish in your peace despite weakness, restoring strength day by day and hope for the future, in Jesus’ name. Amen."
        },
        {
          "id": "with-healing-in-his-wings-4",
          "order": 4,
          "title": "Mend the Breaches",
          "scriptureReference": "Psalms 60:2",
          "scriptureText": "Thou hast made the earth to tremble; thou hast broken it: heal the breaches thereof; for it shaketh.",
          "prayer": "Lord, heal the breaches in my body and heart, mend what is broken, and guide caregivers to wise choices and skill, in Jesus’ name. Amen."
        },
        {
          "id": "with-healing-in-his-wings-5",
          "order": 5,
          "title": "Comfort in Fear",
          "scriptureReference": "Psalms 55:4",
          "scriptureText": "My heart is sore pained within me: and the terrors of death are fallen upon me.",
          "prayer": "Father, my heart is heavy and fear presses in; please lift my spirit, steady my thoughts, and give calm courage, in Jesus’ name. Amen."
        },
        {
          "id": "with-healing-in-his-wings-6",
          "order": 6,
          "title": "Unfailing Strength in Prayer",
          "scriptureReference": "Isaiah 42:4",
          "scriptureText": "He shall not fail nor be discouraged, till he have set judgment in the earth: and the isles shall wait for his law.",
          "prayer": "Lord, when I grow weary do not let me fail or be discouraged; uphold me with patient strength for healing, in Jesus’ name. Amen."
        },
        {
          "id": "with-healing-in-his-wings-7",
          "order": 7,
          "title": "Encouragement of Recovery",
          "scriptureReference": "Isaiah 39:1",
          "scriptureText": "At that time Merodachbaladan, the son of Baladan, king of Babylon, sent letters and a present to Hezekiah: for he had heard that he had been sick, and was recovered.",
          "prayer": "God, as You brought restoration before, grant me recovery now, bless medical care, and fill me with thankful trust in Your timing, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "my-haman-shall-die-in-my-place",
      "topicNumber": 103,
      "topicLabel": "My Haman Shall Die in My Place",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "my-haman-shall-die-in-my-place-1",
          "order": 1,
          "title": "Guard Our Dwelling",
          "scriptureReference": "Proverbs 24:15",
          "scriptureText": "Lay not wait, O wicked man, against the dwelling of the righteous; spoil not his resting place:",
          "prayer": "Lord, guard my home; let no one lie in wait against our dwelling, keep our rest and peace, in Jesus’ name. Amen."
        },
        {
          "id": "my-haman-shall-die-in-my-place-2",
          "order": 2,
          "title": "Vindicate Against Surroundings",
          "scriptureReference": "Psalms 118:12",
          "scriptureText": "They compassed me about like bees; they are quenched as the fire of thorns: for in the name of the LORD I will destroy them.",
          "prayer": "Father, when troubles surround me like bees, vindicate and destroy threats for my safety and family, in Jesus’ name. Amen."
        },
        {
          "id": "my-haman-shall-die-in-my-place-3",
          "order": 3,
          "title": "No Place Hidden",
          "scriptureReference": "Jeremiah 23:24",
          "scriptureText": "Can any hide himself in secret places that I shall not see him? saith the LORD. Do not I fill heaven and earth? saith the LORD.",
          "prayer": "God, you see what I cannot; expose and remove hidden dangers from our lives and homes, bring justice, in Jesus’ name. Amen."
        },
        {
          "id": "my-haman-shall-die-in-my-place-4",
          "order": 4,
          "title": "Speak What Is Right",
          "scriptureReference": "Isaiah 45:19",
          "scriptureText": "I have not spoken in secret, in a dark place of the earth: I said not unto the seed of Jacob, Seek ye me in vain: I the LORD speak righteousness, I declare things that are right.",
          "prayer": "Lord, speak clearly to my heart and household, declare what is right and guide our steps in wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "my-haman-shall-die-in-my-place-5",
          "order": 5,
          "title": "Lead to Quiet Rest",
          "scriptureReference": "Matthew 14:13",
          "scriptureText": "When Jesus heard of it, he departed thence by ship into a desert place apart: and when the people had heard thereof, they followed him on foot out of the cities.",
          "prayer": "Jesus, lead us to quiet places when we are overwhelmed; restore our strength and peace in solitude, in Jesus’ name. Amen."
        },
        {
          "id": "my-haman-shall-die-in-my-place-6",
          "order": 6,
          "title": "Send Faithful Helpers",
          "scriptureReference": "Luke 10:1",
          "scriptureText": "After these things the LORD appointed other seventy also, and sent them two and two before his face into every city and place, whither he himself would come.",
          "prayer": "Father, send faithful helpers and wise allies to watch over our household and stand with us in every trial, in Jesus’ name. Amen."
        },
        {
          "id": "my-haman-shall-die-in-my-place-7",
          "order": 7,
          "title": "Rejoice in the Day",
          "scriptureReference": "Psalms 118:24",
          "scriptureText": "This is the day which the LORD hath made; we will rejoice and be glad in it.",
          "prayer": "Help us rejoice in each day you give; let peace reign in our home and hearts, thank you, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-destiny-killers",
      "topicNumber": 104,
      "topicLabel": "Power Against Destiny Killers",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-destiny-killers-1",
          "order": 1,
          "title": "Grateful Exaltation",
          "scriptureReference": "Psalms 118:28",
          "scriptureText": "Thou art my God, and I will praise thee: thou art my God, I will exalt thee.",
          "prayer": "You are my God; I will praise and exalt you for your light and faithful presence in my life, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-destiny-killers-2",
          "order": 2,
          "title": "Enduring Name",
          "scriptureReference": "Psalms 135:13",
          "scriptureText": "Thy name, O LORD, endureth for ever; and thy memorial, O LORD, throughout all generations.",
          "prayer": "Your name endures forever, Lord; remind us of your faithful care and steady justice over our lives and home, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-destiny-killers-3",
          "order": 3,
          "title": "Guardian of the Home",
          "scriptureReference": "Psalms 121:7",
          "scriptureText": "The LORD shall preserve thee from all evil: he shall preserve thy soul.",
          "prayer": "Lord, preserve my home and family from harm and keep our hearts safe under your care, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-destiny-killers-4",
          "order": 4,
          "title": "Guard Against Deceit in Prayer",
          "scriptureReference": "Psalms 12:3",
          "scriptureText": "The LORD shall cut off all flattering lips, and the tongue that speaketh proud things:",
          "prayer": "Silence flattering and proud words that harm our household, Lord, and give us truth-speaking hearts and peace, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-destiny-killers-5",
          "order": 5,
          "title": "Teach Me Your Ways",
          "scriptureReference": "Psalms 119:108",
          "scriptureText": "Accept, I beseech thee, the freewill offerings of my mouth, O LORD, and teach me thy judgments.",
          "prayer": "Accept my humble words, Lord, and teach me your wisdom so I can live with courage and truth, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-destiny-killers-6",
          "order": 6,
          "title": "Attentive Father",
          "scriptureReference": "Psalms 130:2",
          "scriptureText": "Lord, hear my voice: let thine ears be attentive to the voice of my supplications.",
          "prayer": "Father, hear my voice and turn your attentive ear to us now as we seek wisdom and peace, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-destiny-killers-7",
          "order": 7,
          "title": "Patient Watchfulness",
          "scriptureReference": "Psalms 130:6",
          "scriptureText": "My soul waiteth for the Lord more than they that watch for the morning: I say, more than they that watch for the morning.",
          "prayer": "My soul waits for you, Lord; strengthen our patient hope as we watch and trust your morning mercies, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "defeating-defeat",
      "topicNumber": 105,
      "topicLabel": "Defeating Defeat",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "defeating-defeat-1",
          "order": 1,
          "title": "Night of Lament",
          "scriptureReference": "Lamentations 1:2",
          "scriptureText": "She weepeth sore in the night, and her tears are on her cheeks: among all her lovers she hath none to comfort her: all her friends have dealt treacherously with her, they are become her enemies.",
          "prayer": "God, I bring this night of tears and loneliness to you, asking your comfort and tender restoration, help me rise, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-defeat-2",
          "order": 2,
          "title": "Faint Heart, Renewed",
          "scriptureReference": "Jeremiah 8:18",
          "scriptureText": "When I would comfort myself against sorrow, my heart is faint in me.",
          "prayer": "Lord, when my heart grows faint with grief, revive my strength and steady my steps toward faithful action and hope, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-defeat-3",
          "order": 3,
          "title": "Persistent Seeking",
          "scriptureReference": "Luke 11:10",
          "scriptureText": "For every one that asketh receiveth; and he that seeketh findeth; and to him that knocketh it shall be opened.",
          "prayer": "Father, teach me to ask, seek, and knock with persistent faith, open doors for wise obedience and progress, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-defeat-4",
          "order": 4,
          "title": "Called and Led",
          "scriptureReference": "John 10:3",
          "scriptureText": "To him the porter openeth; and the sheep hear his voice: and he calleth his own sheep by name, and leadeth them out.",
          "prayer": "Shepherd, you know my name and lead me out of this stuck place; give clear steps and courage now, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-defeat-5",
          "order": 5,
          "title": "Abide to Bear Fruit",
          "scriptureReference": "John 15:4",
          "scriptureText": "Abide in me, and I in you. As the branch cannot bear fruit of itself, except it abide in the vine; no more can ye, except ye abide in me.",
          "prayer": "Lord, help me abide in you daily so my efforts bear lasting fruit as I work obediently toward restoration, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-defeat-6",
          "order": 6,
          "title": "Dying to Rise",
          "scriptureReference": "John 12:24",
          "scriptureText": "Verily, verily, I say unto you, Except a corn of wheat fall into the ground and die, it abideth alone: but if it die, it bringeth forth much fruit.",
          "prayer": "Father, teach me to let go of what blocks growth so new outcomes and multiplied fruit can emerge, in Jesus’ name. Amen."
        },
        {
          "id": "defeating-defeat-7",
          "order": 7,
          "title": "Pride Scattered",
          "scriptureReference": "Luke 1:51",
          "scriptureText": "He hath shewed strength with his arm; he hath scattered the proud in the imagination of their hearts.",
          "prayer": "Mighty God, show your strength for this fresh start, scatter pride and obstacles so restoration and honorable progress follow, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "releasing-goods-from-the-house-of-the-strongman",
      "topicNumber": 106,
      "topicLabel": "Releasing Goods From the House of the Strongman",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-1",
          "order": 1,
          "title": "Grateful Protection",
          "scriptureReference": "Psalms 75:1",
          "scriptureText": "Unto thee, O God, do we give thanks, unto thee do we give thanks: for that thy name is near thy wondrous works declare.",
          "prayer": "We thank you for your nearness, Lord; guard our home and give wise courage to stand firm, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-2",
          "order": 2,
          "title": "Blessing the Giver",
          "scriptureReference": "Proverbs 22:9",
          "scriptureText": "He that hath a bountiful eye shall be blessed; for he giveth of his bread to the poor.",
          "prayer": "Fill us with a generous heart to share with neighbors, and bless our provision so we steward well, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-3",
          "order": 3,
          "title": "Peaceful Provision",
          "scriptureReference": "Psalms 127:2",
          "scriptureText": "It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep.",
          "prayer": "Teach us to trust you rather than anxious toil, grant needed rest and contentment for our household, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-4",
          "order": 4,
          "title": "Secure Dwelling",
          "scriptureReference": "Isaiah 33:16",
          "scriptureText": "He shall dwell on high: his place of defence shall be the munitions of rocks: bread shall be given him; his waters shall be sure.",
          "prayer": "May our place be lifted high, protected by your strength, with steady provision and sure refreshment for our family, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-5",
          "order": 5,
          "title": "Heavenly Treasure",
          "scriptureReference": "Luke 12:33",
          "scriptureText": "Sell that ye have, and give alms; provide yourselves bags which wax not old, a treasure in the heavens that faileth not, where no thief approacheth, neither moth corrupteth.",
          "prayer": "Help us to sell self-interest and invest in lasting generosity, using our resources for others and your kingdom, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-6",
          "order": 6,
          "title": "Advocate for Justice",
          "scriptureReference": "Psalms 10:14",
          "scriptureText": "Thou hast seen it; for thou beholdest mischief and spite, to requite it with thy hand: the poor committeth himself unto thee; thou art the helper of the fatherless.",
          "prayer": "You see injustice and hear the poor; bring honest recovery, protect the vulnerable, and be their faithful helper, in Jesus’ name. Amen."
        },
        {
          "id": "releasing-goods-from-the-house-of-the-strongman-7",
          "order": 7,
          "title": "Guard Our Steps",
          "scriptureReference": "Psalms 141:9",
          "scriptureText": "Keep me from the snares which they have laid for me, and the gins of the workers of iniquity.",
          "prayer": "Keep us from hidden snares and schemes of wrongdoing; give discernment, courage, and steady hands to manage well, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "open-doors",
      "topicNumber": 107,
      "topicLabel": "Open Doors",
      "category": "Breakthrough & restoration",
      "points": [
        {
          "id": "open-doors-1",
          "order": 1,
          "title": "Prepared by Counsel",
          "scriptureReference": "Jeremiah 32:19",
          "scriptureText": "Great in counsel, and mighty in work: for thine eyes are open upon all the ways of the sons of men: to give every one according to his ways, and according to the fruit of his doings:",
          "prayer": "Lord, prepare us with wise counsel and steadfast hearts to steward new openings and tests you give, in Jesus’ name. Amen."
        },
        {
          "id": "open-doors-2",
          "order": 2,
          "title": "Seeking Right Openings",
          "scriptureReference": "Luke 13:25",
          "scriptureText": "When once the master of the house is risen up, and hath shut to the door, and ye begin to stand without, and to knock at the door, saying, Lord, Lord, open unto us; and he shall answer and say unto you, I know you not whence ye are:",
          "prayer": "Father, teach us to ask, seek, and knock for the right openings, guiding our steps toward faithful opportunities, in Jesus’ name. Amen."
        },
        {
          "id": "open-doors-3",
          "order": 3,
          "title": "Courage at Closed Doors",
          "scriptureReference": "Matthew 7:7",
          "scriptureText": "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:",
          "prayer": "When doors seem shut, grant courage to persevere, knock wisely, and act obediently so we are not left outside, in Jesus’ name. Amen."
        },
        {
          "id": "open-doors-4",
          "order": 4,
          "title": "Discern Heavenly Guide",
          "scriptureReference": "Matthew 7:8",
          "scriptureText": "For every one that asketh receiveth; and he that seeketh findeth; and to him that knocketh it shall be opened.",
          "prayer": "Open our eyes to heavenly guidance and help us discern which open doors come from you and which require patience, in Jesus’ name. Amen."
        },
        {
          "id": "open-doors-5",
          "order": 5,
          "title": "Patient Persistence",
          "scriptureReference": "Jeremiah 50:25",
          "scriptureText": "The LORD hath opened his armoury, and hath brought forth the weapons of his indignation: for this is the work of the Lord GOD of hosts in the land of the Chaldeans.",
          "prayer": "Remind us that persistence is met with openings; strengthen patient knocking and hopeful seeking amid delays, in Jesus’ name. Amen."
        },
        {
          "id": "open-doors-6",
          "order": 6,
          "title": "Fruitful Purpose",
          "scriptureReference": "Psalms 78:23",
          "scriptureText": "Though he had commanded the clouds from above, and opened the doors of heaven,",
          "prayer": "Father, use fresh openings so our work bears lasting fruit for your glory and blesses others through us, in Jesus’ name. Amen."
        },
        {
          "id": "open-doors-7",
          "order": 7,
          "title": "Humble Stewardship",
          "scriptureReference": "John 7:4",
          "scriptureText": "For there is no man that doeth any thing in secret, and he himself seeketh to be known openly. If thou do these things, shew thyself to the world.",
          "prayer": "Grant humble stewardship when doors are entrusted to us, that we serve faithfully as keepers of opportunity and blessing, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "breaking-anti-marriage-yokes-1",
      "topicNumber": 108,
      "topicLabel": "Breaking Anti-marriage Yokes [1]",
      "category": "Marriage & family",
      "points": [
        {
          "id": "breaking-anti-marriage-yokes-1-1",
          "order": 1,
          "title": "Follow and Serve",
          "scriptureReference": "John 12:26",
          "scriptureText": "If any man serve me, let him follow me; and where I am, there shall also my servant be: if any man serve me, him will my Father honour.",
          "prayer": "Lord, help me and my spouse to follow and serve you humbly, letting your Father honor our home and choices, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-1-2",
          "order": 2,
          "title": "Christ, Our Guide",
          "scriptureReference": "John 14:6",
          "scriptureText": "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
          "prayer": "Jesus, be our way, truth, and life; guide our words and decisions toward unity and wise boundaries in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-1-3",
          "order": 3,
          "title": "Friends Revealing Truth",
          "scriptureReference": "John 15:15",
          "scriptureText": "Henceforth I call you not servants; for the servant knoweth not what his lord doeth: but I have called you friends; for all things that I have heard of my Father I have made known unto you.",
          "prayer": "Father, teach us to be friends who share truth gently, rebuilding trust and healthy boundaries within our marriage, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-1-4",
          "order": 4,
          "title": "Pray with Clarity",
          "scriptureReference": "John 16:26",
          "scriptureText": "At that day ye shall ask in my name: and I say not unto you, that I will pray the Father for you:",
          "prayer": "Holy Spirit, teach us to pray with courage and clarity, bringing wisdom for peaceful marriage decisions and godly speech, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-1-5",
          "order": 5,
          "title": "Unity That Witnesses",
          "scriptureReference": "John 17:21",
          "scriptureText": "That they all may be one; as thou, Father, art in me, and I in thee, that they also may be one in us: that the world may believe that thou hast sent me.",
          "prayer": "Lord, knit us into oneness like you and the Father, so our home reflects your love and honors you, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-1-6",
          "order": 6,
          "title": "Love Recommitted",
          "scriptureReference": "John 21:17",
          "scriptureText": "He saith unto him the third time, Simon, son of Jonas, lovest thou me? Peter was grieved because he said unto him the third time, Lovest thou me? And he said unto him, Lord, thou knowest all things; thou knowest that I love thee. Jesus saith unto him, Feed my sheep.",
          "prayer": "Gracious Lord, renew my love and care for my spouse, teach me to shepherd our relationship with patience and truth, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-1-7",
          "order": 7,
          "title": "Saved by Love",
          "scriptureReference": "John 3:16",
          "scriptureText": "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
          "prayer": "Heavenly Father, help our marriage rest in your great love, shaping mercy, grace, and faithful choices between us, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "breaking-anti-marriage-yokes-2",
      "topicNumber": 109,
      "topicLabel": "Breaking Anti-marriage Yokes [2]",
      "category": "Marriage & family",
      "points": [
        {
          "id": "breaking-anti-marriage-yokes-2-1",
          "order": 1,
          "title": "Humble Decision Making",
          "scriptureReference": "John 5:30",
          "scriptureText": "I can of mine own self do nothing: as I hear, I judge: and my judgment is just; because I seek not mine own will, but the will of the Father which hath sent me.",
          "prayer": "Give our household humble hearts to seek your will above personal agendas, shaping wise decisions and gentle words toward each other, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-2-2",
          "order": 2,
          "title": "Unconditional Welcome",
          "scriptureReference": "John 6:37",
          "scriptureText": "All that the Father giveth me shall come to me; and him that cometh to me I will in no wise cast out.",
          "prayer": "Help us to welcome each family member without rejection, extending grace and patience while we rebuild trust and kindness, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-2-3",
          "order": 3,
          "title": "Father Knows Needs",
          "scriptureReference": "Luke 12:30",
          "scriptureText": "For all these things do the nations of the world seek after: and your Father knoweth that ye have need of these things.",
          "prayer": "Calm our anxious plans and remind us you know our needs, so we choose what brings peace and wise provision, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-2-4",
          "order": 4,
          "title": "Single Loyal Heart",
          "scriptureReference": "Luke 16:13",
          "scriptureText": "No servant can serve two masters: for either he will hate the one, and love the other; or else he will hold to the one, and despise the other. Ye cannot serve God and mammon.",
          "prayer": "Guard our loyalties so no worldly pressure divides our marriage, help us choose God’s purposes together with clear boundaries, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-2-5",
          "order": 5,
          "title": "Honour Christ's Lead",
          "scriptureReference": "John 5:23",
          "scriptureText": "That all men should honour the Son, even as they honour the Father. He that honoureth not the Son honoureth not the Father which hath sent him.",
          "prayer": "Teach us to honor Christ in our home decisions and speech, making his ways the standard for love and respect, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-2-6",
          "order": 6,
          "title": "Taught By the Father",
          "scriptureReference": "John 6:45",
          "scriptureText": "It is written in the prophets, And they shall be all taught of God. Every man therefore that hath heard, and hath learned of the Father, cometh unto me.",
          "prayer": "Open our hearts to learn from the Father through Scripture and one another, guiding boundaries and humility in daily family life, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-anti-marriage-yokes-2-7",
          "order": 7,
          "title": "Revealed Wisdom",
          "scriptureReference": "Luke 10:21",
          "scriptureText": "In that hour Jesus rejoiced in spirit, and said, I thank thee, O Father, Lord of heaven and earth, that thou hast hid these things from the wise and prudent, and hast revealed them unto babes: even so, Father; for so it seemed good in thy sight.",
          "prayer": "Thank you for revealing simple truths to us; help our words reflect your wisdom and heal relationships with steady, loving choices, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-to-excel-in-examination",
      "topicNumber": 110,
      "topicLabel": "Power to Excel in Examination",
      "category": "Work & provision",
      "points": [
        {
          "id": "power-to-excel-in-examination-1",
          "order": 1,
          "title": "Shining Diligence",
          "scriptureReference": "Matthew 5:16",
          "scriptureText": "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
          "prayer": "Help me do my good work faithfully so others see and praise you through my effort, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-excel-in-examination-2",
          "order": 2,
          "title": "Completed Work Assurance",
          "scriptureReference": "Philippians 1:6",
          "scriptureText": "Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ:",
          "prayer": "Thank you for starting good work in me; finish and strengthen my study and effort each day, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-excel-in-examination-3",
          "order": 3,
          "title": "Purposeful Holding",
          "scriptureReference": "Philippians 2:16",
          "scriptureText": "Holding forth the word of life; that I may rejoice in the day of Christ, that I have not run in vain, neither laboured in vain.",
          "prayer": "Keep me faithful to what I know is true so my study and labor are not wasted, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-excel-in-examination-4",
          "order": 4,
          "title": "Seasonal Preparation",
          "scriptureReference": "Proverbs 10:5",
          "scriptureText": "He that gathereth in summer is a wise son: but he that sleepeth in harvest is a son that causeth shame.",
          "prayer": "Give me wisdom to prepare now, gathering what I need in study and work during the right season, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-excel-in-examination-5",
          "order": 5,
          "title": "Satisfying Labor",
          "scriptureReference": "Proverbs 12:11",
          "scriptureText": "He that tilleth his land shall be satisfied with bread: but he that followeth vain persons is void of understanding.",
          "prayer": "Bless my honest work so my effort provides for needs and teaches me steady, humble diligence, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-excel-in-examination-6",
          "order": 6,
          "title": "Valued Diligence",
          "scriptureReference": "Proverbs 12:27",
          "scriptureText": "The slothful man roasteth not that which he took in hunting: but the substance of a diligent man is precious.",
          "prayer": "Help me treasure steady effort, using time wisely so my work becomes dependable and cherished, in Jesus’ name. Amen."
        },
        {
          "id": "power-to-excel-in-examination-7",
          "order": 7,
          "title": "Seeking Good Reward",
          "scriptureReference": "Proverbs 11:27",
          "scriptureText": "He that diligently seeketh good procureth favour: but he that seeketh mischief, it shall come unto him.",
          "prayer": "Lead me to seek good things that bring favor, guiding my study and honest work with wise decisions, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-household-witchcraft",
      "topicNumber": 111,
      "topicLabel": "Power Against Household Witchcraft",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-household-witchcraft-1",
          "order": 1,
          "title": "Heard in Supplication",
          "scriptureReference": "Psalms 140:6",
          "scriptureText": "I said unto the LORD, Thou art my God: hear the voice of my supplications, O LORD.",
          "prayer": "Lord, you are my God; hear my honest prayer for safety and peace over my home and family, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-household-witchcraft-2",
          "order": 2,
          "title": "Block Wicked Devices",
          "scriptureReference": "Psalms 140:8",
          "scriptureText": "Grant not, O LORD, the desires of the wicked: further not his wicked device; lest they exalt themselves. Selah.",
          "prayer": "Father, do not grant the desires of the wicked or further their schemes; protect our household from harm and shame, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-household-witchcraft-3",
          "order": 3,
          "title": "Swift Help Now",
          "scriptureReference": "Psalms 141:1",
          "scriptureText": "Lord, I cry unto thee: make haste unto me; give ear unto my voice, when I cry unto thee.",
          "prayer": "Lord, I cry to you; hurry and listen to my voice, bringing wisdom and courage to stand firm in our home, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-household-witchcraft-4",
          "order": 4,
          "title": "Uphold the Bowed",
          "scriptureReference": "Psalms 145:14",
          "scriptureText": "The LORD upholdeth all that fall, and raiseth up all those that be bowed down.",
          "prayer": "Sovereign God, uphold everyone bowed down in our household, lift our spirits and restore peace, giving strength to carry on, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-household-witchcraft-5",
          "order": 5,
          "title": "Gather the Outcasts",
          "scriptureReference": "Psalms 147:2",
          "scriptureText": "The LORD doth build up Jerusalem: he gathereth together the outcasts of Israel.",
          "prayer": "Lord, build up our home and gather the lonely and rejected here, turning hearts toward your shelter and truth, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-household-witchcraft-6",
          "order": 6,
          "title": "Leap Over Walls",
          "scriptureReference": "Psalms 18:29",
          "scriptureText": "For by thee I have run through a troop; and by my God have I leaped over a wall.",
          "prayer": "Father, by your power we will run through obstacles and leap over walls of fear, moving forward in faith and clarity, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-household-witchcraft-7",
          "order": 7,
          "title": "God, My Buckler",
          "scriptureReference": "Psalms 18:30",
          "scriptureText": "As for God, his way is perfect: the word of the LORD is tried: he is a buckler to all those that trust in him.",
          "prayer": "God, your way is perfect; be our shield and refuge as we trust you for protection and wise discernment in daily life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-the-spirit-of-the-snail",
      "topicNumber": 112,
      "topicLabel": "Power Against The Spirit of The Snail",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-the-spirit-of-the-snail-1",
          "order": 1,
          "title": "Wisdom of God",
          "scriptureReference": "Psalms 19:7",
          "scriptureText": "The law of the LORD is perfect, converting the soul: the testimony of the LORD is sure, making wise the simple.",
          "prayer": "Lord, let your perfect law shape my heart and give simple wisdom to stand firm and choose rightly in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-the-snail-2",
          "order": 2,
          "title": "Eyes Toward You",
          "scriptureReference": "Psalms 25:15",
          "scriptureText": "Mine eyes are ever toward the LORD; for he shall pluck my feet out of the net.",
          "prayer": "My eyes stay on you; please pluck my feet from hidden nets and steady my walk in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-the-snail-3",
          "order": 3,
          "title": "Integrity and Trust",
          "scriptureReference": "Psalms 26:1",
          "scriptureText": "Judge me, O LORD; for I have walked in mine integrity: I have trusted also in the LORD; therefore I shall not slide.",
          "prayer": "Judge my heart, Lord, help me walk with integrity and trust so I will not slide from your ways in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-the-snail-4",
          "order": 4,
          "title": "King of Hosts",
          "scriptureReference": "Psalms 24:10",
          "scriptureText": "Who is this King of glory? The LORD of hosts, he is the King of glory. Selah.",
          "prayer": "You are the King of glory; guard our home and remind us of your sovereign presence and strength in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-the-snail-5",
          "order": 5,
          "title": "Voice of the Lord",
          "scriptureReference": "Psalms 29:5",
          "scriptureText": "The voice of the LORD breaketh the cedars; yea, the LORD breaketh the cedars of Lebanon.",
          "prayer": "Let your powerful voice break the strong places that press on us and bring fresh freedom into our home in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-the-snail-6",
          "order": 6,
          "title": "Lifted Up",
          "scriptureReference": "Psalms 30:1",
          "scriptureText": "I will extol thee, O LORD; for thou hast lifted me up, and hast not made my foes to rejoice over me.",
          "prayer": "I will praise you for lifting me and keeping my enemies from rejoicing; renew joy and peace in our lives in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-the-snail-7",
          "order": 7,
          "title": "Seek and Provide",
          "scriptureReference": "Psalms 34:10",
          "scriptureText": "The young lions do lack, and suffer hunger: but they that seek the LORD shall not want any good thing.",
          "prayer": "Teach us to seek you daily so we may lack no good thing and trust your faithful provision and care in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "destroying-disease-germs",
      "topicNumber": 113,
      "topicLabel": "Destroying Disease Germs",
      "category": "Healing & wholeness",
      "points": [
        {
          "id": "destroying-disease-germs-1",
          "order": 1,
          "title": "Remove Harmful Presence",
          "scriptureReference": "Psalms 5:10",
          "scriptureText": "Destroy thou them, O God; let them fall by their own counsels; cast them out in the multitude of their transgressions; for they have rebelled against thee.",
          "prayer": "Lord, please destroy harmful germs and protect my body as I follow care and medical wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "destroying-disease-germs-2",
          "order": 2,
          "title": "Patient Presence",
          "scriptureReference": "John 11:6",
          "scriptureText": "When he had heard therefore that he was sick, he abode two days still in the same place where he was.",
          "prayer": "Thank you, Jesus, for staying near in my sickness; help me trust your timing and wise care, in Jesus’ name. Amen."
        },
        {
          "id": "destroying-disease-germs-3",
          "order": 3,
          "title": "Strength When Weary",
          "scriptureReference": "Jeremiah 6:24",
          "scriptureText": "We have heard the fame thereof: our hands wax feeble: anguish hath taken hold of us, and pain, as of a woman in travail.",
          "prayer": "Lord, my hands are weary and pain grips me; renew my strength and steady my heart with hope, in Jesus’ name. Amen."
        },
        {
          "id": "destroying-disease-germs-4",
          "order": 4,
          "title": "Comfort in Pain",
          "scriptureReference": "Jeremiah 22:23",
          "scriptureText": "O inhabitant of Lebanon, that makest thy nest in the cedars, how gracious shalt thou be when pangs come upon thee, the pain as of a woman in travail!",
          "prayer": "Compassionate God, be gracious to me in sudden pangs and pain, bring comfort, wise care, and calm, in Jesus’ name. Amen."
        },
        {
          "id": "destroying-disease-germs-5",
          "order": 5,
          "title": "Rest and Recovery",
          "scriptureReference": "Isaiah 57:2",
          "scriptureText": "He shall enter into peace: they shall rest in their beds, each one walking in his uprightness.",
          "prayer": "Father, grant me peaceful rest in my bed and steady upright steps toward healing and strength, in Jesus’ name. Amen."
        },
        {
          "id": "destroying-disease-germs-6",
          "order": 6,
          "title": "Peace Amid Unrest",
          "scriptureReference": "Isaiah 59:8",
          "scriptureText": "The way of peace they know not; and there is no judgment in their goings: they have made them crooked paths: whosoever goeth therein shall not know peace.",
          "prayer": "Father, teach me paths of peace when confusion surrounds me, and guard my mind against fear, in Jesus’ name. Amen."
        },
        {
          "id": "destroying-disease-germs-7",
          "order": 7,
          "title": "Exchange for Renewal",
          "scriptureReference": "Isaiah 60:17",
          "scriptureText": "For brass I will bring gold, and for iron I will bring silver, and for wood brass, and for stones iron: I will also make thy officers peace, and thine exactors righteousness.",
          "prayer": "God, replace weakness with renewed health and wise care, turning my frailty into strength and peace, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "release-from-destructive-covenants",
      "topicNumber": 114,
      "topicLabel": "Release From Destructive Covenants",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "release-from-destructive-covenants-1",
          "order": 1,
          "title": "Redeeming Forgiveness",
          "scriptureReference": "Colossians 1:14",
          "scriptureText": "In whom we have redemption through his blood, even the forgiveness of sins:",
          "prayer": "Lord, thank you for redemption through Christ's blood; free me from guilt and destructive ties so I can walk in freedom, in Jesus’ name. Amen."
        },
        {
          "id": "release-from-destructive-covenants-2",
          "order": 2,
          "title": "Cleansing Word",
          "scriptureReference": "Ephesians 5:26",
          "scriptureText": "That he might sanctify and cleanse it with the washing of water by the word,",
          "prayer": "Father, sanctify and cleanse me by the washing of your word; renew my heart and make me holy in daily choices, in Jesus’ name. Amen."
        },
        {
          "id": "release-from-destructive-covenants-3",
          "order": 3,
          "title": "Mercy Remembered No More",
          "scriptureReference": "Hebrews 8:12",
          "scriptureText": "For I will be merciful to their unrighteousness, and their sins and their iniquities will I remember no more.",
          "prayer": "Merciful God, have mercy on my unrighteousness and do not remember my sins, freeing me from past bonds, in Jesus’ name. Amen."
        },
        {
          "id": "release-from-destructive-covenants-4",
          "order": 4,
          "title": "Single Eye",
          "scriptureReference": "Luke 11:34",
          "scriptureText": "The light of the body is the eye: therefore when thine eye is single, thy whole body also is full of light; but when thine eye is evil, thy body also is full of darkness.",
          "prayer": "Open my inner sight so my whole life is filled with your light, and show me where to turn away, in Jesus’ name. Amen."
        },
        {
          "id": "release-from-destructive-covenants-5",
          "order": 5,
          "title": "Heart Treasure",
          "scriptureReference": "Luke 6:45",
          "scriptureText": "A good man out of the good treasure of his heart bringeth forth that which is good; and an evil man out of the evil treasure of his heart bringeth forth that which is evil: for of the abundance of the heart his mouth speaketh.",
          "prayer": "Change the treasure of my heart to what is good so my words and actions reflect you and break old patterns, in Jesus’ name. Amen."
        },
        {
          "id": "release-from-destructive-covenants-6",
          "order": 6,
          "title": "Assured Forgiveness",
          "scriptureReference": "Mark 3:28",
          "scriptureText": "Verily I say unto you, All sins shall be forgiven unto the sons of men, and blasphemies wherewith soever they shall blaspheme:",
          "prayer": "Thank you that all sins can be forgiven; help me trust your pardon and step out of shame into faithful service, in Jesus’ name. Amen."
        },
        {
          "id": "release-from-destructive-covenants-7",
          "order": 7,
          "title": "Guard the Heart",
          "scriptureReference": "Mark 7:21",
          "scriptureText": "For from within, out of the heart of men, proceed evil thoughts, adulteries, fornications, murders,",
          "prayer": "Guard my heart from inward evil thoughts and desires; give me strength to choose purity and resist old destructive impulses, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-collective-captivity",
      "topicNumber": 115,
      "topicLabel": "Power Against Collective Captivity",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-collective-captivity-1",
          "order": 1,
          "title": "Listen, King and God",
          "scriptureReference": "Psalms 5:2",
          "scriptureText": "Hearken unto the voice of my cry, my King, and my God: for unto thee will I pray.",
          "prayer": "Hear my voice, King and God; guard our home and teach us wisdom to walk safely each day, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-collective-captivity-2",
          "order": 2,
          "title": "Be Still, Gain Courage",
          "scriptureReference": "Psalms 46:10",
          "scriptureText": "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.",
          "prayer": "Help us be still, Lord, learning that you are God so we rest from fear and stand firm with courage, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-collective-captivity-3",
          "order": 3,
          "title": "Trust and Do Good",
          "scriptureReference": "Psalms 37:3",
          "scriptureText": "Trust in the LORD, and do good; so shalt thou dwell in the land, and verily thou shalt be fed.",
          "prayer": "I trust you, Lord, and will do good at home; provide for us and let peace settle here, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-collective-captivity-4",
          "order": 4,
          "title": "Plead Our Cause",
          "scriptureReference": "Psalms 35:1",
          "scriptureText": "Plead my cause, O LORD, with them that strive with me: fight against them that fight against me.",
          "prayer": "Plead my cause, O Lord; confront those who trouble us and grant wisdom to respond with courage and grace, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-collective-captivity-5",
          "order": 5,
          "title": "Sovereign, Strengthen Us",
          "scriptureReference": "Psalms 47:2",
          "scriptureText": "For the LORD most high is terrible; he is a great King over all the earth.",
          "prayer": "You are our great King, sovereign over every threat; strengthen us to trust and act in wisdom for our family, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-collective-captivity-6",
          "order": 6,
          "title": "Angel Against Harm",
          "scriptureReference": "Psalms 35:5",
          "scriptureText": "Let them be as chaff before the wind: and let the angel of the LORD chase them.",
          "prayer": "Let those who bring harm be scattered like chaff; send your protecting angel to guard our thresholds and hearts, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-collective-captivity-7",
          "order": 7,
          "title": "Remember in Hard Times",
          "scriptureReference": "Psalms 42:6",
          "scriptureText": "O my God, my soul is cast down within me: therefore will I remember thee from the land of Jordan, and of the Hermonites, from the hill Mizar.",
          "prayer": "When my soul is downcast, I will remember you and lift my eyes, seeking strength and hope for our home, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-evil-altars",
      "topicNumber": 116,
      "topicLabel": "Power Against Evil Altars",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-evil-altars-1",
          "order": 1,
          "title": "Holy Boundary",
          "scriptureReference": "Psalms 5:4",
          "scriptureText": "For thou art not a God that hath pleasure in wickedness: neither shall evil dwell with thee.",
          "prayer": "Lord, keep every evil influence from settling in our home and make it a place of Your holy presence, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-altars-2",
          "order": 2,
          "title": "Enemies Turn Back",
          "scriptureReference": "Psalms 56:9",
          "scriptureText": "When I cry unto thee, then shall mine enemies turn back: this I know; for God is for me.",
          "prayer": "When troubles gather, turn those forces away and give us peace and relief through Your care, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-altars-3",
          "order": 3,
          "title": "Cry to the Highest",
          "scriptureReference": "Psalms 57:2",
          "scriptureText": "I will cry unto God most high; unto God that performeth all things for me.",
          "prayer": "God most high, I call to You now; perform what we cannot and steady our hearts with Your help, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-altars-4",
          "order": 4,
          "title": "Courage to Stand in Prayer",
          "scriptureReference": "Psalms 60:12",
          "scriptureText": "Through God we shall do valiantly: for he it is that shall tread down our enemies.",
          "prayer": "Grant us bold, faithful strength to face challenges, trusting that through You we can act with wise courage, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-altars-5",
          "order": 5,
          "title": "Power Belongs to God",
          "scriptureReference": "Psalms 62:11",
          "scriptureText": "God hath spoken once; twice have I heard this; that power belongeth unto God.",
          "prayer": "Father, remind us Your power rules over every situation, and let us rest in Your sovereign strength and wisdom, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-altars-6",
          "order": 6,
          "title": "Thirst for You",
          "scriptureReference": "Psalms 63:1",
          "scriptureText": "O God, thou art my God; early will I seek thee: my soul thirsteth for thee, my flesh longeth for thee in a dry and thirsty land, where no water is;",
          "prayer": "I seek You early; satisfy my heart’s longing for Your presence and guide our household toward Your life, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-altars-7",
          "order": 7,
          "title": "Life of Praise",
          "scriptureReference": "Psalms 50:23",
          "scriptureText": "Whoso offereth praise glorifieth me: and to him that ordereth his conversation aright will I shew the salvation of God.",
          "prayer": "Help me live rightly, offering sincere praise so You may reveal Your salvation and lead our family in truth, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "release-from-evil-blood-covenants",
      "topicNumber": 117,
      "topicLabel": "Release From Evil Blood Covenants",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "release-from-evil-blood-covenants-1",
          "order": 1,
          "title": "Remission and Mercy",
          "scriptureReference": "Romans 3:25",
          "scriptureText": "Whom God hath set forth to be a propitiation through faith in his blood, to declare his righteousness for the remission of sins that are past, through the forbearance of God;",
          "prayer": "Lord, thank you for the atoning work that brings remission; grant us repentance and clear conscience in Jesus’ name. Amen."
        },
        {
          "id": "release-from-evil-blood-covenants-2",
          "order": 2,
          "title": "Forgiven and Called",
          "scriptureReference": "Isaiah 44:22",
          "scriptureText": "I have blotted out, as a thick cloud, thy transgressions, and, as a cloud, thy sins: return unto me; for I have redeemed thee.",
          "prayer": "Father, I receive your promise to blot out transgressions; teach me to return and walk renewed in Jesus’ name. Amen."
        },
        {
          "id": "release-from-evil-blood-covenants-3",
          "order": 3,
          "title": "Breaking Oppressive Bonds",
          "scriptureReference": "Isaiah 58:6",
          "scriptureText": "Is not this the fast that I have chosen? to loose the bands of wickedness, to undo the heavy burdens, and to let the oppressed go free, and that ye break every yoke?",
          "prayer": "God, I seek the fast you chose to loose wicked bands and undo heavy burdens in my life in Jesus’ name. Amen."
        },
        {
          "id": "release-from-evil-blood-covenants-4",
          "order": 4,
          "title": "Redeemed for Good Works",
          "scriptureReference": "Titus 2:14",
          "scriptureText": "Who gave himself for us, that he might redeem us from all iniquity, and purify unto himself a peculiar people, zealous of good works.",
          "prayer": "Savior, who redeemed us to purify a people zealous of good works, shape my heart for holy living in Jesus’ name. Amen."
        },
        {
          "id": "release-from-evil-blood-covenants-5",
          "order": 5,
          "title": "Lifted to New Life",
          "scriptureReference": "Colossians 3:1",
          "scriptureText": "If ye then be risen with Christ, seek those things which are above, where Christ sitteth on the right hand of God.",
          "prayer": "Because I am risen with Christ, help me seek heavenly things and reorient every area to you today in Jesus’ name. Amen."
        },
        {
          "id": "release-from-evil-blood-covenants-6",
          "order": 6,
          "title": "Cleansed by Your Word",
          "scriptureReference": "Psalms 119:9",
          "scriptureText": "Wherewithal shall a young man cleanse his way? by taking heed thereto according to thy word.",
          "prayer": "Teach me to cleanse my way by taking heed to your word so my steps are guided by truth in Jesus’ name. Amen."
        },
        {
          "id": "release-from-evil-blood-covenants-7",
          "order": 7,
          "title": "Sincere Discernment",
          "scriptureReference": "Philippians 1:10",
          "scriptureText": "That ye may approve things that are excellent; that ye may be sincere and without offence till the day of Christ;",
          "prayer": "Holy Spirit, grant discernment to approve what is excellent, keep my heart sincere, and preserve me blameless before Christ in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "the-early-risers-cry",
      "topicNumber": 118,
      "topicLabel": "The Early Risers’ Cry",
      "category": "Spiritual growth",
      "points": [
        {
          "id": "the-early-risers-cry-1",
          "order": 1,
          "title": "Morning Wakeful Heart",
          "scriptureReference": "Jeremiah 25:3",
          "scriptureText": "From the thirteenth year of Josiah the son of Amon king of Judah, even unto this day, that is the three and twentieth year, the word of the LORD hath come unto me, and I have spoken unto you, rising early and speaking; but ye have not hearkened.",
          "prayer": "Help me rise early with a listening heart to hear and obey Your voice each day, in Jesus’ name. Amen."
        },
        {
          "id": "the-early-risers-cry-2",
          "order": 2,
          "title": "Bold to Speak",
          "scriptureReference": "Psalms 68:11",
          "scriptureText": "The Lord gave the word: great was the company of those that published it.",
          "prayer": "Fill me with courage and clarity to share Your word gently and faithfully where You lead me, in Jesus’ name. Amen."
        },
        {
          "id": "the-early-risers-cry-3",
          "order": 3,
          "title": "Hear Our Morning",
          "scriptureReference": "Psalms 80:4",
          "scriptureText": "O LORD God of hosts, how long wilt thou be angry against the prayer of thy people?",
          "prayer": "Turn Your face toward our morning prayers, remove distance, and answer with mercy as we seek You, in Jesus’ name. Amen."
        },
        {
          "id": "the-early-risers-cry-4",
          "order": 4,
          "title": "Rooted Firstfruits",
          "scriptureReference": "Romans 11:16",
          "scriptureText": "For if the firstfruit be holy, the lump is also holy: and if the root be holy, so are the branches.",
          "prayer": "Make my life holy at the root so my actions and relationships reflect Your set-apart character, in Jesus’ name. Amen."
        },
        {
          "id": "the-early-risers-cry-5",
          "order": 5,
          "title": "Choose Obedience Daily",
          "scriptureReference": "Romans 6:16",
          "scriptureText": "Know ye not, that to whom ye yield yourselves servants to obey, his servants ye are to whom ye obey; whether of sin unto death, or of obedience unto righteousness?",
          "prayer": "Teach me to yield to obedience rather than habit, that my daily choices honor You and grow my faith, in Jesus’ name. Amen."
        },
        {
          "id": "the-early-risers-cry-6",
          "order": 6,
          "title": "Holding the Word",
          "scriptureReference": "Titus 1:9",
          "scriptureText": "Holding fast the faithful word as he hath been taught, that he may be able by sound doctrine both to exhort and to convince the gainsayers.",
          "prayer": "Give me steady grip on sound teaching so I can encourage others with truth and gentleness, in Jesus’ name. Amen."
        },
        {
          "id": "the-early-risers-cry-7",
          "order": 7,
          "title": "Serve from the Heart",
          "scriptureReference": "Ephesians 6:6",
          "scriptureText": "Not with eyeservice, as menpleasers; but as the servants of Christ, doing the will of God from the heart;",
          "prayer": "Help me work and serve sincerely for You, not for show, doing Your will from the heart each day, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "confessing-and-praying-the-will-of-god",
      "topicNumber": 119,
      "topicLabel": "Confessing And Praying The Will of God",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "confessing-and-praying-the-will-of-god-1",
          "order": 1,
          "title": "Confession and Healing",
          "scriptureReference": "James 5:16",
          "scriptureText": "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
          "prayer": "Lord, help us confess our faults honestly to one another and pray for healing and clear conscience to follow Your will, in Jesus’ name. Amen."
        },
        {
          "id": "confessing-and-praying-the-will-of-god-2",
          "order": 2,
          "title": "Morning Guidance",
          "scriptureReference": "Psalms 5:3",
          "scriptureText": "My voice shalt thou hear in the morning, O LORD; in the morning will I direct my prayer unto thee, and will look up.",
          "prayer": "Father, I come to you each morning seeking direction and clarity about my calling, open my ears to hear, in Jesus’ name. Amen."
        },
        {
          "id": "confessing-and-praying-the-will-of-god-3",
          "order": 3,
          "title": "Hear Your Voice",
          "scriptureReference": "Hebrews 3:15",
          "scriptureText": "While it is said, To day if ye will hear his voice, harden not your hearts, as in the provocation.",
          "prayer": "Lord, keep my heart soft today so I will hear Your voice and not harden, giving wisdom to choose Your path, in Jesus’ name. Amen."
        },
        {
          "id": "confessing-and-praying-the-will-of-god-4",
          "order": 4,
          "title": "Willing Obedience",
          "scriptureReference": "Jeremiah 42:6",
          "scriptureText": "Whether it be good, or whether it be evil, we will obey the voice of the LORD our God, to whom we send thee; that it may be well with us, when we obey the voice of the LORD our God.",
          "prayer": "We commit to obey Your voice whether good or hard, grant courage and steady faith to follow where You lead, in Jesus’ name. Amen."
        },
        {
          "id": "confessing-and-praying-the-will-of-god-5",
          "order": 5,
          "title": "Surrender in Trials",
          "scriptureReference": "Matthew 26:42",
          "scriptureText": "He went away again the second time, and prayed, saying, O my Father, if this cup may not pass away from me, except I drink it, thy will be done.",
          "prayer": "Father, teach me to say 'Thy will be done' in hard choices and suffering, strengthening my obedience and trust in You, in Jesus’ name. Amen."
        },
        {
          "id": "confessing-and-praying-the-will-of-god-6",
          "order": 6,
          "title": "Courage through Shadows",
          "scriptureReference": "Psalms 23:4",
          "scriptureText": "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
          "prayer": "When confusion or fear feels like a valley, remind me You are with me and give courage to act in faith, in Jesus’ name. Amen."
        },
        {
          "id": "confessing-and-praying-the-will-of-god-7",
          "order": 7,
          "title": "Safe Passage",
          "scriptureReference": "Isaiah 43:2",
          "scriptureText": "When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee.",
          "prayer": "Lord, if I must pass through trials seeking Your will, hold me close and ensure Your presence guides every decision, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "breaking-ministerial-curse-of-failure",
      "topicNumber": 120,
      "topicLabel": "Breaking Ministerial Curse of Failure",
      "category": "Purpose & direction",
      "points": [
        {
          "id": "breaking-ministerial-curse-of-failure-1",
          "order": 1,
          "title": "Chosen and Called",
          "scriptureReference": "Isaiah 41:9",
          "scriptureText": "Thou whom I have taken from the ends of the earth, and called thee from the chief men thereof, and said unto thee, Thou art my servant; I have chosen thee, and not cast thee away.",
          "prayer": "Lord, remind me that you have called and chosen me, steady my mind about this calling and decision, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ministerial-curse-of-failure-2",
          "order": 2,
          "title": "Eternal Purpose",
          "scriptureReference": "Ephesians 3:11",
          "scriptureText": "According to the eternal purpose which he purposed in Christ Jesus our Lord:",
          "prayer": "Father, let your eternal purpose shape my choice today, give clarity so I follow your plan without doubt, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ministerial-curse-of-failure-3",
          "order": 3,
          "title": "Light for Decisions",
          "scriptureReference": "Isaiah 9:2",
          "scriptureText": "The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined.",
          "prayer": "God, shine your great light on this dark decision, help me see the next step clearly and calmly, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ministerial-curse-of-failure-4",
          "order": 4,
          "title": "Guided Feet",
          "scriptureReference": "Luke 1:79",
          "scriptureText": "To give light to them that sit in darkness and in the shadow of death, to guide our feet into the way of peace.",
          "prayer": "Lord, guide my feet into your way of peace so I can move forward with courage and steady faith, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ministerial-curse-of-failure-5",
          "order": 5,
          "title": "Renewed Mind",
          "scriptureReference": "Ephesians 4:17",
          "scriptureText": "This I say therefore, and testify in the Lord, that ye henceforth walk not as other Gentiles walk, in the vanity of their mind,",
          "prayer": "Holy Spirit, renew my thinking so I stop old patterns and follow your clear direction for this season, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ministerial-curse-of-failure-6",
          "order": 6,
          "title": "Patient Hope",
          "scriptureReference": "Hebrews 10:36",
          "scriptureText": "For ye have need of patience, that, after ye have done the will of God, ye might receive the promise.",
          "prayer": "Father, give me patience to wait while I obey, strengthen my hope so I persevere toward your promise, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ministerial-curse-of-failure-7",
          "order": 7,
          "title": "Confident Calling",
          "scriptureReference": "Psalms 99:6",
          "scriptureText": "Moses and Aaron among his priests, and Samuel among them that call upon his name; they called upon the LORD, and he answered them.",
          "prayer": "Lord, teach me to call on you like your servants did, and remind me you hear and answer my steps, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "breaking-ancestral-evil-hold",
      "topicNumber": 121,
      "topicLabel": "Breaking Ancestral Evil Hold",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "breaking-ancestral-evil-hold-1",
          "order": 1,
          "title": "Steadfast in Christ",
          "scriptureReference": "Hebrews 3:14",
          "scriptureText": "For we are made partakers of Christ, if we hold the beginning of our confidence stedfast unto the end;",
          "prayer": "Lord, help me remain a partaker of Christ, keeping my confidence steadfast through trials and time, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ancestral-evil-hold-2",
          "order": 2,
          "title": "Hold Fast Profession",
          "scriptureReference": "Hebrews 4:14",
          "scriptureText": "Seeing then that we have a great high priest, that is passed into the heavens, Jesus the Son of God, let us hold fast our profession.",
          "prayer": "Thank you Jesus, our great High Priest, help me hold fast my confession and trust your intercession daily, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ancestral-evil-hold-3",
          "order": 3,
          "title": "Light Over Darkness",
          "scriptureReference": "Isaiah 60:2",
          "scriptureText": "For, behold, the darkness shall cover the earth, and gross darkness the people: but the LORD shall arise upon thee, and his glory shall be seen upon thee.",
          "prayer": "Father, when darkness presses, arise upon our home and let your glory shine, bringing peace and sure protection, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ancestral-evil-hold-4",
          "order": 4,
          "title": "Pleading Forgiveness",
          "scriptureReference": "Isaiah 64:9",
          "scriptureText": "Be not wroth very sore, O LORD, neither remember iniquity for ever: behold, see, we beseech thee, we are all thy people.",
          "prayer": "Merciful God, do not stay angry; remember we are your people and restore our hearts and peace, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ancestral-evil-hold-5",
          "order": 5,
          "title": "Nothing Too Hard",
          "scriptureReference": "Jeremiah 32:17",
          "scriptureText": "Ah Lord GOD! behold, thou hast made the heaven and the earth by thy great power and stretched out arm, and there is nothing too hard for thee:",
          "prayer": "Almighty God, you made heaven and earth; please stretch out your powerful arm to protect our family and home, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ancestral-evil-hold-6",
          "order": 6,
          "title": "Lamb of God",
          "scriptureReference": "John 1:29",
          "scriptureText": "The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world.",
          "prayer": "Jesus, Lamb of God, who takes away sin, cleanse our home and free us from what hinders peace, in Jesus’ name. Amen."
        },
        {
          "id": "breaking-ancestral-evil-hold-7",
          "order": 7,
          "title": "Refiner's Protection",
          "scriptureReference": "Isaiah 66:15",
          "scriptureText": "For, behold, the LORD will come with fire, and with his chariots like a whirlwind, to render his anger with fury, and his rebuke with flames of fire.",
          "prayer": "Lord, come with righteous fire to purify and defend our lives, removing what harms while you keep us safe, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-satanic-counter-attack",
      "topicNumber": 122,
      "topicLabel": "Power Against Satanic Counter Attack",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-satanic-counter-attack-1",
          "order": 1,
          "title": "Rise and Scatter",
          "scriptureReference": "Psalms 68:1",
          "scriptureText": "Let God arise, let his enemies be scattered: let them also that hate him flee before him.",
          "prayer": "Father, rise and scatter what opposes my peace around home and family, defend us with your presence in Jesus’ name. Amen."
        },
        {
          "id": "power-against-satanic-counter-attack-2",
          "order": 2,
          "title": "Powerful Rebuke",
          "scriptureReference": "Psalms 76:6",
          "scriptureText": "At thy rebuke, O God of Jacob, both the chariot and horse are cast into a dead sleep.",
          "prayer": "God, let your rebuke still every hostile plan against our household, bring their schemes to an end, protect us in Jesus’ name. Amen."
        },
        {
          "id": "power-against-satanic-counter-attack-3",
          "order": 3,
          "title": "Awaken for Justice",
          "scriptureReference": "Psalms 7:6",
          "scriptureText": "Arise, O LORD, in thine anger, lift up thyself because of the rage of mine enemies: and awake for me to the judgment that thou hast commanded.",
          "prayer": "Lord, awake for our sake, stand against attacks with righteous judgment and shield us from harm, guide our steps in Jesus’ name. Amen."
        },
        {
          "id": "power-against-satanic-counter-attack-4",
          "order": 4,
          "title": "Countenance of Life",
          "scriptureReference": "Proverbs 16:15",
          "scriptureText": "In the light of the king’s countenance is life; and his favour is as a cloud of the latter rain.",
          "prayer": "Heavenly Father, let your loving favor rest on our home, bringing life, hope, and renewal to weary hearts, thank you in Jesus’ name. Amen."
        },
        {
          "id": "power-against-satanic-counter-attack-5",
          "order": 5,
          "title": "Families and Freedom",
          "scriptureReference": "Psalms 68:6",
          "scriptureText": "God setteth the solitary in families: he bringeth out those which are bound with chains: but the rebellious dwell in a dry land.",
          "prayer": "God, place the lonely into caring fellowship, bring freedom to those bound, and surround our household with refuge and love in Jesus’ name. Amen."
        },
        {
          "id": "power-against-satanic-counter-attack-6",
          "order": 6,
          "title": "Refined Through Trials",
          "scriptureReference": "Psalms 66:10",
          "scriptureText": "For thou, O God, hast proved us: thou hast tried us, as silver is tried.",
          "prayer": "Father, refine us as silver through trials, teach wisdom and steadfast faith so we stand firm when pressure comes, hold us in Jesus’ name. Amen."
        },
        {
          "id": "power-against-satanic-counter-attack-7",
          "order": 7,
          "title": "He Hears Our Cry in Hope",
          "scriptureReference": "Psalms 77:1",
          "scriptureText": "I cried unto God with my voice, even unto God with my voice; and he gave ear unto me.",
          "prayer": "I cry to you, God, and thank you that you hear; restore calm to my heart and home, help me trust in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-marine-witchcraft",
      "topicNumber": 123,
      "topicLabel": "Power Against Marine Witchcraft",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-marine-witchcraft-1",
          "order": 1,
          "title": "God’s Boundary",
          "scriptureReference": "Jeremiah 5:22",
          "scriptureText": "Fear ye not me? saith the LORD: will ye not tremble at my presence, which have placed the sand for the bound of the sea by a perpetual decree, that it cannot pass it: and though the waves thereof toss themselves, yet can they not prevail; though they roar, yet can they not pass over it?",
          "prayer": "Lord, thank You who set boundaries for the sea; protect our home and keep us safe within Your decreed limits, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-marine-witchcraft-2",
          "order": 2,
          "title": "Mightier Presence",
          "scriptureReference": "Revelation 14:7",
          "scriptureText": "Saying with a loud voice, Fear God, and give glory to him; for the hour of his judgment is come: and worship him that made heaven, and earth, and the sea, and the fountains of waters.",
          "prayer": "Father, be mightier than every roaring worry; steady my heart with Your strength and calm my fears, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-marine-witchcraft-3",
          "order": 3,
          "title": "Still the Waters",
          "scriptureReference": "Psalms 93:4",
          "scriptureText": "The LORD on high is mightier than the noise of many waters, yea, than the mighty waves of the sea.",
          "prayer": "Lord, still the noise and tumult around us; grant quiet confidence and rest for our household, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-marine-witchcraft-4",
          "order": 4,
          "title": "Sovereign Over Storms in Prayer",
          "scriptureReference": "John 5:4",
          "scriptureText": "For an angel went down at a certain season into the pool, and troubled the water: whosoever then first after the troubling of the water stepped in was made whole of whatsoever disease he had.",
          "prayer": "God, You command the winds and waves; grant discernment and shelter for my family amid life’s storms, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-marine-witchcraft-5",
          "order": 5,
          "title": "Calm in Trouble",
          "scriptureReference": "Jude 1:12",
          "scriptureText": "These are spots in your feasts of charity, when they feast with you, feeding themselves without fear: clouds they are without water, carried about of winds; trees whose fruit withereth, without fruit, twice dead, plucked up by the roots;",
          "prayer": "Heavenly Father, though waters roar, remind us of Your presence and bring peace that steadies our steps, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-marine-witchcraft-6",
          "order": 6,
          "title": "Keeper Always",
          "scriptureReference": "Psalms 107:25",
          "scriptureText": "For he commandeth, and raiseth the stormy wind, which lifteth up the waves thereof.",
          "prayer": "Lord, as you keep and water Your own, guard our lives night and day and preserve us from harm, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-marine-witchcraft-7",
          "order": 7,
          "title": "Seasoned Peace",
          "scriptureReference": "Psalms 42:7",
          "scriptureText": "Deep calleth unto deep at the noise of thy waterspouts: all thy waves and thy billows are gone over me.",
          "prayer": "Jesus, make us salty with grace and keep peace among us, giving wisdom and healthy boundaries in daily life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-evil-names-praises-and-their-attendant-problems",
      "topicNumber": 124,
      "topicLabel": "Power Against Evil Names, Praises And Their Attendant Problems",
      "category": "Consecration & freedom",
      "points": [
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-1",
          "order": 1,
          "title": "Release to Praise",
          "scriptureReference": "Psalms 142:7",
          "scriptureText": "Bring my soul out of prison, that I may praise thy name: the righteous shall compass me about; for thou shalt deal bountifully with me.",
          "prayer": "Lord, bring my soul out of the prison of shame so I may praise you with a clean heart, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-2",
          "order": 2,
          "title": "Forgiven and Covered",
          "scriptureReference": "Romans 4:7",
          "scriptureText": "Saying, Blessed are they whose iniquities are forgiven, and whose sins are covered.",
          "prayer": "Thank you, Lord, that my iniquities are forgiven and my sins covered, renew my heart to walk in freedom, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-3",
          "order": 3,
          "title": "Freed to Righteousness",
          "scriptureReference": "Romans 6:18",
          "scriptureText": "Being then made free from sin, ye became the servants of righteousness.",
          "prayer": "Father, having been made free from sin, help me serve righteousness and live in holiness daily, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-4",
          "order": 4,
          "title": "Stand in Liberty",
          "scriptureReference": "Galatians 5:1",
          "scriptureText": "Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.",
          "prayer": "Lord, help me stand fast in the liberty Christ gave and refuse to be entangled again by old yokes, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-5",
          "order": 5,
          "title": "Whole Armor Strength",
          "scriptureReference": "Ephesians 6:11",
          "scriptureText": "Put on the whole armour of God, that ye may be able to stand against the wiles of the devil.",
          "prayer": "Teach me to put on the whole armour of God so I may stand firm against deception and stay alert, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-6",
          "order": 6,
          "title": "Wise and Simple",
          "scriptureReference": "Romans 16:19",
          "scriptureText": "For your obedience is come abroad unto all men. I am glad therefore on your behalf: but yet I would have you wise unto that which is good, and simple concerning evil.",
          "prayer": "Lord, give me wisdom to choose what is good and simplicity toward evil, shaping my conscience by your truth, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-evil-names-praises-and-their-attendant-problems-7",
          "order": 7,
          "title": "Accepted in Grace",
          "scriptureReference": "Ephesians 1:6",
          "scriptureText": "To the praise of the glory of his grace, wherein he hath made us accepted in the beloved.",
          "prayer": "Thank you that I am accepted in the Beloved; renew my heart so your grace shines through every area of my life, in Jesus’ name. Amen."
        }
      ]
    },
    {
      "topicId": "power-against-the-spirit-of-fear",
      "topicNumber": 125,
      "topicLabel": "Power Against The Spirit of Fear",
      "category": "Protection & deliverance",
      "points": [
        {
          "id": "power-against-the-spirit-of-fear-1",
          "order": 1,
          "title": "Promise of Protection",
          "scriptureReference": "Revelation 3:10",
          "scriptureText": "Because thou hast kept the word of my patience, I also will keep thee from the hour of temptation, which shall come upon all the world, to try them that dwell upon the earth.",
          "prayer": "Thank you, Lord, for keeping us through trials and protecting our home from overwhelming temptation and harm, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-fear-2",
          "order": 2,
          "title": "Confidence in Provision",
          "scriptureReference": "Romans 8:32",
          "scriptureText": "He that spared not his own Son, but delivered him up for us all, how shall he not with him also freely give us all things?",
          "prayer": "Father, remind me you freely gave your Son and will provide what I need for courage and safety, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-fear-3",
          "order": 3,
          "title": "Anchored in Hope",
          "scriptureReference": "Romans 8:24",
          "scriptureText": "For we are saved by hope: but hope that is seen is not hope: for what a man seeth, why doth he yet hope for?",
          "prayer": "Help me hold steady in hope even when I cannot see the outcome, trusting your saving purposes for our household, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-fear-4",
          "order": 4,
          "title": "Discernment and Wisdom",
          "scriptureReference": "Colossians 2:8",
          "scriptureText": "Beware lest any man spoil you through philosophy and vain deceit, after the tradition of men, after the rudiments of the world, and not after Christ.",
          "prayer": "Give us clear minds to recognize false counsel and safe wisdom to protect our family from harmful deception, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-fear-5",
          "order": 5,
          "title": "Clothed in Christ",
          "scriptureReference": "Galatians 3:27",
          "scriptureText": "For as many of you as have been baptized into Christ have put on Christ.",
          "prayer": "Clothe me with Christ’s presence so I stand secure and act with his love and strength at home, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-fear-6",
          "order": 6,
          "title": "Led by the Spirit",
          "scriptureReference": "Galatians 5:17",
          "scriptureText": "For the flesh lusteth against the Spirit, and the Spirit against the flesh: and these are contrary the one to the other: so that ye cannot do the things that ye would.",
          "prayer": "Teach us to walk by your Spirit, resisting anxious impulses and choosing your peace and courage each day, in Jesus’ name. Amen."
        },
        {
          "id": "power-against-the-spirit-of-fear-7",
          "order": 7,
          "title": "Assured Identity",
          "scriptureReference": "Ephesians 3:6",
          "scriptureText": "That the Gentiles should be fellowheirs, and of the same body, and partakers of his promise in Christ by the gospel:",
          "prayer": "Remind us we are heirs together in Christ, holding fast to our identity and courage against discouragement, in Jesus’ name. Amen."
        }
      ]
    }
  ]
} as const satisfies { maxPrayersPerTopic: number; topics: readonly PrayerLibraryTopic[] };
