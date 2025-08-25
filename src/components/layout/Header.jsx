import { useTranslation } from "react-i18next";
import { User, LogOut, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui";
import { useAuth } from "@/contexts/AuthContext";
import { APP_NAME, ROUTES } from "@/constants";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Header() {
  const { t } = useTranslation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  const handleAddNew = () => {
    navigate(ROUTES.STAFF_SEARCH);
  };

  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <img 
              src="/icon/icon.png" 
              alt="Logo" 
              className="h-20 w-20 rounded-lg object-cover cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate(ROUTES.MAIN)}
            />
          </div>

          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Button 
              onClick={handleAddNew}
              className="bg-primary-600 hover:bg-primary-700 text-white"
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              {t("main.addNew")}
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4 mr-2" />
              {t("navigation.admin")}
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="border-red-500 text-red-600 hover:bg-red-50 hover:border-red-600"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {t("navigation.logout")}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
