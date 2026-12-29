export class BadRequestError extends Error {
    constructor(message) {
        super(message);
        this.statusCode = 400;
    }
}

export class ConflictError extends Error {
    constructor(message) {
        super(message);
        this.statusCode = 409;
    }
}