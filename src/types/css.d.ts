// Allow importing CSS/SASS/LESS files as side-effects or modules
declare module '*.css';
declare module '*.scss';
declare module '*.sass';
declare module '*.less';

// For CSS modules (when you import styles as objects)
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.sass' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
