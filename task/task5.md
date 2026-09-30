
TASK:
Refactor the Balmon Pekanbaru homepage static content architecture so media and link fields can support multiple source types while preserving the current UI/UX exactly.

TECH STACK:

- SvelteKit 5
- Svelte 5 runes
- TypeScript strict
- Tailwind CSS 4
- pnpm

IMPORTANT SCOPE:
Only change code directly related to:

- image source contracts
- video source contracts
- link/file source contracts
- homepage static data files that use those contracts
- components that must be updated only because the data shape changes

DO NOT modify unrelated code.

==================================================

1. PRIMARY GOAL
   ==================================================

Create reusable content/media contracts that support:

IMAGE:

- local/static file
- external URL / CDN

VIDEO:

- local/static video file
- YouTube URL/embed

LINK:

- internal route
- external URL
- downloadable/file URL

The frontend UI must not care where the actual media came from.

Example principle:

image.source.src

must work whether the source is:

- /images/example.webp
- https://cdn.example.com/example.webp
- backend storage URL later

==================================================
2. CREATE SHARED CONTRACT
=========================

Create:

src/lib/content/media.ts

Use discriminated unions.

Implement approximately:

export type ImageSource =
	| {
			type: 'file';
			src: string;
	  }
	| {
			type: 'url';
			src: string;
	  };

export type ImageMedia = {
	source: ImageSource;
	alt: string;
};

export type VideoSource =
	| {
			type: 'file';
			src: string;
			poster?: ImageMedia;
	  }
	| {
			type: 'youtube';
			url: string;
			embedUrl: string;
			thumbnail: ImageMedia;
	  };

export type VideoMedia = {
	source: VideoSource;
	title: string;
	ariaLabel: string;
};

export type LinkSource =
	| {
			type: 'internal';
			href: string;
	  }
	| {
			type: 'external';
			href: string;
	  }
	| {
			type: 'file';
			href: string;
			download?: boolean;
	  };

Keep this file minimal.

Do NOT introduce:

- classes
- runtime factories
- unnecessary helper abstractions
- complex generic systems

==================================================
3. STATIC DATA FILES
====================

Inspect:

src/routes/(beranda)/data/
├── 01-intro.ts
├── 02-role.ts
├── 03-services.ts
├── 04-coverage.ts
├── 05-performance.ts
├── 06-updates.ts
└── 07-connect.ts

Refactor ONLY fields that represent:

- image
- video
- link/file target

Do NOT change:

- text/copy
- labels
- statistics
- content order
- section names
- values
- icon keys
- IDs
- ratios
- business meaning

==================================================
4. IMAGE CONTRACT
=================

Convert image data to this shape:

image: {
	source: {
		type: 'file' | 'url',
		src: '...'
	},
	alt: '...'
}

Example external image:

image: {
	source: {
		type: 'url',
		src: 'https://postel.go.id/example.jpg'
	},
	alt: 'Kegiatan monitoring spektrum'
}

Example local image:

image: {
	source: {
		type: 'file',
		src: '/images/home/coverage/riau.webp'
	},
	alt: 'Peta wilayah Provinsi Riau'
}

Use:

satisfies ImageMedia

where useful.

Preserve:

as const

on section root objects.

==================================================
5. VIDEO CONTRACT
=================

Refactor the homepage video data to support both:

A. YouTube

video: {
	title: '...',
	ariaLabel: '...',
	source: {
		type: 'youtube',
		url: 'https://www.youtube.com/watch?v=...',
		embedUrl: 'https://www.youtube-nocookie.com/embed/...',
		thumbnail: {
			source: {
				type: 'url',
				src: 'https://i.ytimg.com/...'
			},
			alt: '...'
		}
	}
}

B. File video

video: {
	title: '...',
	ariaLabel: '...',
	source: {
		type: 'file',
		src: '/videos/profile.mp4',
		poster: {
			source: {
				type: 'file',
				src: '/images/video/profile.webp'
			},
			alt: '...'
		}
	}
}

Current active data should continue using the existing YouTube video.

Do NOT change the visible title/copy.

==================================================
6. LINK CONTRACT
================

Where appropriate, migrate actions from:

action: {
	label: '...',
	href: '/...'
}

to:

action: {
	label: '...',
	target: {
		type: 'internal',
		href: '/...'
	}
}

External:

target: {
	type: 'external',
	href: 'https://...'
}

File:

target: {
	type: 'file',
	href: '/documents/example.pdf',
	download: true
}

