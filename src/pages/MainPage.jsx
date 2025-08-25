import { useTranslation } from "react-i18next";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { Layout } from "@/components/layout";
import { FileText, Award, XCircle } from "lucide-react";

export function MainPage() {
  const { t } = useTranslation();

  const certificateCards = [
    {
      titleKey: "main.totalCertificates",
      value: "25",
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      titleKey: "main.activeCertificates",
      value: "18",
      icon: Award,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      titleKey: "main.expiredCertificates",
      value: "7",
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
  ];

  const handleCardClick = (type) => {
    console.log(`${type} bosildi`);
    // Bu yerda har bir card uchun alohida funksiya yoziladi
  };


  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{t("main.systemTitle")}</h1>
        </div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificateCards.map((card, index) => (
            <Card
              key={index}
              className={`hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${card.bgColor} ${card.borderColor} border-2`}
              onClick={() => handleCardClick(card.title)}
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className={`p-4 rounded-full ${card.bgColor} ${card.borderColor} border-2`}>
                    <card.icon className={`h-8 w-8 ${card.color}`} />
                  </div>
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">{t(card.titleKey)}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className={`text-5xl font-bold mb-2 ${card.color}`}>{card.value}</div>
                <Button
                  className={`w-full mt-4 ${card.color.replace("text-", "bg-").replace("-600", "-500")} hover:${card.color
                    .replace("text-", "bg-")
                    .replace("-600", "-600")} text-white border-0`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(card.title);
                  }}
                >
                  {t("main.viewDetails")}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
