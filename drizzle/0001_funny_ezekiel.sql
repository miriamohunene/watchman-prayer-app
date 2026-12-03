CREATE TABLE `localCredentials` (
	`userId` int NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `localCredentials_userId` PRIMARY KEY(`userId`)
);
--> statement-breakpoint
CREATE TABLE `userPrayerBookmarks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`topicId` varchar(191) NOT NULL,
	`prayerPointId` varchar(191) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userPrayerBookmarks_id` PRIMARY KEY(`id`),
	CONSTRAINT `userPrayerBookmarks_user_point_unique` UNIQUE(`userId`,`prayerPointId`)
);
--> statement-breakpoint
CREATE TABLE `userPrayerFavorites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`topicId` varchar(191) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userPrayerFavorites_id` PRIMARY KEY(`id`),
	CONSTRAINT `userPrayerFavorites_user_topic_unique` UNIQUE(`userId`,`topicId`)
);
--> statement-breakpoint
CREATE TABLE `userPrayerProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`topicId` varchar(191) NOT NULL,
	`prayerPointId` varchar(191) NOT NULL,
	`prayerNumber` int NOT NULL,
	`completedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userPrayerProgress_id` PRIMARY KEY(`id`),
	CONSTRAINT `userPrayerProgress_user_point_unique` UNIQUE(`userId`,`prayerPointId`)
);
--> statement-breakpoint
CREATE TABLE `userPrayerSessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`topicId` varchar(191) NOT NULL,
	`prayerMoment` varchar(24) NOT NULL,
	`lastPrayerPoint` int NOT NULL DEFAULT 0,
	`totalPrayerPoints` int NOT NULL,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`completedAt` timestamp,
	CONSTRAINT `userPrayerSessions_id` PRIMARY KEY(`id`),
	CONSTRAINT `userPrayerSessions_user_topic_unique` UNIQUE(`userId`,`topicId`)
);
--> statement-breakpoint
CREATE TABLE `userProfiles` (
	`userId` int NOT NULL,
	`age` int NOT NULL,
	`streetAddress` text NOT NULL,
	`city` varchar(120) NOT NULL,
	`stateProvince` varchar(120) NOT NULL,
	`postalCode` varchar(32) NOT NULL,
	`country` varchar(120) NOT NULL,
	`phoneNumber` varchar(32) NOT NULL,
	`emailVerified` boolean NOT NULL DEFAULT false,
	`legacyProfileKey` varchar(36),
	`acceptedTermsAt` timestamp NOT NULL,
	`acceptedPrivacyAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `userProfiles_userId` PRIMARY KEY(`userId`),
	CONSTRAINT `userProfiles_legacy_profile_unique` UNIQUE(`legacyProfileKey`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_email_unique` UNIQUE(`email`);--> statement-breakpoint
ALTER TABLE `localCredentials` ADD CONSTRAINT `localCredentials_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `userPrayerBookmarks` ADD CONSTRAINT `userPrayerBookmarks_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `userPrayerFavorites` ADD CONSTRAINT `userPrayerFavorites_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `userPrayerProgress` ADD CONSTRAINT `userPrayerProgress_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `userPrayerSessions` ADD CONSTRAINT `userPrayerSessions_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `userProfiles` ADD CONSTRAINT `userProfiles_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `userPrayerBookmarks_user_topic_idx` ON `userPrayerBookmarks` (`userId`,`topicId`);--> statement-breakpoint
CREATE INDEX `userPrayerProgress_user_topic_idx` ON `userPrayerProgress` (`userId`,`topicId`);--> statement-breakpoint
CREATE INDEX `userPrayerSessions_user_updated_idx` ON `userPrayerSessions` (`userId`,`updatedAt`);