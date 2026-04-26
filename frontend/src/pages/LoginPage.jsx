import AuthLayout from '../components/AuthLayout.jsx';
import LoginForm from '../components/LoginForm.jsx';

export default function LoginPage() {
  return (
    <AuthLayout title="Support work, organized." subtitle="Sign in to track requests, review ticket status, and keep incidents moving.">
      <LoginForm />
    </AuthLayout>
  );
}
