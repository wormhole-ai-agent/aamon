CREATE TABLE `categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`names` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `categories_slug_unique` ON `categories` (`slug`);--> statement-breakpoint
ALTER TABLE `posts` ADD `category_id` integer REFERENCES categories(id) ON DELETE set null;--> statement-breakpoint
CREATE INDEX `posts_category_id_idx` ON `posts` (`category_id`);
--> statement-breakpoint
INSERT INTO `categories` (`slug`, `names`) VALUES ('cybersecurity', '{"zh-TW":"資安","zh":"网络安全","en":"Cybersecurity"}');