<?php
/**
 * Plugin Name: FIFTYONE LAB Storefront
 * Description: Manage bilingual Next.js homepage campaign headlines under Settings > General.
 * Version: 1.0.0
 */
defined('ABSPATH') || exit;
add_action('admin_init', function () {
    foreach (['id', 'en'] as $lang) {
        $key = 'fiftyone_campaign_' . $lang;
        register_setting('general', $key, ['type' => 'string', 'sanitize_callback' => 'sanitize_text_field']);
        add_settings_field($key, 'FIFTYONE LAB (' . strtoupper($lang) . ')', function () use ($key) {
            printf('<input class="regular-text" maxlength="54" name="%1$s" id="%1$s" value="%2$s">', esc_attr($key), esc_attr(get_option($key, '')));
        }, 'general', 'default', ['label_for' => $key]);
    }
});
add_action('rest_api_init', function () {
    register_rest_route('fiftyone/v1', '/campaign', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            return ['id' => get_option('fiftyone_campaign_id', ''), 'en' => get_option('fiftyone_campaign_en', '')];
        }
    ]);
});
