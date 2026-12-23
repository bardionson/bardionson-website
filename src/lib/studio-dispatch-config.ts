export function studioDispatchResendKey() {
  return (
    process.env.STUDIO_DISPATCH_RESEND_API_KEY?.trim() ||
    process.env.RESEND_API_KEY?.trim()
  );
}
