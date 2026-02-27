const assert = require('assert');
const User = require('./user');

let passed = 0;
let failed = 0;

function test(description, fn) {
  try {
    fn();
    console.log(`  PASS: ${description}`);
    passed++;
  } catch (err) {
    console.log(`  FAIL: ${description}`);
    console.log(`    ${err.message}`);
    failed++;
  }
}

console.log('User class tests\n');

// Constructor
test('creates a user with id, name, and email', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  assert.strictEqual(user.id, 1);
  assert.strictEqual(user.name, 'Alice');
  assert.strictEqual(user.email, 'alice@example.com');
});

test('throws on invalid email in constructor', () => {
  assert.throws(() => new User(1, 'Alice', 'not-an-email'), /Invalid email address/);
});

// getName / setName
test('getName returns the current name', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  assert.strictEqual(user.getName(), 'Alice');
});

test('setName updates the name', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  user.setName('Bob');
  assert.strictEqual(user.getName(), 'Bob');
});

// getEmail / setEmail
test('getEmail returns the current email', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  assert.strictEqual(user.getEmail(), 'alice@example.com');
});

test('setEmail updates with a valid email', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  user.setEmail('alice@newdomain.com');
  assert.strictEqual(user.getEmail(), 'alice@newdomain.com');
});

test('setEmail throws on invalid email', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  assert.throws(() => user.setEmail('bad-email'), /Invalid email address/);
});

// isValidEmail
test('isValidEmail returns true for valid email', () => {
  assert.strictEqual(User.isValidEmail('test@example.com'), true);
});

test('isValidEmail returns false for invalid email', () => {
  assert.strictEqual(User.isValidEmail('not-an-email'), false);
  assert.strictEqual(User.isValidEmail('missing@domain'), false);
  assert.strictEqual(User.isValidEmail('@nodomain.com'), false);
});

// --- Additional unit tests: edge cases & boundary conditions ---

console.log('\nisValidEmail — edge cases');

test('isValidEmail returns true for subdomain email', () => {
  assert.strictEqual(User.isValidEmail('user@mail.example.com'), true);
});

test('isValidEmail returns true for plus-addressed email', () => {
  assert.strictEqual(User.isValidEmail('user+label@example.com'), true);
});

test('isValidEmail returns true for dotted local part', () => {
  assert.strictEqual(User.isValidEmail('first.last@example.com'), true);
});

test('isValidEmail returns false for empty string', () => {
  assert.strictEqual(User.isValidEmail(''), false);
});

test('isValidEmail returns false for email with spaces', () => {
  assert.strictEqual(User.isValidEmail('user @example.com'), false);
});

test('isValidEmail returns false for multiple @ signs', () => {
  assert.strictEqual(User.isValidEmail('a@b@example.com'), false);
});

console.log('\nConstructor — edge cases');

test('constructor accepts a string id', () => {
  const user = new User('abc-123', 'Alice', 'alice@example.com');
  assert.strictEqual(user.id, 'abc-123');
});

test('constructor accepts id of 0', () => {
  const user = new User(0, 'Alice', 'alice@example.com');
  assert.strictEqual(user.id, 0);
});

test('constructor stores name as provided (no trimming)', () => {
  const user = new User(1, '  Bob  ', 'bob@example.com');
  assert.strictEqual(user.name, '  Bob  ');
});

console.log('\nsetName — edge cases');

test('setName accepts an empty string', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  user.setName('');
  assert.strictEqual(user.getName(), '');
});

test('setName accepts a name with special characters', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  user.setName("O'Brien-Smith");
  assert.strictEqual(user.getName(), "O'Brien-Smith");
});

console.log('\nsetEmail — error message content');

test('setEmail error message includes the invalid email', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  try {
    user.setEmail('not-valid');
    assert.fail('Expected an error to be thrown');
  } catch (err) {
    assert.ok(
      err.message.includes('not-valid'),
      `Expected error to mention the bad email, got: ${err.message}`,
    );
  }
});

test('email is unchanged after a failed setEmail call', () => {
  const user = new User(1, 'Alice', 'alice@example.com');
  try {
    user.setEmail('bad');
  } catch (_) {
    // expected
  }
  assert.strictEqual(user.getEmail(), 'alice@example.com');
});

test('isValidEmail returns false for double dot in domain', () => {
  assert.strictEqual(User.isValidEmail('user@domain..com'), false);
});

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
