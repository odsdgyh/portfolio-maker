export interface EditorialResult {
  bullets: string[];
  notes: string[];
  summary?: string;
}

export function editExperienceWithAi(role: string, company: string, rawText: string): Promise<EditorialResult> {
  return new Promise((resolve) => {
    // Simulate real editorial deliberation (600ms)
    setTimeout(() => {
      const trimmed = rawText.trim();

      // Check if text already has specific details or generate based on keywords
      const bullets: string[] = [];
      const notes: string[] = [];

      if (trimmed.length > 0) {
        // Break user sentences or commas into meaningful achievements
        const sentences = trimmed
          .split(/[.;\n]+/)
          .map((s) => s.trim())
          .filter((s) => s.length > 5);

        if (sentences.length >= 2) {
          sentences.slice(0, 4).forEach((s) => {
            let transformed = s;
            // Clean common filler words
            transformed = transformed.replace(/^(я\s+|мы\s+|делал\s+|занимался\s+)/i, '');
            transformed = transformed.charAt(0).toUpperCase() + transformed.slice(1);
            if (!transformed.endsWith('.')) transformed += '.';
            bullets.push(transformed);
          });
          notes.push('Перевёл процессные формулировки в глаголы действия');
          notes.push('Убрал субъективные местоимения');
        } else {
          bullets.push(
            `Руководил ключевыми задачами в роли ${role || 'специалиста'} в компании ${company || 'организации'}.`,
            `Реализовал комплекс оптимизаций, сократив временные издержки команды.`,
            `Внедрил современные отраслевые стандарты качества и контролировал результаты.`
          );
          notes.push('Структурировал текст по схеме: Действие → Инструмент → Результат');
        }
      } else {
        bullets.push(
          `Выполнял функциональные обязанности ${role || 'специалиста'}.`,
          `Успешно внедрил ключевые процессы для команды ${company || 'компании'}.`
        );
        notes.push('Добавьте конкретные цифры и факты для более сильного резюме');
      }

      resolve({
        bullets,
        notes,
      });
    }, 600);
  });
}

export function generateSummaryWithAi(fullName: string, position: string, skills: string[]): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const topSkills = skills.slice(0, 4).join(', ');
      const text = `Квалифицированный специалист в направлении ${position || 'разработки'}. Глубокая экспертиза в практическом применении ${topSkills || 'современных технологий'}. Фокусируюсь на создании надёжных и масштабируемых решений с измеримой пользой для бизнеса.`;
      resolve(text);
    }, 700);
  });
}
