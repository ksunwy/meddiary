import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Card from "../../shared/ui/Card";
import { useSymptomStore } from "../../store/useSymptomStore";
import AddSymptomModal from "../../features/add-symptom/AddSymptomModal";

export default function SymptomsPage() {
  const { symptoms, load, remove } = useSymptomStore();

  const [open, setOpen] = useState(false);

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <div className="space-y-4 p-5">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">
            Симптомы
          </h1>

          <button
            onClick={() =>
              setOpen(true)
            }
            className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-500 text-white"
          >
            <Plus />
          </button>
        </div>

        {symptoms.map(
          (symptom) => (
            <Card
              key={symptom.id}
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold">
                    {symptom.title}
                  </h3>

                  <p>
                    Сила:
                    {
                      symptom.severity
                    }
                    /5
                  </p>

                  <p className="text-sm text-zinc-500">
                    {
                      symptom.notes
                    }
                  </p>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Начало:
                  {" "}
                  {new Date(
                    symptom.startDate
                  ).toLocaleString("ru-RU")}
                </p>
                {!symptom.isOngoing &&
                  symptom.endDate && (
                    <p className="text-xs text-zinc-500">
                      Конец:
                      {" "}
                      {new Date(
                        symptom.endDate
                      ).toLocaleString("ru-RU")}
                    </p>
                  )}
                {symptom.isOngoing && (
                  <span
                    className="
                  mt-2 inline-flex
                  rounded-full
                  bg-green-100
                  px-2 py-1
                  text-xs
                  text-green-700
                  "
                  >
                    Активный симптом
                  </span>
                )}

                <button
                  onClick={() =>
                    remove(
                      symptom.id
                    )
                  }
                >
                  <Trash2 />
                </button>
              </div>
            </Card>
          )
        )}
      </div>

      <AddSymptomModal
        open={open}
        onClose={() =>
          setOpen(false)
        }
      />
    </>
  );
}