IMPORTANT:
Do NOT blindly migrate every href if that creates unnecessary changes.

Only refactor links where this generalized contract is useful.

Navigation.ts can remain unchanged unless there is a direct technical need.

==================================================
7. COMPONENT CHANGES
====================

Update components only where required by the new data shape.

For images change:

data.image.src

to:

data.image.source.src

and preserve:

alt={data.image.alt}

Do NOT alter existing:

- wrappers
- classes
- aspect ratios
- object-cover/object-contain choice
- rounded corners
- grid
- breakpoints
- text
- hover behavior
- animation
- spacing

Example:

<img
	src={data.image.source.src}
	alt={data.image.alt}
	loading="lazy"
	decoding="async"
	class="EXISTING CLASSES"
/>

Do not redesign anything.

==================================================
8. VIDEO COMPONENT
==================

For the current video component, support discriminated rendering.

If:

data.video.source.type === 'youtube'

preserve the current thumbnail/banner UI.

Use:

data.video.source.thumbnail.source.src

for the image.

The existing click behavior can continue opening:

data.video.source.url

Do NOT automatically load the YouTube iframe unless the current component already does so.

If:

data.video.source.type === 'file'

render the local/CDN video using:

<video
	src={data.video.source.src}
	poster={data.video.source.poster?.source.src}
	controls
	preload="metadata"
	playsinline
/>

IMPORTANT:
Preserve the existing visual composition as closely as possible.

If the existing design uses a custom play banner, do not redesign it.

Only add the minimum conditional logic required.

==================================================
9. LINK COMPONENT BEHAVIOR
==========================

If a component now receives LinkSource:

internal:

- normal href
- no target="_blank"

external:

- target="_blank"
- rel="noopener noreferrer"

file:

- normal href
- add download only when download === true

Do not add new visual indicators or icons.

Keep existing button/link UI unchanged.

==================================================
10. FUTURE CRUD COMPATIBILITY
=============================

The resulting frontend contract should be ready for future API responses.

The UI must not depend on:

- Windows local paths
- actual filesystem location
- hardcoded upload storage implementation

Never expose paths like:

D:\KERJA\...

Browser-consumable local files must use:

/images/...
/videos/...
/documents/...

Future uploaded backend files may use:

https://cdn.example.go.id/...

The same component must work for both.

==================================================
11. IMPORTANT NON-GOALS
=======================

DO NOT:

- redesign UI
- change Tailwind classes unless required for type/data compatibility
- modify animations
- modify smooth scrolling
- modify Lenis/Motion setup
- modify API architecture
- create CRUD/backend
- create upload forms
- download assets
- optimize images
- rename sections
- change routes
- move section components
- restructure +page.ts unnecessarily
- change SEO
- change content
- introduce new dependencies

==================================================
12. TYPES
=========

Keep strict TypeScript.

Do not use:

any

Prefer:

import type { ImageMedia, VideoMedia, LinkSource } from '$lib/content/media';

Use discriminated unions so TypeScript narrows automatically:

if (video.source.type === 'youtube') {
	// url, embedUrl, thumbnail available
}

if (video.source.type === 'file') {
	// src, poster available
}

==================================================
13. KEEP CHANGES SMALL
======================

Before editing:

1. inspect all relevant data files
2. inspect components consuming image/video/action fields
3. map exactly which references will break
4. edit only those files

Do NOT globally search-and-replace `href` or `image`.

Do NOT touch unrelated components.

==================================================
14. COMMENTS
============

Keep comments short.

Example:

<!-- Image -->

<!-- Video -->

<!-- Link -->

Avoid large decorative comment blocks.

==================================================
15. VALIDATION
==============

After implementation run:

pnpm exec svelte-kit sync
pnpm check
pnpm build

Fix all errors.

Also search the codebase for outdated references such as:

.image.src
videoHref
videoAriaLabel
videoThumbnail
videoPlaceholder
action.href

Only fix occurrences related to migrated contracts.

Do NOT alter valid unrelated occurrences.

==================================================
16. FINAL REPORT
================

Report clearly:

1. files created
2. files modified
3. image contract implemented
4. video contract implemented
5. link contract implemented
6. which static sections were migrated
7. which components required compatibility changes
8. which files were intentionally left untouched
9. pnpm check result
10. pnpm build result

NO REDESIGN GUARANTEE:
The rendered website must look the same before and after this refactor, except where technically necessary to support multiple media/link source types.

Proceed with the smallest safe refactor.
