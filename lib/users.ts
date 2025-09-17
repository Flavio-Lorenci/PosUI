export interface User {
  name: string;
  color: string;
  pattern: 'martini' | 'utensils' | 'mug' | 'bowl' | 'whisk';
  underline?: boolean;
}

export const users: User[] = [
  { name: 'Nancy', color: 'var(--tile-red-1)', pattern: 'martini', underline: true },
  { name: 'Jared', color: 'var(--tile-slate)', pattern: 'utensils' },
  { name: 'Nicole Jones', color: 'var(--tile-violet)', pattern: 'mug', underline: true },
  { name: 'Kenneth G.', color: 'var(--tile-blue)', pattern: 'martini' },
  { name: 'Jerry G.', color: 'var(--tile-red-2)', pattern: 'bowl', underline: true },
  { name: 'Barbara', color: 'var(--tile-aqua)', pattern: 'mug' },
  { name: 'Runner', color: 'var(--tile-violet-2)', pattern: 'utensils' },
  { name: 'Chef', color: 'var(--tile-green)', pattern: 'whisk', underline: true },
  { name: 'Hostess', color: 'var(--tile-red-1)', pattern: 'martini' },
  { name: 'Bartender', color: 'var(--tile-cyan)', pattern: 'bowl' },
  { name: 'Gretta', color: 'var(--tile-teal)', pattern: 'mug' },
];
