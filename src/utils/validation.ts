export const required = (msg = 'Required') => (v: string) => !!v || msg;
export const isEmail = (v: string) => /\S+@\S+\.\S+/.test(v) || 'Invalid email';
export const minLength = (n: number) => (v: string) => v?.length >= n || `Min ${n}`;
