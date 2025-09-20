import { User, AlertTriangle, Clock, Heart, FileText, Users } from "lucide-react";

export type StepType = "single" | "multi";

export interface StepOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ComponentType<{ size?: number }>;
  color?: string;
}

export interface StepConfig {
  number: number;
  title: string;
  type: StepType;
  options: StepOption[];
  field: keyof FormDataKeys;
}

export interface FormDataKeys {
  ageGroup: string;
  urgencyLevel: string;
  problemType: string;
  preExistingConditions: string[];
}

export const stepsConfig: StepConfig[] = [
  {
    number: 1,
    title: "Qual sua faixa etária?",
    type: "single",
    field: "ageGroup",
    options: [
      { value: "under12", label: "Menor de 12 anos", icon: User },
      { value: "12-17", label: "12-17 anos", icon: User },
      { value: "18-59", label: "18-59 anos", icon: User },
      { value: "60plus", label: "60+ anos", icon: User },
    ],
  },
  {
    number: 2,
    title: "Como você classificaria sua situação atual?",
    type: "single",
    field: "urgencyLevel",
    options: [
      {
        value: "emergency",
        label: "Emergência - preciso de atendimento imediato",
        description: "Situação crítica que requer atenção médica urgente",
        color: "bg-red-500",
        icon: AlertTriangle,
      },
      {
        value: "urgent",
        label: "Urgente - sintomas intensos há poucas horas",
        description: "Sintomas que necessitam atendimento rápido",
        color: "bg-orange-400",
        icon: Clock,
      },
      {
        value: "moderate",
        label: "Moderado - desconforto há alguns dias",
        description: "Sintomas persistentes que precisam de avaliação",
        color: "bg-yellow-400",
        icon: Clock,
      },
      {
        value: "mild",
        label: "Leve - sintomas leves ou consulta preventiva",
        description: "Consulta de rotina ou sintomas brandos",
        color: "bg-blue-400",
        icon: Heart,
      },
    ],
  },
  {
    number: 3,
    title: "Qual o tipo do seu problema de saúde?",
    type: "single",
    field: "problemType",
    options: [
      { value: "preventive", label: "Consulta de rotina/preventiva", icon: Heart },
      { value: "chronic", label: "Acompanhamento de doença crônica", icon: Clock },
      { value: "prescription", label: "Renovação de receita", icon: FileText },
      { value: "mild-symptoms", label: "Sintomas leves", icon: User },
      { value: "skin", label: "Problemas de pele", icon: User },
      { value: "vaccination", label: "Vacinação", icon: Users },
    ],
  },
  {
    number: 4,
    title: "Você tem alguma condição médica pré-existente?",
    type: "multi",
    field: "preExistingConditions",
    options: [
      { value: "diabetes", label: "Diabetes", icon: Heart },
      { value: "hypertension", label: "Pressão alta", icon: Heart },
      { value: "heart", label: "Doença cardíaca", icon: Heart },
      { value: "respiratory", label: "Doença respiratória", icon: Heart },
      { value: "pregnancy", label: "Gravidez", icon: Heart },
      { value: "none", label: "Nenhuma", icon: Heart },
    ],
  },
];
