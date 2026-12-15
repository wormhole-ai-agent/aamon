CREATE TABLE `post_translations` (
	`post_id` integer NOT NULL,
	`locale` text NOT NULL,
	`title` text NOT NULL,
	`excerpt` text DEFAULT '' NOT NULL,
	`content` text DEFAULT '' NOT NULL,
	`updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	PRIMARY KEY(`post_id`, `locale`),
	FOREIGN KEY (`post_id`) REFERENCES `posts`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
ALTER TABLE `posts` ADD `source_locale` text DEFAULT 'zh-TW' NOT NULL;--> statement-breakpoint
INSERT INTO `post_translations` (`post_id`, `locale`, `title`, `excerpt`, `content`, `updated_at`)
SELECT `id`, 'zh-TW', `title`, `excerpt`, `content`, `updated_at` FROM `posts`;
