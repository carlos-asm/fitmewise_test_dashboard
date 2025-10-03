export class Email {
    private readonly value: string;
    private constructor(value: string) { this.value = value; }
    static create(raw: string): Email {
        const norm = raw.trim().toLowerCase();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm);
        if (!ok) throw new Error(`Invalid email: ${raw}`);
        return new Email(norm);
    }
    toString() { return this.value; }
}
