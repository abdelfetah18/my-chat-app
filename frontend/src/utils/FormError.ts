export default class FormError extends Error {
    constructor(public message: string, public errors: Record<string, string[]>) {
        super(message);
    }
}