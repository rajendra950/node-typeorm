import nodemailer, { Transporter } from 'nodemailer';
import config from '../environment';
import { logConsole } from '../utils/logger';

export class EmailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.EMAIL_HOST,
      port: config.EMAIL_PORT,
      secure: config.EMAIL_PORT === 465,
      auth: config.EMAIL_USER && config.EMAIL_PASSWORD ? {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASSWORD,
      } : undefined,
    });
  }

  /**
   * Send a simple email
   */
  async sendEmail(to: string, subject: string, html: string, text?: string): Promise<boolean> {
    try {
      const mailOptions = {
        from: config.EMAIL_FROM,
        to,
        subject,
        html,
        text: text || '',
      };

      const info = await this.transporter.sendMail(mailOptions);
      logConsole.info('Email sent successfully', { messageId: info.messageId, to });
      return true;
    } catch (error) {
      logConsole.error('Failed to send email', { error, to, subject });
      return false;
    }
  }

  /**
   * Send welcome email
   */
  async sendWelcomeEmail(to: string, name: string): Promise<boolean> {
    const subject = 'Welcome to Our Platform!';
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Welcome ${name}!</h2>
        <p>Thank you for registering with us. We're excited to have you on board.</p>
        <p>If you have any questions, feel free to reach out to our support team.</p>
        <p>Best regards,<br>The Team</p>
      </div>
    `;
    return await this.sendEmail(to, subject, html);
  }

  /**
   * Send password reset email
   */
  async sendPasswordResetEmail(to: string, name: string, resetToken: string): Promise<boolean> {
    const resetUrl = `${config.CORS_ORIGIN}/reset-password?token=${resetToken}`;
    const subject = 'Password Reset Request';
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Hello ${name},</h2>
        <p>You requested to reset your password. Click the link below to proceed:</p>
        <p><a href="${resetUrl}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a></p>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <p>Best regards,<br>The Team</p>
      </div>
    `;
    return await this.sendEmail(to, subject, html);
  }

  /**
   * Send email verification
   */
  async sendVerificationEmail(to: string, name: string, verificationToken: string): Promise<boolean> {
    const verifyUrl = `${config.CORS_ORIGIN}/verify-email?token=${verificationToken}`;
    const subject = 'Verify Your Email Address';
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Hello ${name},</h2>
        <p>Please verify your email address by clicking the link below:</p>
        <p><a href="${verifyUrl}" style="background-color: #2196F3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Verify Email</a></p>
        <p>This link will expire in 24 hours.</p>
        <p>Best regards,<br>The Team</p>
      </div>
    `;
    return await this.sendEmail(to, subject, html);
  }

  /**
   * Send custom notification email
   */
  async sendNotification(to: string, subject: string, message: string): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>${subject}</h2>
        <p>${message}</p>
        <p>Best regards,<br>The Team</p>
      </div>
    `;
    return await this.sendEmail(to, subject, html);
  }
}

export default new EmailService();

