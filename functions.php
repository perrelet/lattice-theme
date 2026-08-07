<?php

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('menus');
    add_theme_support('html5', ['search-form', 'gallery', 'caption']);
});

add_filter('template_include', function ($template) {
    return get_template_directory() . '/index.php';
}, 99);
