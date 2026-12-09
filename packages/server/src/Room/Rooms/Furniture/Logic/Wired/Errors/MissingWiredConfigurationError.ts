export default class MissingWiredConfigurationError extends Error {
    constructor() {
        super("Missing Wired configuration!");
    }
}
