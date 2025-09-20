import React from "react";
import type { StepConfig } from "./stepsConfig";

interface Props {
  step: StepConfig;
  selected: string | string[];
  onSelect: (value: string) => void;
}

const StepRenderer: React.FC<Props> = ({ step, selected, onSelect }) => {
  const selectedValues = Array.isArray(selected) ? selected : [selected];

  return (
    <div className="space-y-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">{step.title}</h2>
        <div className="w-16 h-1 bg-white/30 mx-auto"></div>
      </div>

      <div className="space-y-3">
        {step.options.map((option) => {
          const isSelected = selectedValues.includes(option.value);
          return (
            <button
              key={option.value}
              onClick={() => onSelect(option.value)}
              className={`w-full p-4 rounded-lg text-left transition-all duration-200 ${
                isSelected
                  ? "bg-blue-500 text-white"
                  : "bg-blue-50 hover:bg-blue-100 text-gray-700 border border-gray-200"
              }`}
            >
              <div className="flex items-center space-x-3">
                {option.icon && <option.icon size={20} />}
                <div>
                  <span className="font-medium">{option.label}</span>
                  {option.description && (
                    <div className="text-sm opacity-75">{option.description}</div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default StepRenderer;
