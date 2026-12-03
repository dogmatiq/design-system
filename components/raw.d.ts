// Vite imports a file's text, instead of running it, when the path ends in
// `?raw`.
declare module "*?raw" {
	const text: string;
	export default text;
}
