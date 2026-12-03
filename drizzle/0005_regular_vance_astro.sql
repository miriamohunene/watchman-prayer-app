CREATE INDEX `generatedPrayerContent_topic_type_idx` ON `generatedPrayerContent` (`topicId`,`contentType`);--> statement-breakpoint
CREATE INDEX `generatedPrayerContent_profile_topic_idx` ON `generatedPrayerContent` (`profileKey`,`topicId`);--> statement-breakpoint
CREATE INDEX `userPrayerSessions_open_topic_idx` ON `userPrayerSessions` (`userId`,`topicId`,`completedAt`,`updatedAt`);