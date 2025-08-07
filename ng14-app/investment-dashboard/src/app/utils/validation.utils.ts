export class ValidationUtils {
  static isValidQuantity(quantity: number): boolean {
    return Number.isInteger(quantity) && quantity > 0;
  }

  static isValidPrice(price: number): boolean {
    return !isNaN(price) && price > 0;
  }

  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static isNotEmpty(value: string): boolean {
    return value.trim().length > 0;
  }

  static sanitizeString(input: string): string {
    return input.trim().replace(/[<>]/g, '');
  }
}
