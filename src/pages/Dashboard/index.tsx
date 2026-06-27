import { useEffect } from "react";
import Card from "../../shared/ui/Card";
import { Activity, Calendar, FileText, HeartPulse,} from "lucide-react";
import { useDiseaseStore } from "../../store/useDiseaseStore";
import { useSymptomStore } from "../../store/useSymptomStore";
import { useVisitStore } from "../../store/useVisitStore";
import { useAnalysisStore } from "../../store/useAnalysisStore";

export default function DashboardPage() {
  const diseaseStore = useDiseaseStore();

  const symptomStore = useSymptomStore();

  const visitStore = useVisitStore();

  const analysisStore = useAnalysisStore();

  useEffect(() => {
    diseaseStore.load();
    symptomStore.load();
    visitStore.load();
    analysisStore.load();
  }, []);

  const nextVisit =
    [...visitStore.visits]
      .filter(
        (visit) =>
          new Date(
            visit.visitDate
          ) > new Date()
      )
      .sort(
        (a, b) =>
          new Date(
            a.visitDate
          ).getTime() -
          new Date(
            b.visitDate
          ).getTime()
      )[0];

  const latestSymptom =
    [...symptomStore.symptoms]
      .sort(
        (a, b) =>
          new Date(
            b.startDate
          ).getTime() -
          new Date(
            a.startDate
          ).getTime()
      )[0];

  return (
    <div className="space-y-5 p-5">
      <div>
        <p className="text-sm text-zinc-500">
          Добро пожаловать
        </p>

        <h1 className="text-4xl font-bold">
          MedDiary
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <HeartPulse className="mb-2 text-pink-500" />

          <h3 className="font-semibold">
            Заболевания
          </h3>

          <p className="text-2xl font-bold">
            {
              diseaseStore
                .diseases.length
            }
          </p>
        </Card>

        <Card>
          <Activity className="mb-2 text-violet-500" />

          <h3 className="font-semibold">
            Симптомы
          </h3>

          <p className="text-2xl font-bold">
            {
              symptomStore
                .symptoms.length
            }
          </p>
        </Card>

        <Card>
          <Calendar className="mb-2 text-pink-500" />

          <h3 className="font-semibold">
            Визиты
          </h3>

          <p className="text-2xl font-bold">
            {
              visitStore.visits
                .length
            }
          </p>
        </Card>

        <Card>
          <FileText className="mb-2 text-violet-500" />

          <h3 className="font-semibold">
            Анализы
          </h3>

          <p className="text-2xl font-bold">
            {
              analysisStore
                .analyses.length
            }
          </p>
        </Card>
      </div>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">
          Следующий визит
        </h2>

        {nextVisit ? (
          <>
            <p className="font-medium">
              {
                nextVisit.doctorName
              }
            </p>

            <p className="text-sm text-zinc-500">
              {
                nextVisit.specialization
              }
            </p>

            <p className="mt-2 text-sm text-pink-500">
              {new Date(
                nextVisit.visitDate
              ).toLocaleString(
                "ru-RU"
              )}
            </p>
          </>
        ) : (
          <p className="text-zinc-500">
            Нет запланированных
            визитов
          </p>
        )}
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">
          Последний симптом
        </h2>

        {latestSymptom ? (
          <>
            <p className="font-medium">
              {
                latestSymptom.title
              }
            </p>

            <p className="text-sm text-zinc-500">
              Интенсивность:
              {" "}
              {
                latestSymptom.severity
              }
              /5
            </p>

            <p className="mt-2 text-xs text-zinc-400">
              {new Date(
                latestSymptom.startDate
              ).toLocaleString(
                "ru-RU"
              )}
            </p>
          </>
        ) : (
          <p className="text-zinc-500">
            Нет записей
          </p>
        )}
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">
          Активные заболевания
        </h2>

        <div className="space-y-2">
          {diseaseStore.diseases
            .filter(
              (disease) =>
                disease.isOngoing
            )
            .slice(0, 3)
            .map((disease) => (
              <div
                key={disease.id}
                className="
                rounded-xl
                bg-pink-50
                p-3
                "
              >
                <div className="font-medium">
                  {disease.title}
                </div>

                <div className="text-xs text-zinc-500">
                  c{" "}
                  {
                    disease.startDate
                  }
                </div>
              </div>
            ))}

          {diseaseStore.diseases
            .filter(
              (disease) =>
                disease.isOngoing
            ).length === 0 && (
            <p className="text-zinc-500">
              Нет активных
              заболеваний
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}