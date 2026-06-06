// Allow importing CSS / CSS-module files (used by the Expo scaffold's global.css
// and *.module.css). Without this, `tsc --noEmit` errors on those side-effect imports.
declare module '*.css';
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
