class User {
  constructor({ id, username, passwordHash, role }) {
    this.id = id;
    this.username = username;
    this.passwordHash = passwordHash;
    this.role = role;
  }

  static fromRecord(record) {
    if (!record) return null;
    return new User({
      id: record.id,
      username: record.username,
      passwordHash: record.passwordHash,
      role: record.role,
    });
  }
}

module.exports = { User };
