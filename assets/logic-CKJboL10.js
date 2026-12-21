var e=`export const displayName = (email: string): string => {
  const local = email.split('@')[0] ?? 'there';
  const cleaned = local.replace(/[._-]+/g, ' ').trim();
  if (cleaned === '') return 'There';
  return cleaned
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const initials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('') || 'K';

export const sessionFor = (email: string, mode: string) => ({
  name: displayName(email),
  email,
  mode,
});
`;export{e as default};