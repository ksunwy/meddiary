import { useState } from "react";
import Modal from "../../shared/ui/Modal";
import Input from "../../shared/ui/Input";
import { generateId } from "../../shared/utils/id";
import { useVisitStore } from "../../store/useVisitStore";

export default function AddVisitModal({
  open,
  onClose,
}: any) {
  const add = useVisitStore((s) => s.add);

  const [doctorName, setDoctorName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");

  async function submit() {
    await add({
      id: generateId(),
      doctorName,
      specialization,
      visitDate: `${visitDate}T${visitTime}`,
      diagnosis: "",
      recommendations: "",
    });

    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
    >
      <div className="space-y-4">
        <h2 className="text-xl font-bold">
          Новый визит
        </h2>

        <Input
          placeholder="Врач"
          value={doctorName}
          onChange={(e) =>
            setDoctorName(
              e.target.value
            )
          }
        />

        <Input
          placeholder="Специализация"
          value={specialization}
          onChange={(e) =>
            setSpecialization(
              e.target.value
            )
          }
        />

        <div>
          <label className="mb-1 block text-sm">
            Дата визита
          </label>

          <Input
            type="date"
            value={visitDate}
            onChange={(e) =>
              setVisitDate(
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label className="mb-1 block text-sm">
            Время
          </label>

          <Input
            type="time"
            value={visitTime}
            onChange={(e) =>
              setVisitTime(
                e.target.value
              )
            }
          />
        </div>

        <button
          onClick={submit}
          className="h-12 w-full rounded-2xl bg-pink-500 text-white"
        >
          Сохранить
        </button>
      </div>
    </Modal>
  );
}