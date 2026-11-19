export default class UnAuthorizedError extends Error {
    constructor(message: string | undefined) {
        super(message || "Unauthorized");
    }
}