import { Upload } from "lucide-react";
import Card from "../../shared/ui/Card";

export default function AnalysesPage() {
  return (
    <div className="space-y-5 p-5">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Анализы
        </h1>

        <button
          className="
          flex h-11 w-11 items-center justify-center
          rounded-full bg-violet-500 text-white
          "
        >
          <Upload />
        </button>
      </div>

      <Card>
        <h3 className="font-semibold">
          Последние документы
        </h3>

        <p className="mt-2 text-zinc-500">
          Нет загруженных анализов
        </p>
      </Card>

      <Card>
        <h3 className="font-semibold">
          PDF / Фото
        </h3>

        <p className="mt-2 text-zinc-500">
          Поддерживаются PDF, JPG, PNG
        </p>
      </Card>
    </div>
  );
}