const paths={
domestic:'<path d="M3 21h18M5 21V9h14v12M3 9l9-6 9 6zM9 12v5m6-5v5M10 21v-3h4v3"/>',
security:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="m8 12 3 3 5-6"/>',
economy:'<path d="M3 20h18M5 20V9m5 11V9m4 11V9m5 11V9M3 8l9-5 9 5z"/>',
order:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6h14M5 18h14"/>',
values:'<path d="M12 3v18M4 7h16M5 7l-3 7h6zm14 0-3 7h6zM8 21h8"/>',
technology:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/><rect x="10" y="10" width="4" height="4"/>',
diplomacy:'<path d="M3 4h14v11H8l-5 4zM17 8h4v13l-4-4h-5v-2"/><path d="M6 8h8m-8 3h5"/>',
threat:'<path d="m12 3 10 18H2zM12 9v5m0 3v1"/>',
civilization:'<path d="M3 21V8l9-5 9 5v13M3 9h18M7 9v12m5-12v12m5-12v12M2 21h20"/>'
};
export function icon(id){return `<svg class="axis-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id]||paths.order}</svg>`;}
