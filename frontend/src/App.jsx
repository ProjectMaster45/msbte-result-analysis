import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-blue-700">
            MSBTE Result Analysis
          </h1>

          <nav className="flex gap-4">
            <Link
              to="/login/student"
              className="rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              Student Login
            </Link>

            <Link
              to="/login/admin"
              className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600"
            >
              Admin Login
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex min-h-[80vh] max-w-7xl items-center px-6">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Smart Academic Analytics
          </p>

          <h2 className="max-w-3xl text-5xl font-bold leading-tight text-slate-900">
            Analyze MSBTE results with clarity and accuracy
          </h2>

          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            Upload result data, view subject-wise performance, identify
            backlogs, compare semesters, and generate useful academic reports.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow"
            >
              Create Student Account
            </Link>

            <Link
              to="/login/student"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700"
            >
              Student Login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function StudentLoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    enrollmentNumber: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.enrollmentNumber || !formData.password) {
      alert("Please enter enrollment number and password.");
      return;
    }

    localStorage.setItem(
      "resultAnalysisUser",
      JSON.stringify({
        role: "student",
        enrollmentNumber: formData.enrollmentNumber,
      }),
    );

    navigate("/student/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-slate-900">
          Student Login
        </h2>

        <p className="mt-2 text-slate-500">
          Login to access your result analysis dashboard.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Enrollment Number
            </label>

            <input
              type="text"
              name="enrollmentNumber"
              value={formData.enrollmentNumber}
              onChange={handleChange}
              placeholder="Enter enrollment number"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <div className="mt-5 flex justify-between text-sm">
          <Link to="/forgot-password" className="text-blue-600">
            Forgot password?
          </Link>

          <Link to="/register" className="text-blue-600">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
function AdminLoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter admin email and password.");
      return;
    }

    localStorage.setItem(
      "resultAnalysisUser",
      JSON.stringify({
        role: "admin",
        email: formData.email,
      }),
    );

    navigate("/admin/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-slate-900">
          Admin Login
        </h2>

        <p className="mt-2 text-slate-500">
          Login as HOD or system administrator.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Admin email"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 py-3 font-semibold text-white hover:bg-slate-800"
          >
            Admin Login
          </button>
        </form>

        <Link
          to="/"
          className="mt-5 block text-center text-sm text-blue-600"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    enrollmentNumber: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.fullName ||
      !formData.enrollmentNumber ||
      !formData.email ||
      !formData.mobileNumber ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Password and confirm password do not match.");
      return;
    }

    localStorage.setItem(
      "registeredStudent",
      JSON.stringify({
        fullName: formData.fullName,
        enrollmentNumber: formData.enrollmentNumber,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
      }),
    );

    alert("Registration successful.");

    navigate("/login/student");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-slate-900">
          Student Registration
        </h2>

        <p className="mt-2 text-slate-500">
          Create your account to access result analysis.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 md:grid-cols-2"
        >
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full name"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="text"
            name="enrollmentNumber"
            value={formData.enrollmentNumber}
            onChange={handleChange}
            placeholder="Enrollment number"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="Mobile number"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
            className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 md:col-span-2"
          >
            Create Account
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already registered?{" "}
          <Link
            to="/login/student"
            className="font-medium text-blue-600"
          >
            Student Login
          </Link>
        </p>
      </div>
    </div>
  );
}

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      alert("Please enter your registered email address.");
      return;
    }

    alert(`Password reset link sent to ${email}`);
    navigate("/login/student");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-slate-900">
          Forgot Password
        </h2>

        <p className="mt-2 text-slate-500">
          Enter your registered email address to receive a password reset link.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Registered Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter registered email"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Send Reset Link
          </button>
        </form>

        <Link
          to="/login/student"
          className="mt-5 block text-center text-sm font-medium text-blue-600"
        >
          Back to Student Login
        </Link>
      </div>
    </div>
  );
}

function StudentDashboardPage() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("resultAnalysisUser");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("resultAnalysisUser");
    navigate("/login/student");
  };

  if (!user || user.role !== "student") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Unauthorized Access
        </h1>

        <p className="mt-3 text-slate-600">
          Please login as a student to continue.
        </p>

        <Link
          to="/login/student"
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Student Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-blue-700">
              Student Dashboard
            </h1>

            <p className="text-sm text-slate-500">
              Enrollment: {user.enrollmentNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-3xl font-bold text-slate-900">
          Welcome to Result Analysis
        </h2>

        <p className="mt-2 text-slate-600">
          Your detailed dashboard will be developed in the next module.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Overall Percentage
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              78.45%
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Subjects Passed
            </p>

            <p className="mt-2 text-3xl font-bold text-green-600">
              6
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Backlogs
            </p>

            <p className="mt-2 text-3xl font-bold text-red-600">
              1
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Semester
            </p>

            <p className="mt-2 text-3xl font-bold text-purple-600">
              4
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function AdminDashboardPage() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("resultAnalysisUser");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("resultAnalysisUser");
    navigate("/login/admin");
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Unauthorized Access
        </h1>

        <p className="mt-3 text-slate-600">
          Please login as an administrator to continue.
        </p>

        <Link
          to="/login/admin"
          className="mt-6 rounded-lg bg-slate-900 px-5 py-3 text-white"
        >
          Admin Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Admin Dashboard
            </h1>

            <p className="text-sm text-slate-500">
              Logged in as: {user.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-3xl font-bold text-slate-900">
          MSBTE Result Administration
        </h2>

        <p className="mt-2 text-slate-600">
          Manage students, results, analytics, reports and PDF processing.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Students</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">425</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Results Processed</p>
            <p className="mt-2 text-3xl font-bold text-green-600">398</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending PDFs</p>
            <p className="mt-2 text-3xl font-bold text-orange-600">12</p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">At-Risk Students</p>
            <p className="mt-2 text-3xl font-bold text-red-600">31</p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              Upload Result PDF
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Upload MSBTE result PDFs for extraction and processing.
            </p>

            <button
              type="button"
              className="mt-5 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
            >
              Upload PDF
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              Student Management
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Search, review and manage registered student records.
            </p>

            <button
              type="button"
              className="mt-5 rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-800"
            >
              View Students
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              Analytics Reports
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              View department, semester and subject performance reports.
            </p>

            <button
              type="button"
              className="mt-5 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-700"
            >
              Open Analytics
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 text-center">
      <div className="w-full max-w-lg rounded-2xl bg-white p-10 shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
          Access Denied
        </p>

        <h1 className="mt-3 text-4xl font-bold text-slate-900">
          Unauthorized Access
        </h1>

        <p className="mt-4 text-slate-600">
          You do not have permission to access this page. Please login with the
          correct account.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/login/student"
            className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
          >
            Student Login
          </Link>

          <Link
            to="/login/admin"
            className="rounded-lg bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800"
          >
            Admin Login
          </Link>

          <Link
            to="/"
            className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 hover:bg-slate-50"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 text-center">
      <h1 className="text-7xl font-bold text-blue-600">404</h1>
      <p className="mt-4 text-xl text-slate-700">Page not found</p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-white"
      >
        Go Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />
      <Route path="/login/student" element={<StudentLoginPage />} />
      <Route path="/login/admin" element={<AdminLoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        path="/student/dashboard"
        element={<StudentDashboardPage />}
      />
      <Route
        path="/admin/dashboard"
        element={<AdminDashboardPage />}
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;