export interface TokenStore {
    set(token: string): Promise<void>;
    get(): Promise<string | undefined>;
    clear(): Promise<void>;
}
