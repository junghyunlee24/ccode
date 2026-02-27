/**
 * @module user
 * @description Represents an application user with validated email management.
 */

class User {
  /**
   * Creates a new User instance.
   * @param {number|string} id - Unique identifier for the user.
   * @param {string} name - Display name of the user.
   * @param {string} email - Valid email address; throws if invalid.
   * @throws {Error} If `email` does not pass {@link User.isValidEmail}.
   */
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.setEmail(email);
  }

  /**
   * Validates an email address with a basic format check.
   * @param {string} email - The email string to test.
   * @returns {boolean} `true` if the email matches `local@domain.tld` format.
   */
  static isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Returns the user's current email address.
   * @returns {string}
   */
  getEmail() {
    return this.email;
  }

  /**
   * Updates the user's email address after validating it.
   * @param {string} email - New email address.
   * @throws {Error} If `email` is not a valid email address.
   */
  setEmail(email) {
    if (!User.isValidEmail(email)) {
      throw new Error(`Invalid email address: ${email}`);
    }
    this.email = email;
  }

  /**
   * Returns the user's current display name.
   * @returns {string}
   */
  getName() {
    return this.name;
  }

  /**
   * Updates the user's display name.
   * @param {string} name - New display name.
   */
  setName(name) {
    this.name = name;
  }
}

module.exports = User;
