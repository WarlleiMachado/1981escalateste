"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginWithMagicLink = exports.requestMagicLink = exports.loginWithGoogle = exports.login = exports.register = void 0;
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const google_auth_library_1 = require("google-auth-library");
const nodemailer_1 = __importDefault(require("nodemailer"));
const prisma = new client_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_change_me_in_prod';
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const client = new google_auth_library_1.OAuth2Client(GOOGLE_CLIENT_ID);
// Email Transporter
const transporter = nodemailer_1.default.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});
// Helper to normalize email
const normalizeEmail = (email) => email.toLowerCase().trim();
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, email, password, phone } = req.body;
        if (!email || !password || !name) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        const normalizedEmail = normalizeEmail(email);
        const existingUser = yield prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        const user = yield prisma.user.create({
            data: {
                name,
                email: normalizedEmail,
                password: hashedPassword,
                role: 'visitor',
            },
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '7d',
        });
        const { password: _ } = user, userWithoutPassword = __rest(user, ["password"]);
        res.status(201).json({ user: userWithoutPassword, token });
    }
    catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Missing credentials' });
        }
        const normalizedEmail = normalizeEmail(email);
        const user = yield prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const isPasswordValid = yield bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        // Update lastActiveAt
        yield prisma.user.update({
            where: { id: user.id },
            data: { lastActiveAt: new Date() }
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '7d',
        });
        const { password: _ } = user, userWithoutPassword = __rest(user, ["password"]);
        res.json({ user: userWithoutPassword, token });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});
