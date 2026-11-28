import { defineConfig } from 'jsrepo';
import stripTypes from '@jsrepo/transform-javascript';

export default defineConfig({
    // configure where stuff comes from here
    registries: ['https://reactbits.dev/r'],
    // configure where stuff goes here
    paths: {
        '*': './React/components',
        '@components': './React/components',
		file: './React/components',
		component: './React/components'
    },
	transforms: [stripTypes()]
});