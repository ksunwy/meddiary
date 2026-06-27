import Card from "../../shared/ui/Card";
import {
  Bell,
  Download,
  Moon,
  Shield,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-5 p-5">
      <h1 className="text-3xl font-bold">
        Настройки
      </h1>

      <Card>
        <div className="flex items-center gap-3">
          <Bell size={18} />

          <span>Уведомления</span>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3">
          <Moon size={18} />

          <span>Темная тема</span>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3">
          <Download size={18} />

          <span>Экспорт данных</span>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3">
          <Shield size={18} />

          <span>Конфиденциальность</span>
        </div>
      </Card>
    </div>
  );
}