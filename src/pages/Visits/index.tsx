import { useEffect, useState } from "react";
import { CalendarPlus, Trash2 } from "lucide-react";
import Card from "../../shared/ui/Card";
import AddVisitModal from "../../features/add-visit/AddVisitModal";
import { useVisitStore } from "../../store/useVisitStore";

export default function VisitsPage() {
  const [open, setOpen] = useState(false);

  const { visits, load, remove } = useVisitStore();

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <div className="space-y-5 p-5">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Визиты
          </h1>

          <button
            onClick={() =>
              setOpen(true)
            }
            className="
            flex h-11 w-11 items-center justify-center
            rounded-full bg-pink-500 text-white
            "
          >
            <CalendarPlus />
          </button>
        </div>

        {visits.length === 0 ? (
          <>
            <Card>
              <h3 className="font-semibold">
                Предстоящие визиты
              </h3>

              <p className="mt-2 text-zinc-500">
                Нет запланированных приемов
              </p>
            </Card>

            <Card>
              <h3 className="font-semibold">
                История посещений
              </h3>

              <p className="mt-2 text-zinc-500">
                Пока пусто
              </p>
            </Card>
          </>
        ) : (
          visits.map((visit) => (
            <Card key={visit.id}>
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold">
                    {visit.doctorName}
                  </h3>

                  <p className="text-sm text-zinc-500">
                    {
                      visit.specialization
                    }
                  </p>

                  <div className="mt-2 text-xs text-zinc-500">
                    {new Date(
                      visit.visitDate
                    ).toLocaleString("ru-RU", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </div>
                </div>

                <button
                  onClick={() =>
                    remove(
                      visit.id
                    )
                  }
                >
                  <Trash2
                    size={18}
                  />
                </button>
              </div>
            </Card>
          ))
        )}
      </div>

      <AddVisitModal
        open={open}
        onClose={() =>
          setOpen(false)
        }
      />
    </>
  );
}