import { useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateEmail, validatePhone, generateOTP } from "../utils/helpers";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------
const STEPS = [
  { id: 1, label: "Personal Info" },
  { id: 2, label: "Farm Details" },
  { id: 3, label: "Certification & Crops" },
  { id: 4, label: "Review & Submit" },
];

const DISTRICTS_BY_STATE = {
  Telangana: ["Rangareddy", "Medak", "Warangal"],
  Karnataka: ["Mysuru", "Mandya", "Kolar"],
  Kerala: ["Ernakulam", "Idukki"],
  "Tamil Nadu": ["Coimbatore"],
};

const STATES = Object.keys(DISTRICTS_BY_STATE);

const CERTIFICATION_TYPES = [
  "NPOP",
  "PGS India",
  "FSSAI Organic",
  "Other",
];

const CROP_TYPES = [
  "Vegetables",
  "Fruits",
  "Grains",
  "Dairy",
  "Spices",
  "Honey",
  "Pulses",
];

const CURRENT_YEAR = new Date().getFullYear();

// ---------------------------------------------------------------------------
// Helper – initial form state
// ---------------------------------------------------------------------------
function initialFormState() {
  return {
    // Step 1 – Personal
    fullName: "",
    mobile: "",
    otpSent: false,
    otp: "",
    otpVerified: false,
    email: "",
    // Step 2 – Farm
    farmName: "",
    farmAddress: "",
    state: "",
    district: "",
    farmSize: "",
    establishedYear: "",
    // Step 3 – Certification & Crops
    certType: "",
    certNumber: "",
    certFile: null,
    certFileName: "",
    crops: [],
    farmingMethod: "",
    // Step 4 – Agreements
    termsAccepted: false,
    organicDisclaimer: false,
  };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function FarmerRegister() {
  const navigate = useNavigate();
  const { registerFarmer } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // -----------------------------------------------------------------------
  // Generic field updater
  // -----------------------------------------------------------------------
  const update = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  // -----------------------------------------------------------------------
  // OTP mock flow
  // -----------------------------------------------------------------------
  const handleSendOTP = () => {
    if (!validatePhone(form.mobile)) {
      setErrors((prev) => ({ ...prev, mobile: "Enter a valid 10-digit mobile number" }));
      return;
    }
    const code = generateOTP();
    /* eslint-disable-next-line no-console */
    console.log("Mock OTP:", code);
    update("otpSent", true);
    update("otp", "");
    update("otpVerified", false);
  };

  const handleVerifyOTP = () => {
    if (form.otp.length !== 6) {
      setErrors((prev) => ({ ...prev, otp: "Enter a valid 6-digit OTP" }));
      return;
    }
    // Mock – accept any 6-digit code
    update("otpVerified", true);
  };

  // -----------------------------------------------------------------------
  // Crop toggle
  // -----------------------------------------------------------------------
  const toggleCrop = (crop) => {
    setForm((prev) => {
      const exists = prev.crops.includes(crop);
      return {
        ...prev,
        crops: exists ? prev.crops.filter((c) => c !== crop) : [...prev.crops, crop],
      };
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next.crops;
      return next;
    });
  };

  // -----------------------------------------------------------------------
  // File handler
  // -----------------------------------------------------------------------
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      update("certFile", file);
      update("certFileName", file.name);
    }
  };

  // -----------------------------------------------------------------------
  // Validation per step
  // -----------------------------------------------------------------------
  const validateStep = (step) => {
    const errs = {};

    if (step === 1) {
      if (!form.fullName.trim()) errs.fullName = "Full name is required";
      if (!validatePhone(form.mobile)) errs.mobile = "Valid mobile number is required";
      if (!form.otpVerified) errs.otp = "Please verify your mobile number with OTP";
      if (!validateEmail(form.email)) errs.email = "Valid email address is required";
    }

    if (step === 2) {
      if (!form.farmName.trim()) errs.farmName = "Farm name is required";
      if (!form.farmAddress.trim()) errs.farmAddress = "Farm address is required";
      if (!form.state) errs.state = "Select a state";
      if (!form.district) errs.district = "Select a district";
      if (!form.farmSize || Number(form.farmSize) <= 0) errs.farmSize = "Enter a valid farm size";
      if (
        !form.establishedYear ||
        Number(form.establishedYear) < 1900 ||
        Number(form.establishedYear) > CURRENT_YEAR
      ) {
        errs.establishedYear = `Enter a year between 1900 and ${CURRENT_YEAR}`;
      }
    }

    if (step === 3) {
      if (!form.certType) errs.certType = "Select a certification type";
      if (!form.certNumber.trim()) errs.certNumber = "Certificate number is required";
      if (form.crops.length === 0) errs.crops = "Select at least one crop type";
    }

    if (step === 4) {
      if (!form.termsAccepted) errs.termsAccepted = "You must accept the Terms & Conditions";
      if (!form.organicDisclaimer) errs.organicDisclaimer = "You must accept the organic disclaimer";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // -----------------------------------------------------------------------
  // Step navigation
  // -----------------------------------------------------------------------
  const goNext = () => {
    if (!validateStep(currentStep)) return;
    setCurrentStep((s) => Math.min(s + 1, 4));
  };

  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  // -----------------------------------------------------------------------
  // Submit
  // -----------------------------------------------------------------------
  const handleSubmit = async () => {
    if (!validateStep(4)) return;
    setSubmitting(true);
    try {
      await registerFarmer({
        name: form.fullName,
        phone: form.mobile,
        email: form.email,
        farmName: form.farmName,
        farmAddress: form.farmAddress,
        state: form.state,
        district: form.district,
        farmSize: form.farmSize,
        establishedYear: form.establishedYear,
        certType: form.certType,
        certNumber: form.certNumber,
        crops: form.crops,
        farmingMethod: form.farmingMethod,
      });
      setSubmitted(true);
    } catch {
      setErrors({ submit: "Registration failed. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  // -----------------------------------------------------------------------
  // Success screen
  // -----------------------------------------------------------------------
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-earth-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in-up">
          {/* Checkmark icon */}
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100">
            <svg className="h-10 w-10 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-primary-800 mb-3 font-display">
            Registration Submitted!
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our team will verify your certification and activate your account within 48 hours.
            You will receive a confirmation on your registered email and mobile number.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="btn-primary w-full"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // -----------------------------------------------------------------------
  // Render helpers
  // -----------------------------------------------------------------------
  const inputCls = (field) =>
    `input-field ${errors[field] ? "!border-red-400 !ring-red-400/20" : ""}`;

  const errorMsg = (field) =>
    errors[field] ? (
      <p className="mt-1 text-sm text-red-500">{errors[field]}</p>
    ) : null;

  // -----------------------------------------------------------------------
  // Step 1
  // -----------------------------------------------------------------------
  const renderStep1 = () => (
    <div className="space-y-5">
      {/* Full Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter your full name"
          className={inputCls("fullName")}
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
        />
        {errorMsg("fullName")}
      </div>

      {/* Mobile Number + OTP */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Mobile Number <span className="text-red-400">*</span>
        </label>
        <div className="flex gap-3">
          <input
            type="tel"
            placeholder="9876543210"
            className={`${inputCls("mobile")} flex-1`}
            value={form.mobile}
            onChange={(e) => {
              update("mobile", e.target.value);
              if (form.otpSent) {
                update("otpSent", false);
                update("otpVerified", false);
              }
            }}
            maxLength={10}
          />
          <button
            type="button"
            onClick={handleSendOTP}
            disabled={form.otpVerified}
            className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 whitespace-nowrap ${
              form.otpVerified
                ? "bg-primary-100 text-primary-700 cursor-default"
                : "bg-primary-600 text-white hover:bg-primary-700"
            }`}
          >
            {form.otpVerified ? "Verified" : form.otpSent ? "Resend OTP" : "Send OTP"}
          </button>
        </div>
        {errorMsg("mobile")}

        {form.otpSent && !form.otpVerified && (
          <div className="mt-3 flex gap-3 items-start">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              className={`${inputCls("otp")} flex-1`}
              value={form.otp}
              onChange={(e) => update("otp", e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
            />
            <button
              type="button"
              onClick={handleVerifyOTP}
              className="px-5 py-3 rounded-xl font-semibold text-sm bg-harvest-500 text-white hover:bg-harvest-600 transition-all duration-200 whitespace-nowrap"
            >
              Verify OTP
            </button>
          </div>
        )}
        {form.otpSent && !form.otpVerified && (
          <p className="mt-1.5 text-xs text-gray-400">
            A mock OTP has been logged in the browser console.
          </p>
        )}
        {errorMsg("otp")}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Email Address <span className="text-red-400">*</span>
        </label>
        <input
          type="email"
          placeholder="you@example.com"
          className={inputCls("email")}
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
        {errorMsg("email")}
      </div>
    </div>
  );

  // -----------------------------------------------------------------------
  // Step 2
  // -----------------------------------------------------------------------
  const renderStep2 = () => (
    <div className="space-y-5">
      {/* Farm Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Farm Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Green Valley Organics"
          className={inputCls("farmName")}
          value={form.farmName}
          onChange={(e) => update("farmName", e.target.value)}
        />
        {errorMsg("farmName")}
      </div>

      {/* Farm Address */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Farm Address <span className="text-red-400">*</span>
        </label>
        <textarea
          rows={3}
          placeholder="Full farm address including village / mandal"
          className={inputCls("farmAddress")}
          value={form.farmAddress}
          onChange={(e) => update("farmAddress", e.target.value)}
        />
        {errorMsg("farmAddress")}
      </div>

      {/* State & District */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            State <span className="text-red-400">*</span>
          </label>
          <select
            className={inputCls("state")}
            value={form.state}
            onChange={(e) => {
              update("state", e.target.value);
              update("district", "");
            }}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errorMsg("state")}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            District <span className="text-red-400">*</span>
          </label>
          <select
            className={inputCls("district")}
            value={form.district}
            onChange={(e) => update("district", e.target.value)}
            disabled={!form.state}
          >
            <option value="">Select District</option>
            {(DISTRICTS_BY_STATE[form.state] || []).map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errorMsg("district")}
        </div>
      </div>

      {/* Pin on map note */}
      <div className="rounded-xl border-2 border-dashed border-primary-200 bg-primary-50/50 p-4 flex items-start gap-3">
        <svg className="h-5 w-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-primary-700">Pin your farm location on the map</p>
          <p className="text-xs text-primary-600/70 mt-0.5">
            Map integration will be available after registration. Our team may contact you for location verification.
          </p>
        </div>
      </div>

      {/* Farm Size & Established Year */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Farm Size (acres) <span className="text-red-400">*</span>
          </label>
          <input
            type="number"
            placeholder="e.g. 5"
            min="0.1"
            step="0.1"
            className={inputCls("farmSize")}
            value={form.farmSize}
            onChange={(e) => update("farmSize", e.target.value)}
          />
          {errorMsg("farmSize")}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Established Year <span className="text-red-400">*</span>
          </label>
          <input
            type="number"
            placeholder={`e.g. ${CURRENT_YEAR - 5}`}
            min="1900"
            max={CURRENT_YEAR}
            className={inputCls("establishedYear")}
            value={form.establishedYear}
            onChange={(e) => update("establishedYear", e.target.value)}
          />
          {errorMsg("establishedYear")}
        </div>
      </div>
    </div>
  );

  // -----------------------------------------------------------------------
  // Step 3
  // -----------------------------------------------------------------------
  const renderStep3 = () => (
    <div className="space-y-5">
      {/* Certification Type */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Certification Type <span className="text-red-400">*</span>
        </label>
        <select
          className={inputCls("certType")}
          value={form.certType}
          onChange={(e) => update("certType", e.target.value)}
        >
          <option value="">Select Certification</option>
          {CERTIFICATION_TYPES.map((ct) => (
            <option key={ct} value={ct}>{ct}</option>
          ))}
        </select>
        {errorMsg("certType")}
      </div>

      {/* Certificate Number */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Certificate Number <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. ORG-2024-XXXXX"
          className={inputCls("certNumber")}
          value={form.certNumber}
          onChange={(e) => update("certNumber", e.target.value)}
        />
        {errorMsg("certNumber")}
      </div>

      {/* Certificate Upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Upload Certificate (PDF / Image)
        </label>
        <label
          className={`flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 ${
            form.certFileName
              ? "border-primary-400 bg-primary-50"
              : "border-gray-300 bg-gray-50/50 hover:border-primary-300 hover:bg-primary-50/30"
          }`}
        >
          {form.certFileName ? (
            <div className="flex items-center gap-2 text-primary-700">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="font-medium text-sm">{form.certFileName}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 text-gray-400">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="text-sm font-medium">Click to upload certificate</span>
              <span className="text-xs">PDF, PNG, JPG up to 10MB</span>
            </div>
          )}
          <input
            type="file"
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {/* Crop Types */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Crop Types <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {CROP_TYPES.map((crop) => {
            const checked = form.crops.includes(crop);
            return (
              <label
                key={crop}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all duration-200 text-sm font-medium ${
                  checked
                    ? "border-primary-500 bg-primary-50 text-primary-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-primary-200 hover:bg-primary-50/30"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => toggleCrop(crop)}
                />
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-all ${
                    checked
                      ? "bg-primary-600 border-primary-600"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {checked && (
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                {crop}
              </label>
            );
          })}
        </div>
        {errorMsg("crops")}
      </div>

      {/* Farming Method */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Farming Method Description
        </label>
        <textarea
          rows={3}
          placeholder="Describe your organic farming practices, soil management, pest control methods, etc."
          className={inputCls("farmingMethod")}
          value={form.farmingMethod}
          onChange={(e) => update("farmingMethod", e.target.value)}
        />
      </div>
    </div>
  );

  // -----------------------------------------------------------------------
  // Step 4 – Review
  // -----------------------------------------------------------------------
  const SummaryRow = ({ label, value }) => (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-2.5 border-b border-gray-100 last:border-0">
      <span className="text-sm font-semibold text-gray-500 sm:w-44 flex-shrink-0">{label}</span>
      <span className="text-sm text-gray-800">{value || <span className="text-gray-300 italic">Not provided</span>}</span>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      {/* Summary card */}
      <div className="rounded-xl border border-gray-200 bg-gray-50/40 p-5 space-y-0">
        <h3 className="text-sm font-bold uppercase tracking-wider text-primary-700 mb-3">
          Personal Information
        </h3>
        <SummaryRow label="Full Name" value={form.fullName} />
        <SummaryRow label="Mobile" value={form.mobile} />
        <SummaryRow label="Email" value={form.email} />

        <h3 className="text-sm font-bold uppercase tracking-wider text-primary-700 mb-3 mt-5">
          Farm Details
        </h3>
        <SummaryRow label="Farm Name" value={form.farmName} />
        <SummaryRow label="Farm Address" value={form.farmAddress} />
        <SummaryRow label="State / District" value={form.state && form.district ? `${form.district}, ${form.state}` : ""} />
        <SummaryRow label="Farm Size" value={form.farmSize ? `${form.farmSize} acres` : ""} />
        <SummaryRow label="Established Year" value={form.establishedYear} />

        <h3 className="text-sm font-bold uppercase tracking-wider text-primary-700 mb-3 mt-5">
          Certification & Crops
        </h3>
        <SummaryRow label="Certification" value={form.certType} />
        <SummaryRow label="Certificate No." value={form.certNumber} />
        <SummaryRow label="Certificate File" value={form.certFileName} />
        <SummaryRow label="Crop Types" value={form.crops.join(", ")} />
        <SummaryRow label="Farming Method" value={form.farmingMethod} />
      </div>

      {/* Agreements */}
      <div className="space-y-4">
        {/* Terms */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 accent-primary-600"
            checked={form.termsAccepted}
            onChange={(e) => update("termsAccepted", e.target.checked)}
          />
          <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
            I agree to the{" "}
            <span className="text-primary-600 font-semibold underline underline-offset-2">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="text-primary-600 font-semibold underline underline-offset-2">
              Privacy Policy
            </span>{" "}
            of OrganicRoots.
          </span>
        </label>
        {errorMsg("termsAccepted")}

        {/* Organic Disclaimer */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 accent-primary-600"
            checked={form.organicDisclaimer}
            onChange={(e) => update("organicDisclaimer", e.target.checked)}
          />
          <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
            I declare all my produce is 100% organic and chemical-free. I understand
            that any false declaration may result in account termination and legal
            action.
          </span>
        </label>
        {errorMsg("organicDisclaimer")}
      </div>

      {/* Submit error */}
      {errors.submit && (
        <p className="text-sm text-red-500 text-center">{errors.submit}</p>
      )}
    </div>
  );

  // -----------------------------------------------------------------------
  // Main render
  // -----------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-earth-50">
      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        {/* ---- Header ---- */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-700 font-display text-2xl font-bold mb-2">
            <svg className="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
            OrganicRoots
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 font-display mb-2">
            Farmer Registration
          </h1>
          <p className="text-gray-500">
            Join our community of trusted organic farmers
          </p>
        </div>

        {/* ---- Progress Stepper ---- */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            {STEPS.map((step, idx) => (
              <div key={step.id} className="flex items-center flex-1 last:flex-none">
                {/* Circle */}
                <button
                  type="button"
                  onClick={() => {
                    // Allow going back to completed steps only
                    if (step.id < currentStep) setCurrentStep(step.id);
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 flex-shrink-0 ${
                    step.id < currentStep
                      ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25 cursor-pointer"
                      : step.id === currentStep
                      ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25 ring-4 ring-primary-100"
                      : "bg-gray-200 text-gray-500 cursor-default"
                  }`}
                >
                  {step.id < currentStep ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </button>

                {/* Connector line */}
                {idx < STEPS.length - 1 && (
                  <div className="flex-1 mx-2 h-1 rounded-full overflow-hidden bg-gray-200">
                    <div
                      className="h-full bg-primary-500 transition-all duration-500 rounded-full"
                      style={{ width: step.id < currentStep ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Step labels */}
          <div className="flex items-center justify-between">
            {STEPS.map((step) => (
              <span
                key={step.id}
                className={`text-xs font-medium text-center transition-colors ${
                  step.id <= currentStep ? "text-primary-700" : "text-gray-400"
                }`}
                style={{ width: step.id === STEPS.length ? "auto" : undefined, flex: step.id === STEPS.length ? "none" : 1 }}
              >
                {step.label}
              </span>
            ))}
          </div>
        </div>

        {/* ---- Form Card ---- */}
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-6 sm:p-8">
          {/* Step title */}
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            {STEPS[currentStep - 1].label}
          </h2>
          <p className="text-sm text-gray-400 mb-6">
            Step {currentStep} of {STEPS.length}
          </p>

          {/* Step content */}
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}

          {/* ---- Navigation ---- */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="btn-secondary gap-2"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < 4 ? (
              <button type="button" onClick={goNext} className="btn-primary gap-2">
                Next
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-primary gap-2"
              >
                {submitting ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Registration
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Already have an account */}
        <p className="text-center mt-6 text-sm text-gray-500">
          Already registered?{" "}
          <Link to="/login" className="text-primary-600 font-semibold hover:text-primary-700 underline underline-offset-2">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
