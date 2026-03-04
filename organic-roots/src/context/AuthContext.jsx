import { createContext, useContext, useState, useCallback, useEffect, useMemo } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "organic_roots_auth";

// ---------------------------------------------------------------------------
// Hardcoded credential map (mock)
// ---------------------------------------------------------------------------
const MOCK_CREDENTIALS = {
  "farmer@test.com": {
    password: "password",
    role: "farmer",
    user: {
      id: "f-001",
      name: "Demo Farmer",
      email: "farmer@test.com",
    },
  },
  "admin@test.com": {
    password: "password",
    role: "admin",
    user: {
      id: "a-001",
      name: "Demo Admin",
      email: "admin@test.com",
    },
  },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function loadPersistedAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.user) return parsed;
    return null;
  } catch {
    return null;
  }
}

function persistAuth(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Silently ignore storage errors (e.g. private browsing quota)
  }
}

function clearPersistedAuth() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Silently ignore
  }
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState("consumer");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const persisted = loadPersistedAuth();
    if (persisted) {
      setUser(persisted.user);
      setUserRole(persisted.userRole);
      setIsAuthenticated(true);
    }
  }, []);

  // ------------------------------------------------------------------
  // login – resolves with the authenticated user or rejects with an error
  // ------------------------------------------------------------------
  const login = useCallback(async (email, password, role) => {
    // Simulate async network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const normalizedEmail = email.trim().toLowerCase();
    const known = MOCK_CREDENTIALS[normalizedEmail];

    let resolvedUser;
    let resolvedRole;

    if (known) {
      // Validate password for known accounts
      if (known.password !== password) {
        throw new Error("Invalid credentials");
      }
      resolvedUser = { ...known.user };
      resolvedRole = known.role;
    } else {
      // Any other valid-looking email gets the consumer role (or the
      // explicitly requested role if provided and not overridden above).
      if (!normalizedEmail || !password) {
        throw new Error("Email and password are required");
      }
      resolvedRole = role || "consumer";
      resolvedUser = {
        id: `c-${Date.now()}`,
        name: normalizedEmail.split("@")[0],
        email: normalizedEmail,
      };
    }

    const authPayload = { user: resolvedUser, userRole: resolvedRole };
    persistAuth(authPayload);

    setUser(resolvedUser);
    setUserRole(resolvedRole);
    setIsAuthenticated(true);

    return resolvedUser;
  }, []);

  // ------------------------------------------------------------------
  // logout
  // ------------------------------------------------------------------
  const logout = useCallback(() => {
    clearPersistedAuth();
    setUser(null);
    setUserRole("consumer");
    setIsAuthenticated(false);
  }, []);

  // ------------------------------------------------------------------
  // registerFarmer – creates a new farmer account (mock)
  // ------------------------------------------------------------------
  const registerFarmer = useCallback(async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const newUser = {
      id: `f-${Date.now()}`,
      name: data.name || "New Farmer",
      email: data.email,
      phone: data.phone || "",
      farmName: data.farmName || "",
      ...data,
    };

    const authPayload = { user: newUser, userRole: "farmer" };
    persistAuth(authPayload);

    setUser(newUser);
    setUserRole("farmer");
    setIsAuthenticated(true);

    return newUser;
  }, []);

  // ------------------------------------------------------------------
  // registerConsumer – creates a new consumer account (mock)
  // ------------------------------------------------------------------
  const registerConsumer = useCallback(async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const newUser = {
      id: `c-${Date.now()}`,
      name: data.name || "New Consumer",
      email: data.email,
      phone: data.phone || "",
      ...data,
    };

    const authPayload = { user: newUser, userRole: "consumer" };
    persistAuth(authPayload);

    setUser(newUser);
    setUserRole("consumer");
    setIsAuthenticated(true);

    return newUser;
  }, []);

  // ------------------------------------------------------------------
  // Memoised context value to prevent unnecessary re-renders
  // ------------------------------------------------------------------
  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      userRole,
      login,
      logout,
      registerFarmer,
      registerConsumer,
    }),
    [user, isAuthenticated, userRole, login, logout, registerFarmer, registerConsumer],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ---------------------------------------------------------------------------
// Custom hook
// ---------------------------------------------------------------------------
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return context;
}

export default AuthContext;
