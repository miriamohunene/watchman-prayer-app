CREATE TABLE `generatedPrayerContent` (
	`id` int AUTO_INCREMENT NOT NULL,
	`batchId` varchar(36) NOT NULL,
	`profileKey` varchar(36) NOT NULL,
	`topicId` varchar(191) NOT NULL,
	`contentType` enum('title','emotionalConnection','openingWorship','mainPrayer','prayerPoint','declaration','reflection','closingPrayer') NOT NULL,
	`content` text NOT NULL,
	`normalizedHash` varchar(64) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `generatedPrayerContent_id` PRIMARY KEY(`id`),
	CONSTRAINT `generatedPrayerContent_hash_unique` UNIQUE(`normalizedHash`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`openId` varchar(64) NOT NULL,
	`name` text,
	`email` varchar(320),
	`loginMethod` varchar(64),
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_openId_unique` UNIQUE(`openId`)
);
--> statement-breakpoint
CREATE INDEX `generatedPrayerContent_topic_idx` ON `generatedPrayerContent` (`topicId`);--> statement-breakpoint
CREATE INDEX `generatedPrayerContent_profile_idx` ON `generatedPrayerContent` (`profileKey`);