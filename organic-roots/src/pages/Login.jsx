import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateEmail, validatePhone, generateOTP } from "../utils/helpers";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const TABS = [
  { id: "consumer", label: "Consumer" },
  { id: "farmer", label: "Farmer" },
  { id: "admin", label: "Admin" },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [activeTab, setActiveTab] = useState("consumer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // OTP login state
  const [otpMode, setOtpMode] = useState(false);
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  // -----------------------------------------------------------------------
  // Tab change
  // -----------------------------------------------------------------------
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setErrors({});
  };

  // -----------------------------------------------------------------------
  // Email / Password Login
  // -----------------------------------------------------------------------
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    const errs = {};

    if (!validateEmail(email)) errs.email = "Enter a valid email address";
    if (!password.trim()) errs.password = "Password is required";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await login(email, password, activeTab);

      // Redirect based on role
      if (activeTab === "admin") {
        navigate("/admin");
      } else if (activeTab === "farmer") {
        navigate("/farmer/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setErrors({ form: err.message || "Invalid credentials. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------------------------------
  // OTP Login (mock)
  // -----------------------------------------------------------------------
  const handleSendOTP = () => {
    if (!validatePhone(phone)) {
      setErrors({ phone: "Enter a valid 10-digit mobile number" });
      return;
    }
    const code = generateOTP();
    /* eslint-disable-next-line no-console */
    console.log("Mock OTP:", code);
    setOtpSent(true);
    setOtp("");
    setErrors({});
  };

  const handleVerifyAndLogin = async () => {
    if (otp.length !== 6) {
      setErrors({ otp: "Enter a valid 6-digit OTP" });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      // Mock: OTP login treats phone as identifier and generates a consumer session
      await login(`${phone}@otp.organic`, "otp-verified", activeTab);
      setOtpVerified(true);

      if (activeTab === "farmer") {
        navigate("/farmer/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setErrors({ otp: err.message || "Verification failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------------------------------------------
  // Helpers
  // -----------------------------------------------------------------------
  const inputCls = (field) =>
    `input-field ${errors[field] ? "!border-red-400 !ring-red-400/20" : ""}`;

  const errorMsg = (field) =>
    errors[field] ? (
      <p className="mt-1 text-sm text-red-500">{errors[field]}</p>
    ) : null;

  // -----------------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-earth-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* ---- Brand ---- */}
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary-700 font-display text-2xl font-bold mb-3"
          >
            <svg
              className="h-8 w-8 text-primary-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>
            OrganicRoots
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 font-display">Welcome Back</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Sign in to your account to continue
          </p>
        </div>

        {/* ---- Card ---- */}
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          {/* Tab Selector */}
          <div className="flex border-b border-gray-100">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`flex-1 py-3.5 text-sm font-semibold transition-all duration-200 relative ${
                  activeTab === tab.id
                    ? "text-primary-700 bg-primary-50/50"
                    : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {/* Demo hint */}
            <div className="mb-6 rounded-xl bg-harvest-50 border border-harvest-200 p-3.5">
              <p className="text-xs text-harvest-800 leading-relaxed">
                <span className="font-bold">Demo credentials:</span>{" "}
                Use <span className="font-mono font-semibold">farmer@test.com</span>{" "}
                / <span className="font-mono font-semibold">admin@test.com</span>{" "}
                with password{" "}
                <span className="font-mono font-semibold">&apos;password&apos;</span>
              </p>
            </div>

            {/* Form error */}
            {errors.form && (
              <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3">
                <p className="text-sm text-red-600 font-medium">{errors.form}</p>
              </div>
            )}

            {!otpMode ? (
              /* =========================================================
                 EMAIL / PASSWORD FORM
                 ========================================================= */
              <form onSubmit={handleEmailLogin} className="space-y-5">
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </span>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className={`${inputCls("email")} !pl-11`}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                    />
                  </div>
                  {errorMsg("email")}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    </span>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      className={`${inputCls("password")} !pl-11`}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }}
                    />
                  </div>
                  {errorMsg("password")}
                </div>

                {/* Login button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Signing in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>
              </form>
            ) : (
              /* =========================================================
                 OTP LOGIN
                 ========================================================= */
              <div className="space-y-5">
                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                        </svg>
                      </span>
                      <input
                        type="tel"
                        placeholder="9876543210"
                        className={`${inputCls("phone")} !pl-11`}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (otpSent) {
                            setOtpSent(false);
                            setOtpVerified(false);
                          }
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        maxLength={10}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      disabled={otpVerified}
                      className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
                        otpVerified
                          ? "bg-primary-100 text-primary-700 cursor-default"
                          : "bg-primary-600 text-white hover:bg-primary-700"
                      }`}
                    >
                      {otpVerified ? "Verified" : otpSent ? "Resend" : "Send OTP"}
                    </button>
                  </div>
                  {errorMsg("phone")}
                  {otpSent && !otpVerified && (
                    <p className="mt-1.5 text-xs text-gray-400">
                      A mock OTP has been logged in the browser console.
                    </p>
                  )}
                </div>

                {/* OTP Input */}
                {otpSent && !otpVerified && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      placeholder="6-digit OTP"
                      className={inputCls("otp")}
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                        setErrors((prev) => ({ ...prev, otp: undefined }));
                      }}
                      maxLength={6}
                    />
                    {errorMsg("otp")}
                  </div>
                )}

                {/* Verify & Login */}
                <button
                  type="button"
                  onClick={handleVerifyAndLogin}
                  disabled={loading || !otpSent}
                  className="btn-primary w-full gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Verifying...
                    </>
                  ) : (
                    "Verify & Login"
                  )}
                </button>
              </div>
            )}

            {/* ---- OR Divider ---- */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                or
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Toggle OTP / Email mode */}
            <button
              type="button"
              onClick={() => {
                setOtpMode(!otpMode);
                setErrors({});
              }}
              className="w-full py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50/30 transition-all duration-200 flex items-center justify-center gap-2"
            >
              {otpMode ? (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  Login with Email & Password
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                  </svg>
                  Login with OTP
                </>
              )}
            </button>
          </div>
        </div>

        {/* ---- Footer links ---- */}
        <div className="mt-6 space-y-3 text-center">
          <p className="text-sm text-gray-500">
            Are you a farmer?{" "}
            <Link
              to="/farmer/register"
              className="text-primary-600 font-semibold hover:text-primary-700 underline underline-offset-2"
            >
              Register as a Farmer
            </Link>
          </p>
          <p className="text-sm text-gray-500">
            New consumer?{" "}
            <Link
              to="/signup"
              className="text-primary-600 font-semibold hover:text-primary-700 underline underline-offset-2"
            >
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
