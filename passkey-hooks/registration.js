// Hooking Registration Ceremony (Register a new Authenticator)
const originalCreate = navigator.credentials.create;

navigator.credentials.create = async function (...args) {
  console.log("[*] WebAuthn navigator.credentials.create() was called.");

  /*
   * Print Information
   */

  console.log("Object:");
  console.dir(args[0]);

  console.log("JSON:");
  console.log(JSON.stringify(args[0], (_, v) => v instanceof ArrayBuffer ? btoa(String.fromCharCode(...new Uint8Array(v))) : v, 2));

  console.log("User ID: " + String.fromCharCode(...new Uint8Array(args[0].publicKey?.user?.id)));
  console.log("User ID (base64): " + btoa(String.fromCharCode(...new Uint8Array(args[0].publicKey?.user?.id))));
  console.log("Display Name: " + args[0].publicKey.user.displayName);
  console.log("Name: " + args[0].publicKey.user.name);

  console.log("Challenge: " + btoa(String.fromCharCode(...new Uint8Array(args[0].publicKey?.challenge))) + " (" + args[0].publicKey?.challenge.byteLength * 8 + " bits)");

  console.log("Public Key Algorithms (COSE Algorithms https://www.iana.org/assignments/cose/cose.xhtml#algorithms):");
  args[0].publicKey.pubKeyCredParams.forEach((pubkeytype) => console.log("  " + pubkeytype.type + " " + pubkeytype.alg));

  console.log("User Verification: " + args[0].publicKey?.authenticatorSelection?.userVerification);
  console.log("Attestation: " + args[0].publicKey?.attestation);

  console.log("Resident Key: " + args[0].publicKey?.authenticatorSelection?.residentKey);
  console.log("Require Resident Key (deprecated): " + args[0].publicKey?.authenticatorSelection?.requireResidentKey);

  console.log("Extensions: Credential Protection Policy: " + args[0].publicKey?.extensions?.credentialProtectionPolicy);
  console.log("Extensions: Enforce Credential Protection Policy: " + args[0].publicKey?.extensions?.enforceCredentialProtectionPolicy);

  console.log("Excluded Credentials:");
  args[0].publicKey.excludeCredentials?.forEach((credential) => console.log("  " + credential?.type + " " + btoa(String.fromCharCode(...new Uint8Array(credential?.id))) + " (" + credential?.id?.byteLength * 8 + " bits)" + " (Transports: " + credential?.transports?.join(',') + ")"));

  /*
   * Change Arguments
   */

  // Set userVerification to discouraged to not ask for a PIN during registration
  // args[0].publicKey.authenticatorSelection.userVerification = "discouraged";

  debugger;

  return originalCreate.apply(this, args);
};
