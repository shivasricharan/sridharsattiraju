/** Reflection prompts only. No scores, labels, categories or product suggestions. */
type Question = { id: string; text: string; options: { label: string; prompt?: string }[] };

export const questions: Question[] = [
  { id: "goal", text: "What is your primary financial goal right now?", options: [
    { label: "Retirement" }, { label: "Education" }, { label: "A home or other large purchase" },
    { label: "I have not settled on one", prompt: "what the money is for" } ] },
  { id: "horizon", text: "When might you need this money?", options: [
    { label: "Within 3 years", prompt: "your goal horizon" }, { label: "In 3 to 7 years" }, { label: "After 7 years or more" },
    { label: "I am not sure", prompt: "your goal horizon" } ] },
  { id: "experience", text: "How familiar are you with market-linked investments?", options: [
    { label: "New to them", prompt: "how market-linked products work" }, { label: "Some experience" }, { label: "Many years of experience" } ] },
  { id: "volatility", text: "If the value of an investment fell noticeably for a while, how would you feel?", options: [
    { label: "Very uneasy", prompt: "your comfort with market movement" },
    { label: "Concerned, but able to wait", prompt: "your comfort with market movement" }, { label: "Largely unconcerned" } ] },
  { id: "liquidity", text: "Might you need to withdraw at short notice?", options: [
    { label: "Quite possibly", prompt: "your liquidity needs" }, { label: "Unlikely" }, { label: "I am not sure", prompt: "your liquidity needs" } ] },
  { id: "emergency", text: "Do you have money set aside for emergencies?", options: [
    { label: "Yes" }, { label: "Partly", prompt: "your emergency savings" }, { label: "Not yet", prompt: "your emergency savings" } ] },
  { id: "liabilities", text: "Do you have loans or other regular repayments?", options: [
    { label: "None" }, { label: "Yes, and they are comfortable" }, { label: "Yes, and they feel heavy", prompt: "your existing repayments" },
    { label: "Prefer not to say" } ] },
  { id: "priority", text: "Which matters most to you at the moment?", options: [
    { label: "Building a regular habit" }, { label: "Keeping money accessible", prompt: "your liquidity needs" },
    { label: "Working towards a long-term goal" }, { label: "Organising what I already have", prompt: "your existing records and documents" } ] },
];

export function reflect(answers: Record<string, number>): string {
  const topics = [...new Set(questions.map((q) => q.options[answers[q.id]]?.prompt).filter((p): p is string => !!p))];
  const list = topics.length ? topics : ["your goals", "your time horizon", "your liquidity needs"];
  const joined = list.length === 1 ? list[0] : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
  return `You may benefit from discussing ${joined} before making an investment decision.`;
}