exports.login = login;
const loginWithGoogle = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { credential } = req.body;
        if (!GOOGLE_CLIENT_ID) {
            console.error('GOOGLE_CLIENT_ID not configured in backend');
            return res.status(500).json({ error: 'Server configuration error: Google Auth not set up' });
        }
        const ticket = yield client.verifyIdToken({
            idToken: credential,
            audience: GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        if (!payload || !payload.email) {
            return res.status(400).json({ error: 'Invalid Google Token or Email missing' });
        }
        const normalizedEmail = normalizeEmail(payload.email);
        // Find or Create User
        let user = yield prisma.user.findUnique({
            where: { email: normalizedEmail },
        });
        if (!user) {
            // Create user for the first time
            // Generate a random password since they use Google
            const randomPassword = Math.random().toString(36).slice(-8);
            const hashedPassword = yield bcryptjs_1.default.hash(randomPassword, 10);
            user = yield prisma.user.create({
                data: {
                    name: payload.name || 'Google User',
                    email: normalizedEmail,
                    password: hashedPassword,
                    role: 'visitor', // Default role for new users is visitor
                    avatar: payload.picture,
                    lastActiveAt: new Date(),
                },
            });
            console.log(`New user created via Google: ${user.email} (${user.role})`);
        }
        else {
            // Update lastActiveAt and avatar if changed
            yield prisma.user.update({
                where: { id: user.id },
                data: {
                    lastActiveAt: new Date(),
                    avatar: payload.picture || user.avatar
                }
            });
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '7d',
        });
        const { password: _ } = user, userWithoutPassword = __rest(user, ["password"]);
        res.json({ user: userWithoutPassword, token });
    }
    catch (error) {
        console.error('Google Login Error:', error);
        // Send a JSON error even on crash
        res.status(500).json({ error: 'Google authentication failed internally' });
    }
});
exports.loginWithGoogle = loginWithGoogle;
const requestMagicLink = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email } = req.body;
        if (!email)
            return res.status(400).json({ error: 'Email required' });
        const normalizedEmail = normalizeEmail(email);
        // We don't check if user exists, we just send the link.
        // If they don't exist, we'll create them on login (magic-login).
        // OR we can choose to only allow existing users.
        // Prompt implies: "user can enter app... via email link... identifying access level"
        // So we should allow it.
        // Use a shorter expiration for magic links (e.g., 15 minutes)
        const magicToken = jsonwebtoken_1.default.sign({ email: normalizedEmail, type: 'magic-link' }, JWT_SECRET, { expiresIn: '15m' });
        // Build the link (assuming frontend is on origin)
        // In prod this should use an env var for the frontend URL
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
        const link = `${frontendUrl}/magic-login?token=${magicToken}`;
        console.log(`MAGIC LINK FOR ${normalizedEmail}: ${link}`);
        const dateStr = new Date().toUTCString();
        // Send Email
        const mailOptions = {
            from: process.env.SMTP_USER || '"Organize App" <noreply@organize.com>',
            to: normalizedEmail,
            subject: `Login no app Organize solicitado em ${dateStr}`,
            html: `
                <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
                    <p>Olá,</p>
                    <p>Recebemos uma solicitação de login no app Organize com este endereço de e-mail em ${dateStr}. Se você quiser fazer login com a conta <a href="mailto:${normalizedEmail}">${normalizedEmail}</a>, clique neste link:</p>
                    <p><a href="${link}" style="display: inline-block; font-weight: bold; color: #1a73e8; text-decoration: none;">Fazer login no app Organize</a></p>
                    <p>Caso não tenha solicitado esse link, ignore este e-mail.</p>
                    <p>Obrigado,</p>
                    <p>Equipe do app Organize</p>
                </div>
            `
        };
        try {
            if (process.env.SMTP_USER && process.env.SMTP_PASS) {
                yield transporter.sendMail(mailOptions);
                console.log('Magic link email sent to:', normalizedEmail);
            }
            else {
                console.warn('SMTP not configured, skipping email send. Use console link.');
            }
        }
        catch (emailError) {
            console.error('Failed to send email:', emailError);
        }
        // In development, return the link so frontend can display it for testing
        // This solves the "email not arriving" issue during dev
        // User requested strict production behavior: NO LINK in response.
        if (process.env.NODE_ENV !== 'production') {
            // Only log to console, do not send to frontend to avoid "security bypass" perception
            console.log('DEV MODE - MAGIC LINK (Not sent to frontend):', link);
        }
        res.json({ message: 'Link de acesso enviado! Verifique seu email.' });
    }
    catch (error) {
        console.error('Magic Link Request Error:', error);
        res.status(500).json({ error: 'Failed to request magic link' });
    }
});
exports.requestMagicLink = requestMagicLink;
const loginWithMagicLink = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { token } = req.body;
        if (!token)
            return res.status(400).json({ error: 'Token required' });
        // Verify token
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        if (decoded.type !== 'magic-link' || !decoded.email) {
            return res.status(400).json({ error: 'Invalid magic token' });
        }
        const normalizedEmail = normalizeEmail(decoded.email);
        let user = yield prisma.user.findUnique({
            where: { email: normalizedEmail }
        });
        if (!user) {
            // Create user automatically if not exists? Or deny?
            // Prompt says "logins should be made... by email and password... or direct login"
            // Usually magic link implies user exists OR auto-creation. Let's auto-create for better UX.
            const randomPassword = Math.random().toString(36).slice(-8);
            const hashedPassword = yield bcryptjs_1.default.hash(randomPassword, 10);
            user = yield prisma.user.create({
                data: {
                    name: normalizedEmail.split('@')[0], // Fallback name
                    email: normalizedEmail,
                    password: hashedPassword,
                    role: 'visitor', // Default role
                    lastActiveAt: new Date(),
                },
            });
            console.log(`New user created via Magic Link: ${user.email} (${user.role})`);
        }
        else {
            // Update lastActiveAt
            yield prisma.user.update({
                where: { id: user.id },
                data: { lastActiveAt: new Date() }
            });
        }
        const appToken = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, {
            expiresIn: '7d',
        });
        const { password: _ } = user, userWithoutPassword = __rest(user, ["password"]);
        res.json({ user: userWithoutPassword, token: appToken });
    }
    catch (error) {
        console.error('Magic Link Login Error:', error);
        res.status(401).json({ error: 'Invalid or expired magic link' });
    }
});
exports.loginWithMagicLink = loginWithMagicLink;
