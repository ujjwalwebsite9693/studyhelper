export const HINGLISH_WISHES = [
  'Aaj thoda aur padh le bhai, kal topper tu hi hoga! 🚀',
  'Consistency hi king hai — roz 1 unit bhi padhoge toh 8.5+ CGPA pakka! 💪',
  'Backlog se darna nahi, HUB STUDY ke notes se ladna hai! 📚',
  'Sapne bade dekho, mehnat silent rakho — result khud shor machayega! 🔥',
  'Exam ke ek raat pehle nahi, aaj se shuru karo — easy 8.5+! ⭐',
  'Har bada engineer kabhi 1st semester ka fresher tha. Keep going! 🎓',
  'Notes + PYQs + Quiz = 100% Exam Ready! 🎯',
  'Aaj ka 1 ghanta kal ke 10 ghante ki tension bachayega. Best of luck! ✨',
];

export function getRandomWish() {
  return HINGLISH_WISHES[Math.floor(Math.random() * HINGLISH_WISHES.length)];
}
