import { User, AlertTriangle, Clock, Heart, FileText, Users } from "lucide-react";

export const steps = [
  { number: 1, title: "Faixa Etária" },
  { number: 2, title: "Situação Atual" },
  { number: 3, title: "Tipo do Problema" },
  { number: 4, title: "Condições Médicas" },
];

export const ageGroups = [
  { value: "under12", label: "Menor de 12 anos", icon: User },
  { value: "12-17", label: "12-17 anos", icon: User },
  { value: "18-59", label: "18-59 anos", icon: User },
  { value: "60plus", label: "60+ anos", icon: User },
];

export const urgencyLevels = [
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
];

export const problemTypes = [
  { value: "preventive", label: "Consulta de rotina/preventiva", icon: Heart },
  { value: "chronic", label: "Acompanhamento de doença crônica", icon: Clock },
  { value: "prescription", label: "Renovação de receita", icon: FileText },
  { value: "mild-symptoms", label: "Sintomas leves", icon: User },
  { value: "skin", label: "Problemas de pele", icon: User },
  { value: "vaccination", label: "Vacinação", icon: Users },
];

export const preExistingConditions = [
  { value: "diabetes", label: "Diabetes" },
  { value: "hypertension", label: "Pressão alta" },
  { value: "heart", label: "Doença cardíaca" },
  { value: "respiratory", label: "Doença respiratória" },
  { value: "pregnancy", label: "Gravidez" },
  { value: "none", label: "Nenhuma" },
];
