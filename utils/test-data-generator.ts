export function generateRandomEmail(): string {
    const randomNumber = Math.floor(Math.random() * 100000);

    return `testuser${randomNumber}@example.com`;
}

export function generateRandomUsername(): string {
    const randomNumber = Math.floor(Math.random() * 100000);

    return `testuser${randomNumber}`;
}

export function generateFutureDate(days: number): string {
    const date = new Date();

    date.setDate(date.getDate() + days);

    return date.toISOString().split('T')[0];
}

export function generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

