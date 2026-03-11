import { defineConfig } from '@qavajs/playwright';
import Memory from './memory';
import App from './page_object';

export default defineConfig({
    paths: [
        'features/**/qavajs.feature'
    ],
    require: [
        'node_modules/@qavajs/playwright/steps.js',
        'steps/*.ts'
    ],
    memory: new Memory(),
    pageObject: new App(),
});
