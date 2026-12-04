<?php

/*
 * Vercel serverless entry point (runtime: vercel-php).
 *
 * The deployment filesystem is read-only except /tmp, so Laravel's storage
 * directory and its bootstrap caches are pointed there before booting.
 * Uploaded images are stored in the database (media table), not on disk.
 */
$storage = '/tmp/storage';
foreach (['app', 'framework/cache/data', 'framework/views', 'framework/sessions', 'logs'] as $dir) {
    if (! is_dir("{$storage}/{$dir}")) {
        mkdir("{$storage}/{$dir}", 0755, true);
    }
}
$_ENV['LARAVEL_STORAGE_PATH'] = $_SERVER['LARAVEL_STORAGE_PATH'] = $storage;

require __DIR__ . '/../public/index.php';
