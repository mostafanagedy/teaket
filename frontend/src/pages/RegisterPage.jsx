import AuthLayout from '../components/AuthLayout.jsx';
import RegisterForm from '../components/RegisterForm.jsx';

export default function RegisterPage() {
  return (
    <AuthLayout title="Join the service desk." subtitle="Create a user or admin account and start managing IT support requests.">
      <RegisterForm />
    </AuthLayout>
  );
}
