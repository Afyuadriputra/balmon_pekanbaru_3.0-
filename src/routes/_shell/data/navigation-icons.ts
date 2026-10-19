import type { Component } from 'svelte';
import type { IconProps } from '@lucide/svelte';
import {
	Landmark,
	Info,
	Target,
	ListChecks,
	Network,
	MapPinned,
	LayoutGrid,
	AppWindow,
	ScanSearch,
	MessagesSquare,
	BadgeCheck,
	CircleQuestionMark,
	MessageSquareWarning,
	Files,
	FolderOpen,
	Scale,
	ClipboardCheck,
	FileText,
	PanelsTopLeft,
	Newspaper,
	BookOpen
} from '@lucide/svelte';

/**
 * Shared registry mapping semantic submenu keys to Lucide Svelte components.
 * Single source of truth for both desktop MegaMenu and mobile drawer.
 *
 * Note: CircleHelp is exported as CircleQuestionMark in @lucide/svelte v1.52.0.
 */
export const submenuIcons = {
	// Profil (6)
	landmark: Landmark,
	info: Info,
	target: Target,
	'list-checks': ListChecks,
	network: Network,
	'map-pinned': MapPinned,

	// Layanan (7)
	'layout-grid': LayoutGrid,
	'app-window': AppWindow,
	'scan-search': ScanSearch,
	'messages-square': MessagesSquare,
	'badge-check': BadgeCheck,
	'circle-help': CircleQuestionMark,
	'message-square-warning': MessageSquareWarning,

	// Informasi Publik (5)
	files: Files,
	'folder-open': FolderOpen,
	scale: Scale,
	'clipboard-check': ClipboardCheck,
	'file-text': FileText,

	// Publikasi (3)
	'panels-top-left': PanelsTopLeft,
	newspaper: Newspaper,
	'book-open': BookOpen
} as const satisfies Record<string, Component<IconProps>>;

export type SubmenuIconKey = keyof typeof submenuIcons;
