import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { stepsConfig } from "./steps/stepsConfig";
import type { FormDataKeys } from "./steps/stepsConfig";
import StepRenderer from "./steps/stepRenderer";
import Step5Result from "./steps/stepResult";

const MedColabSystem: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormDataKeys>({
    ageGroup: "",
    urgencyLevel: "",
    problemType: "",
    preExistingConditions: [],
  });

  const handleNext = () => {
    if (currentStep < stepsConfig.length) setCurrentStep(currentStep + 1);
    else setCurrentStep(stepsConfig.length + 1); // Resultado
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSelection = (field: keyof FormDataKeys, value: string, isMulti: boolean) => {
    setFormData((prev) => {
      if (isMulti) {
        const current = prev[field] as string[];
        return {
          ...prev,
          [field]: current.includes(value)
            ? current.filter((v) => v !== value)
            : [...current, value],
        };
      } else {
        return { ...prev, [field]: value };
      }
    });
  };

  const isDisabled = () => {
    const step = stepsConfig[currentStep - 1];
    if (!step) return false;
    const value = formData[step.field];
    return step.type === "multi"
      ? (value as string[]).length === 0
      : value === "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="text-center p-6 bg-gradient-to-r from-blue-500 to-green-500 rounded-t-2xl">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="bg-white rounded-full p-2">
              <Heart className="text-blue-500" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-white">Med Colab</h1>
          </div>
          <p className="text-white/90 text-sm">Sistema Inteligente de Pré-Atendimento</p>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-lg p-6 mb-6">
            {currentStep <= stepsConfig.length ? (
              <StepRenderer
                step={stepsConfig[currentStep - 1]}
                selected={formData[stepsConfig[currentStep - 1].field]}
                onSelect={(value) =>
                  handleSelection(
                    stepsConfig[currentStep - 1].field,
                    value,
                    stepsConfig[currentStep - 1].type === "multi"
                  )
                }
              />
            ) : (
              <Step5Result
                result={{
                  type: "ROTINA",
                  title: "Consulta preventiva recomendada",
                  description: "Mantenha seus cuidados de saúde em dia.",
                  color: "bg-green-500",
                  nextSteps: ["Agende consulta", "Mantenha exames em dia"],
                }}
                nearbyUnits={[]} // aqui vc conecta a lógica real
                loadingReservation={false}
                reservationStatus={null}
                onNewConsult={() => setCurrentStep(1)}
                onReserve={() => console.log("Reservar")}
                onOpenMaps={() => console.log("Abrir Google Maps")}
                loadingLocation={false}
              />
            )}
          </div>

          {/* Navigation */}
          {currentStep <= stepsConfig.length && (
            <div className="flex justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentStep === 1
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <ChevronLeft size={16} />
                <span>Anterior</span>
              </button>

              <button
                onClick={handleNext}
                disabled={isDisabled()}
                className={`flex items-center space-x-2 px-6 py-2 rounded-lg transition-colors ${
                  isDisabled()
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-blue-500 text-white hover:bg-blue-600"
                }`}
              >
                <span>{currentStep === stepsConfig.length ? "Finalizar" : "Próximo"}</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedColabSystem;
