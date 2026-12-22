export const SECTIONS = ['colors', 'type', 'glass', 'buttons', 'cards', 'navigation', 'overlays', 'data', 'states', 'languages', 'yasnava-browse', 'yasnava-player', 'yascareer', 'yasguard', 'yasforma'];
export const VIEWPORTS = { phone: [390, 844], tablet: [820, 1180], desktop: [1280, 900], tv: [1920, 1080] };
export const url = (s, { theme = 'dark', dir = 'ltr', lang = 'en', profile = 'web', glass = 'balanced' } = {}) => `/playground/preview.html?${new URLSearchParams({ s, theme, dir, lang, profile, glass })}`;
