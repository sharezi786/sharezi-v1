import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import SignupForm from "./SignupForm";
import { useAuth } from "../../AuthContext";
import { verificationService } from "../../verificationService";

export default function SignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  async function handleSignup(formData) {
    setServerError(null);
    setLoading(true);
    try {
      const data = await verificationService.signup(formData);
      login(data); // stores token + user globally
      navigate("/verify", { replace: true }); // go to verification step
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <SignupForm
        loading={loading}
        serverError={serverError}
        onSubmit={handleSignup}
      />
      <p className="link-text" style={{ marginTop: 18 }}>
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
