import { useState } from "react";
import Modal from "../../shared/ui/Modal";
import Input from "../../shared/ui/Input";
import { useAnalysisStore } from "../../store/useAnalysisStore";
import { generateId } from "../../shared/utils/id";
import { saveFile } from "../../shared/db/files";

export default function AddAnalysisModal({ open, onClose }: any) {
  const add = useAnalysisStore((s) => s.add);

  const [title, setTitle] = useState("");

  const [file, setFile] = useState<File | null>(null);

  async function submit() {
    const analysisId = generateId();

    await add({
      id: analysisId,
      title,
      date: new Date().toISOString(),
      fileIds: [],
    });

    if (file) {
      await saveFile(
        analysisId,
        file
      );
    }

    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
    >
      <div className="space-y-4">
        <h2 className="text-xl font-bold">
          Новый анализ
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

        <input
          type="file"
          accept="
          image/*
          ,.pdf
          "
          onChange={(e) =>
            setFile(
              e.target
                .files?.[0] ||
                null
            )
          }
        />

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