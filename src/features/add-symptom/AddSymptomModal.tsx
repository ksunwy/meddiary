import { useState } from "react";
import Modal from "../../shared/ui/Modal";
import Input from "../../shared/ui/Input";
import Textarea from "../../shared/ui/Textarea";
import { generateId } from "../../shared/utils/id";
import { useSymptomStore } from "../../store/useSymptomStore";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddSymptomModal({ open, onClose, }: Props) {
  const add = useSymptomStore((s) => s.add);

  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [severity, setSeverity] = useState(3);
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [isOngoing, setIsOngoing] = useState(true);

  async function submit() {
    await add({
      id: generateId(),
      title,
      notes,
      severity:
        severity as 1 | 2 | 3 | 4 | 5,
      startDate:
        `${startDate}T${startTime}`,
      endDate: isOngoing
        ? undefined
        : `${endDate}T${endTime}`,
      isOngoing,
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
          Новый симптом
        </h2>

        <Input
          placeholder="Симптом"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <Input
          type="number"
          min={1}
          max={5}
          value={severity}
          onChange={(e) =>
            setSeverity(
              Number(
                e.target.value
              )
            )
          }
        />

        <Textarea
          placeholder="Описание"
          value={notes}
          onChange={(e) =>
            setNotes(
              e.target.value
            )
          }
        />

        <div>
          <label className="mb-1 block text-sm">
            Начало симптома
          </label>

          <div className="flex gap-5">
            <Input
              type="date"
              value={startDate}
              onChange={(e) =>
                setStartDate(e.target.value)
              }
            />

            <Input
              type="time"
              value={startTime}
              onChange={(e) =>
                setStartTime(e.target.value)
              }
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm">
            Окончание симптома
          </label>

          <div className="flex gap-5">
            <Input
              type="date"
              disabled={isOngoing}
              value={endDate}
              onChange={(e) =>
                setEndDate(e.target.value)
              }
            />
            <Input
              type="time"
              disabled={isOngoing}
              value={endTime}
              onChange={(e) =>
                setEndTime(e.target.value)
              }
            />
          </div>

        </div>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isOngoing}
            onChange={(e) =>
              setIsOngoing(
                e.target.checked
              )
            }
          />

          Симптом продолжается
        </label>

        <button
          onClick={submit}
          className="h-12 w-full rounded-2xl bg-violet-500 text-white"
        >
          Сохранить
        </button>
      </div>
    </Modal>
  );
}