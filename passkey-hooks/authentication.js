// Hooking Authentication Ceremony (Authenticate using an Authenticator)
const originalGet = navigator.credentials.get;

navigator.credentials.get = async function (...args) {
  console.log("[*] WebAuthn navigator.credentials.get() was called.");

  /*
   * Print Information
   */

  console.log("Object:")
  console.dir(args[0]);

  console.log("JSON:")
  console.log(JSON.stringify(args[0], (_, v) => v instanceof ArrayBuffer ? btoa(String.fromCharCode(...new Uint8Array(v))) : v, 2));

  console.log("RP ID: " + args[0].publicKey?.rpId);
  console.log("User Verification: " + args[0].publicKey?.userVerification);
  console.log("Challenge: " + btoa(String.fromCharCode(...new Uint8Array(args[0].publicKey?.challenge))) + " (" + args[0].publicKey?.challenge.byteLength * 8 + " bits)");

  console.log("Allow Credentials:");
  args[0].publicKey.allowCredentials?.forEach((credential) => console.log("  " + credential?.type + " " + btoa(String.fromCharCode(...new Uint8Array(credential?.id))) + " (" + credential?.id?.byteLength * 8 + " bits)" + " (Transports: " + credential?.transports?.join(',') + ")"));


  /*
   * Change Arguments
   */

  // Set userVerification to discouraged to not ask for a PIN
  // args[0].publicKey.userVerification = "discouraged";

  // Manually add allowCredentials if these are not passed automatically.
  // These are required when userVerification is disabled, otherwise the PIN is required to enumerate them
  // Needs the base64UrlToArrayBuffer() helper function below.
  // const base64credential = "VGhpcyBpcyBqdXN0IHNvbWUgZXhhbXBsZSBjcmVkZW50aWFsLiBMRyBNw6RudfCfmIkK";
  // args[0].publicKey.allowCredentials = [ { "id": base64UrlToArrayBuffer(base64credential), "type": "public-key", "transports": [ ]  } ];

  // Remove allowCredentials, so you are asked which one you want to use if multiple from the same key are supported
  // args[0].publicKey.allowCredentials = undefined;

  debugger;

  return originalGet.apply(this, args);
};

// Helper Function to convert base64URL to ArrayBuffer
function base64UrlToArrayBuffer(base64url) {
  let base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');

  const pad = base64.length % 4;
  if (pad) base64 += '='.repeat(4 - pad);

  const binary = atob(base64);

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes.buffer;
};
