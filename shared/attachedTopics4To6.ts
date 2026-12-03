// Exact import from Complete_Three_Topics_Prayer_Points.docx.
// Topics 4–6, prayer wording, numbering, supplied Bible references, and KJV verse text are preserved.
// KJV text is resolved from the public-domain 1769 verse index published at https://github.com/farskipper/kjv.
export type AttachedTopicPoint = {
  order: number;
  title: string;
  prayer: string;
  scriptureReference: string;
  scriptureText: string;
};

export type AttachedTopic = {
  sourceNumber: number;
  topicLabel: string;
  points: readonly AttachedTopicPoint[];
};

export const attachedTopics4To6 = [
  {
    "sourceNumber": 4,
    "topicLabel": "The Fruit of the Spirit Working in Me",
    "points": [
      {
        "order": 1,
        "title": "Prayer for the Fruit of the Spirit",
        "prayer": "O Lord, my Father, let the fruit of the Holy Spirit manifest abundantly in my life! Every ungodly character resisting the work of the Holy Spirit in me, be uprooted by Your power. Let my life reflect the character of Jesus Christ, in the name of Jesus Christ.",
        "scriptureReference": "Galatians 5:22–23",
        "scriptureText": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law."
      },
      {
        "order": 2,
        "title": "Prayer Against the Works of the Flesh",
        "prayer": "Every power of the flesh waging war against my spiritual growth, lose your hold over my life! Every sinful desire pulling me away from God, be brought under the authority of the Holy Spirit. I receive grace to walk in the Spirit and overcome the works of the flesh, in the name of Jesus Christ.",
        "scriptureReference": "Galatians 5:16",
        "scriptureText": "[This] I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh."
      },
      {
        "order": 3,
        "title": "Prayer for Divine Love",
        "prayer": "Father, baptise my heart afresh with Your divine love. Every root of hatred, envy, resentment, and malice in my life, be uprooted! Let the love of Christ fill my heart until I can love even those who have offended me, in the name of Jesus Christ.",
        "scriptureReference": "Romans 5:5",
        "scriptureText": "And hope maketh not ashamed; because the love of God is shed abroad in our hearts by the Holy Ghost which is given unto us."
      },
      {
        "order": 4,
        "title": "Prayer Against Anger and Bitterness",
        "prayer": "Every spirit of uncontrolled anger, bitterness, and resentment working in my life, lose your hold over me! Heal painful memories that produce ungodly reactions. Holy Spirit, teach me to respond with patience, wisdom, and forgiveness, in the name of Jesus Christ.",
        "scriptureReference": "Ephesians 4:31–32",
        "scriptureText": "Let all bitterness, and wrath, and anger, and clamour, and evil speaking, be put away from you, with all malice: And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you."
      },
      {
        "order": 5,
        "title": "Prayer for the Joy of the Lord",
        "prayer": "O Lord, restore the joy of Your salvation in my life! Every burden of discouragement and spiritual heaviness weighing down my heart, be lifted by the grace of God. Let the joy of the Holy Spirit become my strength in every season, in the name of Jesus Christ.",
        "scriptureReference": "Nehemiah 8:10",
        "scriptureText": "Then he said unto them, Go your way, eat the fat, and drink the sweet, and send portions unto them for whom nothing is prepared: for [this] day [is] holy unto our Lord: neither be ye sorry; for the joy of the LORD is your strength."
      },
      {
        "order": 6,
        "title": "Prayer Against Fear and Anxiety",
        "prayer": "Every force of fear, intimidation, and torment attacking my peace, lose your influence over my life! I reject thoughts that contradict God's promises. Holy Spirit, fill me with courage, love, faith, and a sound mind, in the name of Jesus Christ.",
        "scriptureReference": "2 Timothy 1:7",
        "scriptureText": "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind."
      },
      {
        "order": 7,
        "title": "Prayer for Divine Peace",
        "prayer": "Father, let Your supernatural peace rule in my heart. Every storm of anxiety, confusion, and inner unrest, be still by the authority of Your Word! Teach me to trust You completely and remain peaceful even when circumstances are difficult, in the name of Jesus Christ.",
        "scriptureReference": "Philippians 4:6–7",
        "scriptureText": "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus."
      },
      {
        "order": 8,
        "title": "Prayer for Patience",
        "prayer": "O Lord, deliver me from impatience, frustration, and the desire to rush ahead of Your timing. Every habit of murmuring and complaining working against my spiritual growth, be uprooted! Give me grace to wait upon You with faith and perseverance, in the name of Jesus Christ.",
        "scriptureReference": "James 1:4",
        "scriptureText": "But let patience have [her] perfect work, that ye may be perfect and entire, wanting nothing."
      },
      {
        "order": 9,
        "title": "Prayer Against Pride and Arrogance",
        "prayer": "Every seed of pride, arrogance, and self-exaltation in my heart, be uprooted by the power of God! Every desire to place myself above others, be destroyed. Father, clothe me with humility and teach me to depend upon Your grace, in the name of Jesus Christ.",
        "scriptureReference": "James 4:6",
        "scriptureText": "But he giveth more grace. Wherefore he saith, God resisteth the proud, but giveth grace unto the humble."
      },
      {
        "order": 10,
        "title": "Prayer for Kindness and Compassion",
        "prayer": "Holy Spirit, remove every trace of cruelty, harshness, and insensitivity from my character. Every habit of hurting others with my words or actions, be uprooted! Give me a compassionate heart that responds to others with the kindness of Christ, in the name of Jesus Christ.",
        "scriptureReference": "Ephesians 4:32",
        "scriptureText": "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you."
      },
      {
        "order": 11,
        "title": "Prayer for Goodness and Righteousness",
        "prayer": "O Lord, empower me to overcome evil with good. Every temptation to repay evil for evil, be destroyed! Let my thoughts, words, and actions reflect Your goodness. Make me a channel of righteousness, peace, and encouragement wherever I go, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:21",
        "scriptureText": "Be not overcome of evil, but overcome evil with good."
      },
      {
        "order": 12,
        "title": "Prayer for Faithfulness",
        "prayer": "Father, deliver me from inconsistency, carelessness, and unfaithfulness in my walk with You. Give me grace to remain faithful in prayer, service, relationships, and every responsibility You have entrusted to me, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 4:2",
        "scriptureText": "Moreover it is required in stewards, that a man be found faithful."
      },
      {
        "order": 13,
        "title": "Prayer for Gentleness",
        "prayer": "Every spirit of harshness, aggression, and unnecessary conflict working in my character, lose your hold over me! Holy Spirit, teach me to speak with grace, respond with wisdom, and demonstrate gentleness even when I am provoked, in the name of Jesus Christ.",
        "scriptureReference": "Philippians 4:5",
        "scriptureText": "Let your moderation be known unto all men. The Lord [is] at hand."
      },
      {
        "order": 14,
        "title": "Prayer for Self-Control",
        "prayer": "Every ungodly appetite, destructive habit, and uncontrolled desire seeking to dominate my life, be brought under the authority of the Holy Spirit! I receive divine strength to govern my emotions, thoughts, speech, and actions, in the name of Jesus Christ.",
        "scriptureReference": "2 Peter 1:5–6",
        "scriptureText": "And beside this, giving all diligence, add to your faith virtue; and to virtue knowledge; And to knowledge temperance; and to temperance patience; and to patience godliness;"
      },
      {
        "order": 15,
        "title": "Prayer Against Envy and Jealousy",
        "prayer": "Every seed of envy, jealousy, and unhealthy competition in my heart, be uprooted! Father, give me a grateful heart that celebrates the blessings of others and trusts Your perfect plan for my life, in the name of Jesus Christ.",
        "scriptureReference": "James 3:16–17",
        "scriptureText": "For where envying and strife [is], there [is] confusion and every evil work. But the wisdom that is from above is first pure, then peaceable, gentle, [and] easy to be intreated, full of mercy and good fruits, without partiality, and without hypocrisy."
      },
      {
        "order": 16,
        "title": "Prayer for a Clean Heart",
        "prayer": "O God, search my heart! Every hidden sin, impure motive, and ungodly desire within me, be exposed and removed by Your transforming grace. Wash me thoroughly, renew my spirit, and establish righteousness within me, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 51:10",
        "scriptureText": "Create in me a clean heart, O God; and renew a right spirit within me."
      },
      {
        "order": 17,
        "title": "Prayer Against Unforgiveness",
        "prayer": "Every chain of unforgiveness holding my heart captive, break by the grace of God! Every root of resentment keeping me bound to past offences, be uprooted. Father, give me strength to forgive sincerely and walk in the freedom of Christ, in the name of Jesus Christ.",
        "scriptureReference": "Colossians 3:13",
        "scriptureText": "Forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also [do] ye."
      },
      {
        "order": 18,
        "title": "Prayer for a Renewed Mind",
        "prayer": "Every ungodly thought pattern, negative mindset, and destructive imagination working against my spiritual growth, be dismantled by the truth of God's Word! Holy Spirit, renew my mind and align my thoughts with the will of God, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:2",
        "scriptureText": "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what [is] that good, and acceptable, and perfect, will of God."
      },
      {
        "order": 19,
        "title": "Prayer for Victory Over Temptation",
        "prayer": "Father, deliver me from every temptation designed to draw me into sin. Give me discernment to recognise danger and courage to flee from evil. Let recurring sinful habits lose their hold as I walk in obedience to Your Word, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 10:13",
        "scriptureText": "There hath no temptation taken you but such as is common to man: but God [is] faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear [it]."
      },
      {
        "order": 20,
        "title": "Prayer for Spiritual Maturity",
        "prayer": "O Lord, deliver me from spiritual immaturity and stagnation. Strengthen my faith, deepen my understanding of Scripture, and develop the character of Christ within me, in the name of Jesus Christ.",
        "scriptureReference": "Ephesians 4:13",
        "scriptureText": "Till we all come in the unity of the faith, and of the knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ:"
      },
      {
        "order": 21,
        "title": "Prayer Against Gossip and Slander",
        "prayer": "Every habit of gossip, slander, lying, and destructive speech in my life, be uprooted by the power of the Holy Spirit! O Lord, set a guard over my mouth. Let my words bring healing, truth, encouragement, and grace, in the name of Jesus Christ.",
        "scriptureReference": "Ephesians 4:29",
        "scriptureText": "Let no corrupt communication proceed out of your mouth, but that which is good to the use of edifying, that it may minister grace unto the hearers."
      },
      {
        "order": 22,
        "title": "Prayer for Humility in Service",
        "prayer": "Father, deliver me from the desire for human applause, recognition, and praise. Every spirit of selfish ambition in my service to You, be uprooted! Give me a humble heart that serves faithfully, even when no one is watching, in the name of Jesus Christ.",
        "scriptureReference": "Philippians 2:3–4",
        "scriptureText": "[Let] nothing [be done] through strife or vainglory; but in lowliness of mind let each esteem other better than themselves. Look not every man on his own things, but every man also on the things of others."
      },
      {
        "order": 23,
        "title": "Prayer Against Ingratitude",
        "prayer": "Every spirit of complaining, dissatisfaction, and ingratitude working in my life, lose your influence over me! Father, open my eyes to recognise Your goodness. Teach me to appreciate Your blessings and trust You in every season, in the name of Jesus Christ.",
        "scriptureReference": "1 Thessalonians 5:18",
        "scriptureText": "In every thing give thanks: for this is the will of God in Christ Jesus concerning you."
      },
      {
        "order": 24,
        "title": "Prayer for Complete Obedience to God",
        "prayer": "O Lord, destroy every habit of deliberate disobedience, stubbornness, and rebellion against Your Word. Give me a willing and obedient heart. Let my love for Jesus Christ be demonstrated through my daily choices and actions, in the name of Jesus Christ.",
        "scriptureReference": "John 14:15",
        "scriptureText": "If ye love me, keep my commandments."
      },
      {
        "order": 25,
        "title": "Prayer Against Spiritual Laziness",
        "prayer": "Every force of spiritual laziness, prayerlessness, and carelessness weakening my walk with God, be overcome by the power of the Holy Spirit! Rekindle my passion for prayer, the Word, worship, fellowship, and righteous living, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:11",
        "scriptureText": "Not slothful in business; fervent in spirit; serving the Lord;"
      },
      {
        "order": 26,
        "title": "Prayer for Love and Peace in My Family",
        "prayer": "Father, let the fruit of the Holy Spirit manifest in my home. Every habit of unnecessary quarrels, selfishness, harshness, and strife, be uprooted! Make me an instrument of peace and reconciliation. Let love, patience, kindness, and understanding govern my relationships, in the name of Jesus Christ.",
        "scriptureReference": "Colossians 3:12–14",
        "scriptureText": "Put on therefore, as the elect of God, holy and beloved, bowels of mercies, kindness, humbleness of mind, meekness, longsuffering; Forbearing one another, and forgiving one another, if any man have a quarrel against any: even as Christ forgave you, so also [do] ye. And above all these things [put on] charity, which is the bond of perfectness."
      },
      {
        "order": 27,
        "title": "Prayer for Godly Character During Trials",
        "prayer": "O Lord, when I pass through difficult seasons, do not allow my heart to become bitter or rebellious. Let my challenges produce patience, perseverance, and Christlike character. Strengthen my faith through every trial, in the name of Jesus Christ.",
        "scriptureReference": "Romans 5:3–4",
        "scriptureText": "And not only [so], but we glory in tribulations also: knowing that tribulation worketh patience; And patience, experience; and experience, hope:"
      },
      {
        "order": 28,
        "title": "Prayer for the Leading of the Holy Spirit",
        "prayer": "Holy Spirit, lead me away from every path of sin and deception. Give me discernment to recognise Your leading and courage to obey You. Let my life be directed by Your wisdom and grounded in God's Word, in the name of Jesus Christ.",
        "scriptureReference": "Romans 8:14",
        "scriptureText": "For as many as are led by the Spirit of God, they are the sons of God."
      },
      {
        "order": 29,
        "title": "Prayer Against Spiritual Stagnation",
        "prayer": "Every cycle of spiritual stagnation, inconsistency, and repeated failure hindering my growth, be broken by the grace of God! Establish me in Your Word and strengthen my prayer life. Let my love, faith, patience, and holiness increase daily, in the name of Jesus Christ.",
        "scriptureReference": "2 Peter 3:18",
        "scriptureText": "But grow in grace, and [in] the knowledge of our Lord and Saviour Jesus Christ. To him [be] glory both now and for ever. Amen."
      },
      {
        "order": 30,
        "title": "Prayer for the Full Manifestation of the Fruit of the Spirit",
        "prayer": "Almighty Father, let my life become good soil for the work of the Holy Spirit! Let love replace hatred, joy overcome discouragement, peace overcome anxiety, patience overcome frustration, kindness overcome harshness, goodness overcome evil, faithfulness overcome inconsistency, gentleness overcome aggression, and self-control overcome ungodly desire. Transform me from the inside out, and let my life bring glory to Your name, in the name of Jesus Christ. Amen.",
        "scriptureReference": "John 15:5",
        "scriptureText": "I am the vine, ye [are] the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing."
      }
    ]
  },
  {
    "sourceNumber": 5,
    "topicLabel": "Producing Spiritual Gifts Upon My Life",
    "points": [
      {
        "order": 1,
        "title": "Prayer for the Release of Spiritual Gifts",
        "prayer": "O Lord, let every spiritual gift You have ordained for my life be awakened by the power of the Holy Spirit. I refuse to remain spiritually dormant. Empower me to fulfil my divine assignment and glorify Your name, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:4–6",
        "scriptureText": "Now there are diversities of gifts, but the same Spirit. And there are differences of administrations, but the same Lord. And there are diversities of operations, but it is the same God which worketh all in all."
      },
      {
        "order": 2,
        "title": "Prayer for a Fresh Filling of the Holy Spirit",
        "prayer": "Holy Spirit, fill me afresh with Your presence and power. Let every area of spiritual dryness receive divine refreshing. Empower me to live a holy life, witness boldly for Christ, and fulfil God's purpose for my life, in the name of Jesus Christ.",
        "scriptureReference": "Acts 1:8",
        "scriptureText": "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth."
      },
      {
        "order": 3,
        "title": "Prayer Against Spiritual Blindness",
        "prayer": "Every veil covering my spiritual understanding, be removed by the light of God's Word! Father, open the eyes of my understanding. Give me spiritual wisdom, discernment, and revelation so that I may understand Your will and walk in Your purpose, in the name of Jesus Christ.",
        "scriptureReference": "Ephesians 1:17–18",
        "scriptureText": "That the God of our Lord Jesus Christ, the Father of glory, may give unto you the spirit of wisdom and revelation in the knowledge of him: The eyes of your understanding being enlightened; that ye may know what is the hope of his calling, and what the riches of the glory of his inheritance in the saints,"
      },
      {
        "order": 4,
        "title": "Prayer for the Gift of Wisdom",
        "prayer": "O God, release upon me the wisdom that comes from the Holy Spirit. Deliver me from foolish decisions, confusion, and ungodly counsel. Grant me wisdom to handle difficult situations, make righteous decisions, and fulfil my assignment, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:8",
        "scriptureText": "For to one is given by the Spirit the word of wisdom; to another the word of knowledge by the same Spirit;"
      },
      {
        "order": 5,
        "title": "Prayer for the Gift of Knowledge",
        "prayer": "Father, grant me spiritual understanding and knowledge according to Your will. Remove ignorance that hinders my spiritual growth. Help me understand Your Word deeply and apply its truth faithfully in my life and service, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:8",
        "scriptureText": "For to one is given by the Spirit the word of wisdom; to another the word of knowledge by the same Spirit;"
      },
      {
        "order": 6,
        "title": "Prayer for the Gift of Discernment",
        "prayer": "O Lord, sharpen my spiritual discernment. Deliver me from deception, falsehood, and confusion. Help me distinguish truth from error and recognise what aligns with Your Word. Let my discernment be guided by Scripture, wisdom, humility, and the Holy Spirit, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:10",
        "scriptureText": "To another the working of miracles; to another prophecy; to another discerning of spirits; to another [divers] kinds of tongues; to another the interpretation of tongues:"
      },
      {
        "order": 7,
        "title": "Prayer for the Gift of Faith",
        "prayer": "Father, strengthen my faith in Your promises. Every seed of unbelief, doubt, and hopelessness working against my trust in You, lose your influence over my heart! Give me confidence to stand upon Your Word, even when circumstances appear difficult, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:9",
        "scriptureText": "To another faith by the same Spirit; to another the gifts of healing by the same Spirit;"
      },
      {
        "order": 8,
        "title": "Prayer for the Gift of Prophecy",
        "prayer": "O Lord, according to Your will, develop in me the spiritual gifts You have appointed for my service. If You have called me to prophesy, grant me grace to speak what is true, edifying, and consistent with Your Word. Deliver me from pride, presumption, and false declarations, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 14:1",
        "scriptureText": "Follow after charity, and desire spiritual [gifts], but rather that ye may prophesy."
      },
      {
        "order": 9,
        "title": "Prayer for the Gift of Healing",
        "prayer": "Father, let Your healing power be manifested according to Your will. Equip me to pray for the sick with faith, compassion, and humility. Use my life to bring encouragement, comfort, and hope to those who are suffering, and let every testimony bring glory to Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:9",
        "scriptureText": "To another faith by the same Spirit; to another the gifts of healing by the same Spirit;"
      },
      {
        "order": 10,
        "title": "Prayer for the Gift of Miracles",
        "prayer": "O Lord, manifest Your power according to Your sovereign will. Strengthen my faith in Your ability to do the impossible. Let my life testify to Your goodness, and use me as an instrument of Your grace, bringing glory to Your name rather than seeking personal recognition, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:10",
        "scriptureText": "To another the working of miracles; to another prophecy; to another discerning of spirits; to another [divers] kinds of tongues; to another the interpretation of tongues:"
      },
      {
        "order": 11,
        "title": "Prayer for the Gift of Speaking in Tongues",
        "prayer": "Holy Spirit, work in my life according to Your will. Teach me to seek spiritual gifts with a sincere heart and to exercise them in accordance with Scripture. Where the gift of tongues is given, grant me grace to use it with understanding, reverence, and order for the glory of God, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:10",
        "scriptureText": "To another the working of miracles; to another prophecy; to another discerning of spirits; to another [divers] kinds of tongues; to another the interpretation of tongues:"
      },
      {
        "order": 12,
        "title": "Prayer for the Interpretation of Tongues",
        "prayer": "Father, if You have appointed me to operate in the gift of interpretation of tongues, develop this gift in me according to Your will. Grant me spiritual understanding and wisdom so that whatever is communicated may edify the Church and honour Jesus Christ.",
        "scriptureReference": "1 Corinthians 12:10",
        "scriptureText": "To another the working of miracles; to another prophecy; to another discerning of spirits; to another [divers] kinds of tongues; to another the interpretation of tongues:"
      },
      {
        "order": 13,
        "title": "Prayer for Boldness in Spiritual Service",
        "prayer": "Every spirit of fear, intimidation, and spiritual timidity hindering my service to God, lose your hold over me! Holy Spirit, fill me with holy boldness. Empower me to preach the gospel, testify about Christ, and exercise the gifts You have entrusted to me with courage and humility, in the name of Jesus Christ.",
        "scriptureReference": "Acts 4:29–31",
        "scriptureText": "And now, Lord, behold their threatenings: and grant unto thy servants, that with all boldness they may speak thy word, By stretching forth thine hand to heal; and that signs and wonders may be done by the name of thy holy child Jesus. And when they had prayed, the place was shaken where they were assembled together; and they were all filled with the Holy Ghost, and they spake the word of God with boldness."
      },
      {
        "order": 14,
        "title": "Prayer Against Spiritual Laziness",
        "prayer": "O Lord, deliver me from spiritual laziness, prayerlessness, and neglect of the gifts You have given me. Rekindle my passion for prayer, studying Scripture, worship, and service. Help me develop my spiritual gifts through faithful practice and obedience, in the name of Jesus Christ.",
        "scriptureReference": "2 Timothy 1:6",
        "scriptureText": "Wherefore I put thee in remembrance that thou stir up the gift of God, which is in thee by the putting on of my hands."
      },
      {
        "order": 15,
        "title": "Prayer for Spiritual Growth and Maturity",
        "prayer": "Father, move me beyond spiritual immaturity. Establish me in Your Word and strengthen my ability to distinguish good from evil. Let my spiritual gifts develop alongside wisdom, character, and a deeper knowledge of Jesus Christ, in the name of Jesus Christ.",
        "scriptureReference": "Hebrews 5:14",
        "scriptureText": "But strong meat belongeth to them that are of full age, [even] those who by reason of use have their senses exercised to discern both good and evil."
      },
      {
        "order": 16,
        "title": "Prayer Against Pride in Spiritual Gifts",
        "prayer": "Every seed of spiritual pride, arrogance, and self-exaltation in my heart, be uprooted! Father, deliver me from using spiritual gifts to seek fame or control others. Clothe me with humility and teach me to exercise every gift in love, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 13:1–2",
        "scriptureText": "Though I speak with the tongues of men and of angels, and have not charity, I am become [as] sounding brass, or a tinkling cymbal. And though I have [the gift of] prophecy, and understand all mysteries, and all knowledge; and though I have all faith, so that I could remove mountains, and have not charity, I am nothing."
      },
      {
        "order": 17,
        "title": "Prayer for Love to Accompany Spiritual Gifts",
        "prayer": "Holy Spirit, let the love of Christ govern every spiritual gift operating in my life. Remove selfish ambition and the desire to impress people. Help me use whatever You have entrusted to me to strengthen others, build up the Church, and demonstrate God's love, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 13:13",
        "scriptureText": "And now abideth faith, hope, charity, these three; but the greatest of these [is] charity."
      },
      {
        "order": 18,
        "title": "Prayer for the Gift of Teaching",
        "prayer": "Father, if You have called me to teach Your Word, grant me understanding, clarity, accuracy, and wisdom. Deliver me from distorting Scripture or teaching from pride. Help me communicate Your truth faithfully so that lives may be transformed and believers may grow in Christ, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:6–7",
        "scriptureText": "Having then gifts differing according to the grace that is given to us, whether prophecy, [let us prophesy] according to the proportion of faith; Or ministry, [let us wait] on [our] ministering: or he that teacheth, on teaching;"
      },
      {
        "order": 19,
        "title": "Prayer for the Gift of Encouragement",
        "prayer": "O Lord, make me an instrument of encouragement. Let every word I speak bring hope, strength, and comfort to those who are discouraged. Deliver me from destructive speech and empower me to strengthen the weak, comfort the grieving, and point people toward Christ, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:8",
        "scriptureText": "Or he that exhorteth, on exhortation: he that giveth, [let him do it] with simplicity; he that ruleth, with diligence; he that sheweth mercy, with cheerfulness."
      },
      {
        "order": 20,
        "title": "Prayer for the Gift of Service",
        "prayer": "Father, reveal the areas of service for which You have equipped me. Deliver me from idleness and the desire for recognition. Give me a willing heart to serve in great and small responsibilities, knowing that my labour in the Lord is not in vain, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:6–7",
        "scriptureText": "Having then gifts differing according to the grace that is given to us, whether prophecy, [let us prophesy] according to the proportion of faith; Or ministry, [let us wait] on [our] ministering: or he that teacheth, on teaching;"
      },
      {
        "order": 21,
        "title": "Prayer for the Gift of Leadership",
        "prayer": "O Lord, develop godly leadership in me. Remove every trace of manipulation, selfish ambition, and abuse of authority. Grant me wisdom to lead with integrity, humility, diligence, and compassion, and help me direct others toward Your truth, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:8",
        "scriptureText": "Or he that exhorteth, on exhortation: he that giveth, [let him do it] with simplicity; he that ruleth, with diligence; he that sheweth mercy, with cheerfulness."
      },
      {
        "order": 22,
        "title": "Prayer for the Gift of Generosity",
        "prayer": "Father, deliver me from greed, selfishness, and a closed heart toward the needs of others. Give me grace to be generous with my resources, time, talents, and opportunities. Let my giving be sincere, cheerful, and guided by wisdom, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:8",
        "scriptureText": "Or he that exhorteth, on exhortation: he that giveth, [let him do it] with simplicity; he that ruleth, with diligence; he that sheweth mercy, with cheerfulness."
      },
      {
        "order": 23,
        "title": "Prayer for the Gift of Mercy",
        "prayer": "O Lord, fill my heart with compassion for those who are hurting, rejected, or struggling. Deliver me from judgmental attitudes and indifference. Give me grace to show mercy wisely and lovingly, reflecting the compassion of Jesus Christ, in the name of Jesus Christ.",
        "scriptureReference": "Romans 12:8",
        "scriptureText": "Or he that exhorteth, on exhortation: he that giveth, [let him do it] with simplicity; he that ruleth, with diligence; he that sheweth mercy, with cheerfulness."
      },
      {
        "order": 24,
        "title": "Prayer Against Every Hindrance to Spiritual Growth",
        "prayer": "Every sinful habit, distraction, and ungodly attachment hindering my spiritual growth, I renounce you in the name of Jesus Christ! Father, help me lay aside every weight that keeps me from serving You wholeheartedly. Strengthen me to pursue holiness and spiritual maturity with perseverance.",
        "scriptureReference": "Hebrews 12:1–2",
        "scriptureText": "Wherefore seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset [us], and let us run with patience the race that is set before us, Looking unto Jesus the author and finisher of [our] faith; who for the joy that was set before him endured the cross, despising the shame, and is set down at the right hand of the throne of God."
      },
      {
        "order": 25,
        "title": "Prayer for Spiritual Gifts to Edify the Church",
        "prayer": "Father, let every gift You have entrusted to me become a blessing to the body of Christ. Deliver me from using spiritual gifts for selfish purposes. Teach me to serve with accountability, humility, love, and a sincere desire to build up other believers, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 14:12",
        "scriptureText": "Even so ye, forasmuch as ye are zealous of spiritual [gifts], seek that ye may excel to the edifying of the church."
      },
      {
        "order": 26,
        "title": "Prayer for the Spirit of Prayer and Intercession",
        "prayer": "Holy Spirit, strengthen my prayer life and teach me to pray according to God's will. Deliver me from prayerlessness and spiritual distraction. Give me perseverance to intercede for my family, the Church, my community, and those who need Your intervention, in the name of Jesus Christ.",
        "scriptureReference": "Romans 8:26",
        "scriptureText": "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered."
      },
      {
        "order": 27,
        "title": "Prayer for Spiritual Gifts to Operate in Divine Order",
        "prayer": "Father, teach me to exercise every spiritual gift with wisdom, discipline, and reverence. Deliver me from confusion, disorder, and presumption. Let my spiritual life remain grounded in Scripture, guided by love, and submitted to godly accountability, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 14:40",
        "scriptureText": "Let all things be done decently and in order."
      },
      {
        "order": 28,
        "title": "Prayer for the Awakening of Dormant Gifts",
        "prayer": "O Lord, awaken my passion for the spiritual assignment You have given me. Whatever gift You have entrusted to me but I have neglected, help me recognise, develop, and exercise it faithfully. Replace fear with courage, confusion with wisdom, and complacency with diligence, in the name of Jesus Christ.",
        "scriptureReference": "2 Timothy 1:6–7",
        "scriptureText": "Wherefore I put thee in remembrance that thou stir up the gift of God, which is in thee by the putting on of my hands. For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind."
      },
      {
        "order": 29,
        "title": "Prayer for Faithfulness in Using Spiritual Gifts",
        "prayer": "Father, make me a faithful steward of every gift You have entrusted to me. Deliver me from comparison, jealousy, and the desire to imitate the calling of others. Help me recognise my own assignment, develop my gifts responsibly, and use them to serve others and glorify You, in the name of Jesus Christ.",
        "scriptureReference": "1 Peter 4:10–11",
        "scriptureText": "As every man hath received the gift, [even so] minister the same one to another, as good stewards of the manifold grace of God. If any man speak, [let him speak] as the oracles of God; if any man minister, [let him do it] as of the ability which God giveth: that God in all things may be glorified through Jesus Christ, to whom be praise and dominion for ever and ever. Amen."
      },
      {
        "order": 30,
        "title": "Prayer for the Full Manifestation of God's Gifts and Calling",
        "prayer": "Almighty Father, I surrender my life afresh to You. Let the Holy Spirit work in me according to Your perfect will. Awaken, develop, and strengthen every spiritual gift You have appointed for my life. Purify my motives, deepen my love for Christ, increase my understanding of Your Word, and empower me to serve faithfully. Let my gifts bring healing, encouragement, wisdom, and spiritual growth to others. May I use Your gifts for the advancement of Your kingdom and the glory of Jesus Christ. Amen.",
        "scriptureReference": "1 Corinthians 12:7",
        "scriptureText": "But the manifestation of the Spirit is given to every man to profit withal."
      }
    ]
  },
  {
    "sourceNumber": 6,
    "topicLabel": "The Wonderful Gift of Praise",
    "points": [
      {
        "order": 1,
        "title": "Prayer for a Heart of Praise",
        "prayer": "O Lord, awaken a fresh spirit of praise within me! Let my heart, mouth, and life continually declare Your goodness. Deliver me from spiritual coldness and make praise a joyful part of my daily walk, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 150:6",
        "scriptureText": "Let every thing that hath breath praise the LORD. Praise ye the LORD."
      },
      {
        "order": 2,
        "title": "Prayer to Praise God at All Times",
        "prayer": "Father, give me grace to praise You in every season. When life is easy and when the road is difficult, let my trust in You remain firm. I refuse to let circumstances silence my praise, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 34:1",
        "scriptureText": "I will bless the LORD at all times: his praise [shall] continually [be] in my mouth."
      },
      {
        "order": 3,
        "title": "Prayer Against Murmuring and Complaining",
        "prayer": "Every habit of murmuring, grumbling, and constant complaint, lose your hold over my life! Holy Spirit, teach me to replace complaints with gratitude and to trust God's wisdom in every circumstance, in the name of Jesus Christ.",
        "scriptureReference": "Philippians 2:14",
        "scriptureText": "Do all things without murmurings and disputings:"
      },
      {
        "order": 4,
        "title": "Prayer for a Thankful Heart",
        "prayer": "Father, open my eyes to recognise Your goodness in my life. Deliver me from ingratitude and entitlement. Let thanksgiving flow from my heart daily, in the name of Jesus Christ.",
        "scriptureReference": "1 Thessalonians 5:18",
        "scriptureText": "In every thing give thanks: for this is the will of God in Christ Jesus concerning you."
      },
      {
        "order": 5,
        "title": "Prayer for Praise in Difficult Seasons",
        "prayer": "O Lord, strengthen me to praise You even when I do not understand my circumstances. Let hardship not steal my faith or gratitude. Teach me to rejoice in You, my Saviour and strength, in the name of Jesus Christ.",
        "scriptureReference": "Habakkuk 3:17–18",
        "scriptureText": "Although the fig tree shall not blossom, neither [shall] fruit [be] in the vines; the labour of the olive shall fail, and the fields shall yield no meat; the flock shall be cut off from the fold, and [there shall be] no herd in the stalls: Yet I will rejoice in the LORD, I will joy in the God of my salvation."
      },
      {
        "order": 6,
        "title": "Prayer for Deliverance from Discouragement",
        "prayer": "Every cloud of discouragement seeking to silence my praise, lift by the grace of God! Speak hope into my soul, O Lord, and remind me of Your faithfulness. I will yet praise You, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 42:11",
        "scriptureText": "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, [who is] the health of my countenance, and my God."
      },
      {
        "order": 7,
        "title": "Prayer for the Garment of Praise",
        "prayer": "Father, clothe me with the garment of praise and remove the heaviness that weighs upon my spirit. Let worship rise where discouragement once ruled, and let Your joy renew my strength, in the name of Jesus Christ.",
        "scriptureReference": "Isaiah 61:3",
        "scriptureText": "To appoint unto them that mourn in Zion, to give unto them beauty for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness; that they might be called trees of righteousness, the planting of the LORD, that he might be glorified."
      },
      {
        "order": 8,
        "title": "Prayer for Praise That Glorifies God",
        "prayer": "O Lord, purify my motives in worship. Deliver me from praising You to impress people or seek recognition. Let every song, word, and act of thanksgiving direct honour to Your holy name, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 115:1",
        "scriptureText": "Not unto us, O LORD, not unto us, but unto thy name give glory, for thy mercy, [and] for thy truth's sake."
      },
      {
        "order": 9,
        "title": "Prayer for Boldness in Praise",
        "prayer": "Father, remove shame and fear that keep me from expressing sincere praise. Give me boldness to testify of Your goodness with humility and reverence, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 27:6",
        "scriptureText": "And now shall mine head be lifted up above mine enemies round about me: therefore will I offer in his tabernacle sacrifices of joy; I will sing, yea, I will sing praises unto the LORD."
      },
      {
        "order": 10,
        "title": "Prayer for Praise in the Morning",
        "prayer": "Lord, let praise be among the first words of my day. Before anxiety and responsibilities occupy my mind, help me remember Your mercy and faithfulness. Establish my day in gratitude and trust, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 59:16",
        "scriptureText": "But I will sing of thy power; yea, I will sing aloud of thy mercy in the morning: for thou hast been my defence and refuge in the day of my trouble."
      },
      {
        "order": 11,
        "title": "Prayer for Praise in the Night",
        "prayer": "Father, even in quiet and difficult nights, let my heart remain turned toward You. Replace restless thoughts with remembrance of Your goodness, and give me peace as I worship You, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 42:8",
        "scriptureText": "[Yet] the LORD will command his lovingkindness in the daytime, and in the night his song [shall be] with me, [and] my prayer unto the God of my life."
      },
      {
        "order": 12,
        "title": "Prayer for Praise That Strengthens Faith",
        "prayer": "O Lord, as I praise You and remember Your Word, strengthen my faith. Let praise remind me of Your character and promises. Deliver me from unbelief and help me trust You more deeply, in the name of Jesus Christ.",
        "scriptureReference": "Romans 10:17",
        "scriptureText": "So then faith [cometh] by hearing, and hearing by the word of God."
      },
      {
        "order": 13,
        "title": "Prayer for Praise in the Congregation",
        "prayer": "Father, make me a sincere participant in the worship of Your people. Deliver me from distraction and self-consciousness. Help me encourage others through reverent, joyful, and Scripture-shaped praise, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 22:22",
        "scriptureText": "I will declare thy name unto my brethren: in the midst of the congregation will I praise thee."
      },
      {
        "order": 14,
        "title": "Prayer for a Song of Praise",
        "prayer": "O Lord, put a new song of gratitude and testimony in my heart. Renew my wonder at Your grace and help me speak of Your goodness. Let my life become a testimony that points others to You, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 40:3",
        "scriptureText": "And he hath put a new song in my mouth, [even] praise unto our God: many shall see [it], and fear, and shall trust in the LORD."
      },
      {
        "order": 15,
        "title": "Prayer for Praise Through the Name of Jesus",
        "prayer": "Heavenly Father, thank You for access to Your presence through Jesus Christ. Help me continually offer praise from a sincere heart. Let my thanksgiving honour the name of Jesus and reflect the hope I have in Him, in the name of Jesus Christ.",
        "scriptureReference": "Hebrews 13:15",
        "scriptureText": "By him therefore let us offer the sacrifice of praise to God continually, that is, the fruit of [our] lips giving thanks to his name."
      },
      {
        "order": 16,
        "title": "Prayer Against Pride in Worship",
        "prayer": "Every seed of pride and performance in my worship, be uprooted! Father, teach me to approach You with humility and sincerity. Let my praise flow from love and reverence rather than a desire to be noticed, in the name of Jesus Christ.",
        "scriptureReference": "James 4:10",
        "scriptureText": "Humble yourselves in the sight of the Lord, and he shall lift you up."
      },
      {
        "order": 17,
        "title": "Prayer for Praise Rooted in God's Word",
        "prayer": "Lord, fill my heart with Your Word so that my praise is truthful and full of understanding. Guard me from empty words, and teach me to worship You with a mind renewed by Scripture, in the name of Jesus Christ.",
        "scriptureReference": "Colossians 3:16",
        "scriptureText": "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord."
      },
      {
        "order": 18,
        "title": "Prayer for Praise in Spirit and Truth",
        "prayer": "Father, teach me to worship You sincerely, with a heart made alive by Your Spirit and grounded in truth. Remove hypocrisy and distraction from my worship. Let my praise be pleasing to You, in the name of Jesus Christ.",
        "scriptureReference": "John 4:23–24",
        "scriptureText": "But the hour cometh, and now is, when the true worshippers shall worship the Father in spirit and in truth: for the Father seeketh such to worship him. God [is] a Spirit: and they that worship him must worship [him] in spirit and in truth."
      },
      {
        "order": 19,
        "title": "Prayer for Family Praise",
        "prayer": "O Lord, establish a culture of thanksgiving and worship in my home. Help my family remember Your goodness, encourage one another, and serve You faithfully. Let peace and gratitude grow among us, in the name of Jesus Christ.",
        "scriptureReference": "Joshua 24:15",
        "scriptureText": "And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that [were] on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD."
      },
      {
        "order": 20,
        "title": "Prayer for Praise to Overcome Fear",
        "prayer": "Whenever fear rises within me, remind me to turn my attention to You. Let praise declare that You are trustworthy and present with me. Strengthen my heart to face challenges with faith, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 56:3–4",
        "scriptureText": "What time I am afraid, I will trust in thee. In God I will praise his word, in God I have put my trust; I will not fear what flesh can do unto me."
      },
      {
        "order": 21,
        "title": "Prayer for Praise During Spiritual Battles",
        "prayer": "Father, teach me to praise You while I seek Your wisdom and follow Your direction in difficult battles. Let worship strengthen my courage and keep my heart anchored in You. Fight for me according to Your will, in the name of Jesus Christ.",
        "scriptureReference": "2 Chronicles 20:21–22",
        "scriptureText": "And when he had consulted with the people, he appointed singers unto the LORD, and that should praise the beauty of holiness, as they went out before the army, and to say, Praise the LORD; for his mercy [endureth] for ever. And when they began to sing and to praise, the LORD set ambushments against the children of Ammon, Moab, and mount Seir, which were come against Judah; and they were smitten."
      },
      {
        "order": 22,
        "title": "Prayer for Freedom from Shame",
        "prayer": "O Lord, heal the shame that makes me hide from You. Remind me of Your mercy and the dignity You give through Christ. Let my testimony and praise magnify Your goodness, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 34:3–5",
        "scriptureText": "O magnify the LORD with me, and let us exalt his name together. I sought the LORD, and he heard me, and delivered me from all my fears. They looked unto him, and were lightened: and their faces were not ashamed."
      },
      {
        "order": 23,
        "title": "Prayer for Praise Instead of Envy",
        "prayer": "Father, deliver me from comparing my life with others. Help me remember Your personal goodness and give thanks for the blessings You have given me. Let gratitude silence envy and strengthen contentment, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 103:2",
        "scriptureText": "Bless the LORD, O my soul, and forget not all his benefits:"
      },
      {
        "order": 24,
        "title": "Prayer for Praise with Understanding",
        "prayer": "Lord, help me praise You with both heart and understanding. Let my worship be sincere, thoughtful, and aligned with Your truth. Teach me to recognise the meaning of the words I sing and to live them out, in the name of Jesus Christ.",
        "scriptureReference": "1 Corinthians 14:15",
        "scriptureText": "What is it then? I will pray with the spirit, and I will pray with the understanding also: I will sing with the spirit, and I will sing with the understanding also."
      },
      {
        "order": 25,
        "title": "Prayer for Praise That Builds Others Up",
        "prayer": "Father, let my praise encourage those around me. Keep my words free from mockery and pride. Use my gratitude and testimony to strengthen the weary and direct others toward the hope found in Christ, in the name of Jesus Christ.",
        "scriptureReference": "Ephesians 5:19–20",
        "scriptureText": "Speaking to yourselves in psalms and hymns and spiritual songs, singing and making melody in your heart to the Lord; Giving thanks always for all things unto God and the Father in the name of our Lord Jesus Christ;"
      },
      {
        "order": 26,
        "title": "Prayer for Consistency in Praise",
        "prayer": "O Lord, deliver me from praising You only when things go my way. Establish a consistent life of worship in me. Let gratitude become a daily discipline and a sincere response to Your unfailing love, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 145:2",
        "scriptureText": "Every day will I bless thee; and I will praise thy name for ever and ever."
      },
      {
        "order": 27,
        "title": "Prayer for Praise in Times of Waiting",
        "prayer": "Father, as I wait for Your direction and answers, keep my heart from despair. Give me patience to trust Your timing and grace to praise You while I wait, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 40:1–3",
        "scriptureText": "I waited patiently for the LORD; and he inclined unto me, and heard my cry. He brought me up also out of an horrible pit, out of the miry clay, and set my feet upon a rock, [and] established my goings. And he hath put a new song in my mouth, [even] praise unto our God: many shall see [it], and fear, and shall trust in the LORD."
      },
      {
        "order": 28,
        "title": "Prayer for Praise for God's Creation and Goodness",
        "prayer": "Creator of heaven and earth, open my eyes to the signs of Your wisdom and goodness around me. Let creation remind me of Your greatness and move me to worship You with reverence and gratitude, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 19:1",
        "scriptureText": "The heavens declare the glory of God; and the firmament sheweth his handywork."
      },
      {
        "order": 29,
        "title": "Prayer for a Lifestyle of Praise",
        "prayer": "Father, let praise become more than words I speak at church. Let my choices, conduct, service, and relationships honour You. May my whole life express gratitude and worship, in the name of Jesus Christ.",
        "scriptureReference": "Psalm 100:4",
        "scriptureText": "Enter into his gates with thanksgiving, [and] into his courts with praise: be thankful unto him, [and] bless his name."
      },
      {
        "order": 30,
        "title": "Prayer for the Wonderful Gift of Praise",
        "prayer": "Almighty Father, thank You for the wonderful privilege of praising You. Let my lips never be permanently silenced by trouble, fear, or ingratitude. Fill me with sincere worship, deepen my trust in You, and let my life declare Your mighty works and excellent greatness. May all glory belong to You, in the name of Jesus Christ. Amen.",
        "scriptureReference": "Psalm 150:1–2",
        "scriptureText": "Praise ye the LORD. Praise God in his sanctuary: praise him in the firmament of his power. Praise him for his mighty acts: praise him according to his excellent greatness."
      }
    ]
  }
] as const satisfies readonly AttachedTopic[];
