export default class UnAuthorizedError extends Error {
    constructor() {
        super("UnAuthorized");
    }
}