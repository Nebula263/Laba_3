const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { LoginResponseDTO } = require("../dto");

class AuthService {
  constructor({ jwtConfig, userRepository, validationService }) {
    this.jwtConfig = jwtConfig;
    this.userRepository = userRepository;
    this.validationService = validationService;
  }

  async verifyPassword(password, passwordHash) {
    return bcrypt.compare(password, passwordHash);
  }

  generateToken(user) {
    return jwt.sign(
      { sub: user.id, username: user.username, role: user.role },
      this.jwtConfig.secret,
      { expiresIn: this.jwtConfig.expiresIn }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, this.jwtConfig.secret);
    } catch {
      return null;
    }
  }

  async hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  async login(rawUsername, rawPassword) {
    const username = this.validationService.sanitizeText(rawUsername, 64);
    const password = this.validationService.sanitizeText(rawPassword, 128);

    if (!username || !password) {
      return { ok: false, status: 400, message: "Укажите логин и пароль" };
    }

    const user = await this.userRepository.findByUsername(username);
    if (!user) {
      return { ok: false, status: 401, message: "Неверный логин или пароль" };
    }

    const valid = await this.verifyPassword(password, user.passwordHash);
    if (!valid) {
      return { ok: false, status: 401, message: "Неверный логин или пароль" };
    }

    const token = this.generateToken(user);
    const dto = new LoginResponseDTO({
      token,
      username: user.username,
      role: user.role,
    });

    return { ok: true, dto };
  }
}

module.exports = { AuthService };
