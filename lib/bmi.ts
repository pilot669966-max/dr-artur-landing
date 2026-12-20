export type Sex = "female" | "male";
export type FitnessLevel = "beginner" | "sometimes" | "regular";

export type AnketaInput = {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  fitness: FitnessLevel;
};

export type AnketaRaw = {
  sex: string;
  age: string;
  heightCm: string;
  weightKg: string;
  fitness: string;
};

export type AnketaErrors = Partial<Record<keyof AnketaRaw, string>>;

export type BmiCategory = {
  label: string;
  tone: "low" | "normal" | "elevated" | "high";
};

export type StartVolume = {
  title: string;
  description: string;
  frequency: string;
  duration: string;
};

export const ANKETA_LIMITS = {
  ageMin: 18,
  ageMax: 100,
  heightMin: 120,
  heightMax: 230,
  weightMin: 30,
  weightMax: 300,
} as const;

function parseNumber(value: string): number {
  const normalized = value.trim().replace(",", ".");
  if (normalized === "") return Number.NaN;
  return Number(normalized);
}

// ИМТ = вес (кг) / рост (м)^2, округляем до одного знака после запятой.
export function calcBmi(weightKg: number, heightCm: number): number | null {
  if (
    !Number.isFinite(weightKg) ||
    !Number.isFinite(heightCm) ||
    weightKg <= 0 ||
    heightCm <= 0
  ) {
    return null;
  }
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function classifyBmi(bmi: number): BmiCategory {
  if (bmi < 18.5) {
    return { label: "Недостаточная масса тела", tone: "low" };
  }
  if (bmi < 25) {
    return { label: "Норма", tone: "normal" };
  }
  if (bmi < 30) {
    return { label: "Избыточная масса тела", tone: "elevated" };
  }
  if (bmi < 35) {
    return { label: "Ожирение I степени", tone: "high" };
  }
  if (bmi < 40) {
    return { label: "Ожирение II степени", tone: "high" };
  }
  return { label: "Ожирение III степени", tone: "high" };
}

// Стартовый объём зависит от подготовки, возраста и ИМТ: чем старше и тяжелее, тем мягче старт.
export function getStartVolume(input: {
  age: number;
  fitness: FitnessLevel;
  bmi: number;
}): StartVolume {
  const { age, fitness, bmi } = input;
  const gentle =
    fitness === "beginner" ||
    age >= 60 ||
    bmi < 18.5 ||
    bmi >= 30;

  if (gentle) {
    return {
      title: "Щадящий старт",
      description:
        "1 подход по 6–8 повторений, только комфортная амплитуда. Начните с коротких занятий и следите за самочувствием.",
      frequency: "2–3 раза в неделю",
      duration: "10–15 минут",
    };
  }

  const standard =
    fitness === "regular" && age < 60 && bmi >= 18.5 && bmi < 30;

  if (standard) {
    return {
      title: "Стандартный объём",
      description:
        "2–3 подхода по 10–12 повторений. Подойдёт, если вы уже занимаетесь регулярно и чувствуете себя уверенно.",
      frequency: "3–4 раза в неделю",
      duration: "20–25 минут",
    };
  }

  return {
    title: "Базовый старт",
    description:
      "2 подхода по 8–10 повторений. Увеличивайте нагрузку постепенно, без боли и одышки.",
    frequency: "3 раза в неделю",
    duration: "15–20 минут",
  };
}

export function validateAnketa(raw: AnketaRaw): {
  errors: AnketaErrors;
  data: AnketaInput | null;
} {
  const errors: AnketaErrors = {};

  const sex = raw.sex === "female" || raw.sex === "male" ? raw.sex : null;
  if (!sex) errors.sex = "Выберите пол.";

  const age = parseNumber(raw.age);
  if (raw.age.trim() === "" || !Number.isFinite(age)) {
    errors.age = "Укажите возраст.";
  } else if (
    !Number.isInteger(age) ||
    age < ANKETA_LIMITS.ageMin ||
    age > ANKETA_LIMITS.ageMax
  ) {
    errors.age = `Возраст — от ${ANKETA_LIMITS.ageMin} до ${ANKETA_LIMITS.ageMax} лет.`;
  }

  const heightCm = parseNumber(raw.heightCm);
  if (raw.heightCm.trim() === "" || !Number.isFinite(heightCm)) {
    errors.heightCm = "Укажите рост в сантиметрах.";
  } else if (
    heightCm < ANKETA_LIMITS.heightMin ||
    heightCm > ANKETA_LIMITS.heightMax
  ) {
    errors.heightCm = `Рост — от ${ANKETA_LIMITS.heightMin} до ${ANKETA_LIMITS.heightMax} см.`;
  }

  const weightKg = parseNumber(raw.weightKg);
  if (raw.weightKg.trim() === "" || !Number.isFinite(weightKg)) {
    errors.weightKg = "Укажите вес в килограммах.";
  } else if (
    weightKg < ANKETA_LIMITS.weightMin ||
    weightKg > ANKETA_LIMITS.weightMax
  ) {
    errors.weightKg = `Вес — от ${ANKETA_LIMITS.weightMin} до ${ANKETA_LIMITS.weightMax} кг.`;
  }

  const fitness =
    raw.fitness === "beginner" ||
    raw.fitness === "sometimes" ||
    raw.fitness === "regular"
      ? raw.fitness
      : null;
  if (!fitness) errors.fitness = "Выберите уровень подготовки.";

  const hasErrors = Object.keys(errors).length > 0;

  return {
    errors,
    data:
      hasErrors || !sex || !fitness
        ? null
        : { sex, age, heightCm, weightKg, fitness },
  };
}
