export interface VerificationResult {
  email: string;
  valid: boolean;
  deliverable: boolean;
  catchAll: boolean;
  reason?: string;
}

export async function verifyEmail(email: string): Promise<VerificationResult> {
  // Stub — integrate with ZeroBounce, NeverBounce, etc.
  if (!process.env.SEARCH_API_KEY) {
    return mockVerify(email);
  }

  const domain = email.split("@")[1];
  if (!domain) {
    return { email, valid: false, deliverable: false, catchAll: false, reason: "Invalid format" };
  }

  // Basic MX check stub via DNS would go here
  return mockVerify(email);
}

function mockVerify(email: string): VerificationResult {
  const roleBased = ["info@", "noreply@", "admin@", "support@"].some((p) =>
    email.toLowerCase().startsWith(p)
  );
  if (roleBased) {
    return {
      email,
      valid: true,
      deliverable: false,
      catchAll: false,
      reason: "Role-based address",
    };
  }
  return {
    email,
    valid: true,
    deliverable: true,
    catchAll: false,
    reason: "Mock verification — configure verification API for production",
  };
}
