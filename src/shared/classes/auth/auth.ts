/**
 * Access Token
 */
 export class AccessToken {
	status: boolean;
	id: number;
	token: string;
	role: string;
	emailOrMobile: string;
	verify?: boolean;
	verificationToken?: string;
}

/**
 * Forgot Password Payload
 */
export interface EmailMobilePayload {
	emailOrMobile: string;
}

/**
 * OTP Verify Payload
 */
export interface OTPVerifyPayload {
	emailOrMobile: string;
	otp: string;
	isForgot?: boolean;
}

/**
 * Profile Update Payload
 */
export interface ProfileUpdatePayload {
	firstName: string;
	lastName: string;
}

/**
 * Reset Password
 */
export interface ResetPasswordPayload {
	verificationToken: string;
	newPassword: string;
	confirmPassword?: string;
}

/**
 * Chnage Password
 */
export interface ChangePasswordPayload {
	currentPassword: string;
	newPassword: string;
	confirmPassword?: string;
}

/**
 * Login Payload
 */
export interface LoginPayload {
	emailOrMobile: string;
	password: string;
}

/**
 * Change Email Payload
 */
export interface ChangeEmailPayload {
	email: string;
}

/**
 * Update Email Payload
 */
export interface UpdateEmailPayload {
	email: string;
	otp: string;
}

/**
 * Change Mobile Payload
 */
export interface ChangeMobilePayload {
	mobileNumber: string;
}

/**
 * Update Mobile Payload
 */
export interface UpdateMobilePayload {
	mobileNumber: string;
	otp: string;
}