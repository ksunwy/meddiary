import { useState } from "react";

import Modal from "../../shared/ui/Modal";

import Input from "../../shared/ui/Input";

import Textarea from "../../shared/ui/Textarea";

import { useDiseaseStore } from "../../store/useDiseaseStore";

import { generateId } from "../../shared/utils/id";

interface Props {
    open: boolean;
    onClose: () => void;
}

export default function AddDiseaseModal({ open, onClose }: Props) {
    const add = useDiseaseStore((s) => s.add);

    const [title, setTitle] = useState("");

    const [notes, setNotes] = useState("");
    const [startDate, setStartDate] = useState("");

    const [endDate, setEndDate] = useState("");

    const [isOngoing, setIsOngoing] = useState(true);

    async function submit() {
        await add({
            id: generateId(),
            title,
            notes,
            status: "active",
            startDate,
            endDate: isOngoing
                ? undefined
                : endDate,
            isOngoing,
            createdAt: new Date().toISOString(),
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
                    Новое заболевание
                </h2>

                <Input
                    placeholder="Название"
                    value={title}
                    onChange={(e) =>
                        setTitle(
                            e.target.value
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
                        Начало заболевания
                    </label>

                    <Input
                        type="date"
                        value={startDate}
                        onChange={(e) =>
                            setStartDate(
                                e.target.value
                            )
                        }
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm">
                        Окончание
                    </label>

                    <Input
                        type="date"
                        disabled={isOngoing}
                        value={endDate}
                        onChange={(e) =>
                            setEndDate(
                                e.target.value
                            )
                        }
                    />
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

                    По настоящее время
                </label>

                <button
                    onClick={submit}
                    className="
          h-12
          w-full
          rounded-2xl
          bg-pink-500
          text-white
          "
                >
                    Сохранить
                </button>
            </div>
        </Modal>
    );
}