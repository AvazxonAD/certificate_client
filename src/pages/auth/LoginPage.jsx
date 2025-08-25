import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button, Input, Card, CardContent, CardDescription, CardHeader, CardTitle, PasswordInput } from "@/components/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useAlert } from "@/contexts/AlertContext";
import { ROUTES } from "@/constants";
import { LogIn } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showSuccess, showError } = useAlert();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await login(formData.username, formData.password);
      console.log(result);
      if (result.success) {
        showSuccess(t("auth.loginSuccess"));
        setTimeout(() => {
          navigate(ROUTES.MAIN);
        }, 1000); // Alert ko'rsatilgandan keyin navigate qilish
      } else {
        showError(result.message || t("auth.loginError"));
      }
    } catch (error) {
      showError(t("auth.systemError"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-end mb-4">
            <LanguageSwitcher />
          </div>
          <LogIn className="mx-auto h-12 w-12 text-primary-600" />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">{t("auth.login")}</h2>
          <p className="mt-2 text-sm text-gray-600">{t("auth.systemTitle")}</p>
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-xl">{t("auth.loginInfo")}</CardTitle>
            <CardDescription>{t("auth.loginDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label={t("auth.username")} name="username" value={formData.username} onChange={handleChange} placeholder="username" required />

              <PasswordInput label={t("auth.password")} name="password" value={formData.password} onChange={handleChange} placeholder="password" required />

              <Button type="submit" className="w-full" isLoading={isLoading}>
                <LogIn className="w-4 h-4 mr-2" />
                {t("auth.loginButton")}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
