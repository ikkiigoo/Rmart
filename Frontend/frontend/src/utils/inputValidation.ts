export class InputValidator {
  
  static sanitizeHtml(input: string): string {
    if (!input) return '';
    return input.replace(/<[^>]*>/g, '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#x27;');
  }

  static validateEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email) && email.length <= 254;
  }

  static validatePassword(password: string): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
    
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    
    if (!/\d/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    
    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static validateProductName(name: string): boolean {
    const sanitized = this.sanitizeHtml(name);
    return sanitized.length >= 2 && sanitized.length <= 255;
  }

  static validatePrice(price: string | number): boolean {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return !isNaN(numPrice) && numPrice > 0 && numPrice <= 999999.99;
  }

  static validateQuantity(quantity: string | number): boolean {
    const numQuantity = typeof quantity === 'string' ? parseInt(quantity) : quantity;
    return Number.isInteger(numQuantity) && numQuantity > 0 && numQuantity <= 100;
  }

  static sanitizeSearchQuery(query: string): string {
    if (!query) return '';
    
    // Remove potential XSS and SQL injection patterns
    const sanitized = this.sanitizeHtml(query)
      .replace(/[<>\"'%;()&+]/g, '')
      .replace(/script/gi, '')
      .replace(/javascript/gi, '')
      .replace(/vbscript/gi, '')
      .replace(/onload/gi, '')
      .replace(/onerror/gi, '');
    
    return sanitized.trim().substring(0, 100);
  }

  static validateFileUpload(file: File): { isValid: boolean; error?: string } {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Only JPEG, PNG, GIF, and WebP images are allowed'
      };
    }
    
    if (file.size > maxSize) {
      return {
        isValid: false,
        error: 'File size must be less than 5MB'
      };
    }
    
    return { isValid: true };
  }

  static escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  static validatePhoneNumber(phone: string): boolean {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  }

  static validateCreditCard(cardNumber: string): boolean {
    // Basic Luhn algorithm validation
    const num = cardNumber.replace(/\D/g, '');
    if (num.length < 13 || num.length > 19) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = num.length - 1; i >= 0; i--) {
      let digit = parseInt(num.charAt(i));
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  }
}

export default InputValidator;