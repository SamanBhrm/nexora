
const USERS_KEY = "nexora-demo-users";
const SESSION_KEY = "nexora-user-session";

const getUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
};

const hashPassword = async (password, salt) => {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 310000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const createSalt = () => {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return salt;
};

const saltToString = (salt) => {
  return Array.from(salt)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const stringToSalt = (value) => {
  return new Uint8Array(
    value.match(/.{2}/g).map((byte) => parseInt(byte, 16))
  );
};

const notifyAuthChange = () => {
  window.dispatchEvent(new Event("auth-change"));
};

export const registerUser = async ({ name, email, password }) => {
  const users = getUsers();

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === normalizedEmail
  );

  if (existingUser) {
    throw new Error("This email is already registered.");
  }

  const salt = createSalt();
  const passwordHash = await hashPassword(password, salt);

  const newUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    salt: saltToString(salt),
    passwordHash,
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return newUser;
};

export const loginUser = async ({ email, password }) => {
  const users = getUsers();

  const normalizedEmail = email.trim().toLowerCase();

  const user = users.find(
    (item) => item.email === normalizedEmail
  );

  if (!user) {
    throw new Error("Email or password is incorrect.");
  }

  const salt = stringToSalt(user.salt);
  const passwordHash = await hashPassword(password, salt);

  if (passwordHash !== user.passwordHash) {
    throw new Error("Email or password is incorrect.");
  }

  const session = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  notifyAuthChange();

  return session;
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
};

export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
};
