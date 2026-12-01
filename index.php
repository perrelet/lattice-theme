<?php

if (!class_exists(Lattice\App::class)) {
    wp_die('This theme renders through the Lattice framework, and no active plugin loads it.', 'Lattice is not loaded', ['response' => 503]);
}

Lattice\App::render();
