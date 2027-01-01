import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { compile } from 'sass';
import { describe, expect, it } from 'vitest';

const css = compile(
	resolve( process.cwd(), 'src/editor/pattern-picker/style.scss' )
).css;
describe( 'pattern picker layout badge', () => {
	it( 'positions the badge above the preview content', () => {
		const dom = new JSDOM( `
			<style>${ css }</style>
			<span class="modal-kit-picker__preview"></span>
			<span class="modal-kit-picker__layout">Split</span>
		` );

		expect(
			dom.window.getComputedStyle(
				dom.window.document.querySelector( '.modal-kit-picker__layout' )
			).position
		).toBe( 'relative' );
	} );
} );
