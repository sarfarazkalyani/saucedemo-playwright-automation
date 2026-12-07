export function getCredentials() {
  const username = process.env.SAUCEDEMO_USERNAME;
  const password = process.env.SAUCEDEMO_PASSWORD;

  if (!username || !password) {
    throw new Error("Check that your SauceDemo username and password are set.");
  }

  return { username, password };

}