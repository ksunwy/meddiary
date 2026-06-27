import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Card from "../../shared/ui/Card";
import { useDiseaseStore } from "../../store/useDiseaseStore";
import AddDiseaseModal from "../../features/add-disease/AddDiseaseModal";

export default function DiseasesPage() {
  const { diseases, load, remove } = useDiseaseStore();

  const [open, setOpen] = useState(false);

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <div className="space-y-4 p-5">
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">
            Заболевания
          </h1>

          <button
            onClick={() =>
              setOpen(true)
            }
            className="
            flex h-11 w-11
            items-center
            justify-center
            rounded-full
            bg-pink-500
            text-white
            "
          >
            <Plus />
          </button>
        </div>

        {diseases.map(
          (disease) => (
            <Card
              key={disease.id}
            >
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold">
                    {disease.title}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-500">
                    {
                      disease.notes
                    }
                  </p>

                  <p className="text-sm text-zinc-500">
                    {disease.startDate}
                    {" — "}
                    {disease.isOngoing
                      ? "по настоящее время"
                      : disease.endDate}
                  </p>
                </div>

                <button
                  onClick={() =>
                    remove(
                      disease.id
                    )
                  }
                >
                  <Trash2
                    size={18}
                  />
                </button>
              </div>
            </Card>
          )
        )}
      </div>

      <AddDiseaseModal
        open={open}
        onClose={() =>
          setOpen(false)
        }
      />
    </>
  );
}