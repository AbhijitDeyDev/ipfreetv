import { defineConfig } from 'vite';
import { angularConfig } from '@nativescript/vite-angular';

export default defineConfig(({ mode }) => angularConfig({ mode }));
